import { attachDatabasePool } from "@neon/functions";
import { Pool } from "pg";
import { validate } from "../validate.mjs";

const site = "https://amanda-yin-x.github.io";
const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 4, connectionTimeoutMillis: 6000 });
attachDatabasePool(pool);

async function readNote(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 4096) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
    return validate(JSON.parse(Buffer.concat(chunks).toString("utf8")));
  } catch {
    return null;
  }
}

async function insert({ note, name }) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    // Serialize the rate check and insert, even across different function instances.
    await client.query("LOCK TABLE public.happiness_notes IN SHARE ROW EXCLUSIVE MODE");
    const { rows } = await client.query(`
      INSERT INTO public.happiness_notes (note, name)
      SELECT $1::text, $2::text
      WHERE (SELECT count(*) FROM public.happiness_notes
             WHERE created_at > now() - interval '1 minute') < 12
        AND NOT EXISTS (
          SELECT 1 FROM public.happiness_notes
          WHERE created_at > now() - interval '1 day' AND lower(note) = lower($1)
        )
      RETURNING id, note, name`, [note, name]);
    await client.query("COMMIT");
    return rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

const handler = {
  async fetch(request) {
    const origin = request.headers.get("Origin");
    const headers = {
      "Access-Control-Allow-Origin": site,
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Vary": "Origin"
    };
    const reply = (status, body = {}) => Response.json(body, {status, headers});
    const { pathname } = new URL(request.url);
    if (pathname !== "/notes") return reply(404);
    if (origin && origin !== site) return reply(403);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    try {
      if (request.method === "GET") {
        const { rows } = await pool.query(
          "SELECT id, note, name FROM public.happiness_notes ORDER BY created_at DESC LIMIT 200"
        );
        return reply(200, { notes: rows });
      }
      if (request.method !== "POST") return reply(405);
      if (origin !== site) return reply(403);
      if (request.headers.get("Content-Type")?.split(";")[0] !== "application/json") return reply(415);
      if (Number(request.headers.get("Content-Length")) > 4096) return reply(413);
      const data = await readNote(request);
      if (!data) return reply(400);
      const item = await insert(data);
      return item ? reply(201, { item }) : reply(429);
    } catch {
      return reply(503);
    }
  }
};

export default handler;

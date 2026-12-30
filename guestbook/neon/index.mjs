import { attachDatabasePool } from "@neon/functions";
import { Pool } from "pg";
import { createHandler } from "./handler.mjs";

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 4, connectionTimeoutMillis: 6000 });
attachDatabasePool(pool);

async function list() {
  const { rows } = await pool.query(
    "SELECT id, note, name FROM public.happiness_notes ORDER BY created_at DESC LIMIT 200"
  );
  return rows;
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

export default createHandler({ list, insert });

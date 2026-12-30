import { validate } from "../validate.mjs";

const sites = new Set([
  "https://amandayin.fyi",
  "https://www.amandayin.fyi",
  "https://amanda-yin-x.github.io",
]);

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

export function createHandler({ list, insert }) {
  return {
    async fetch(request) {
      const origin = request.headers.get("Origin");
      const allowed = sites.has(origin);
      const headers = {
        ...(allowed ? { "Access-Control-Allow-Origin": origin } : {}),
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Vary": "Origin"
      };
      const reply = (status, body = {}) => Response.json(body, { status, headers });
      if (new URL(request.url).pathname !== "/notes") return reply(404);
      // Keep direct, originless reads available. Always require an allowed origin for writes.
      if (!allowed && (origin !== null || request.method !== "GET")) return reply(403);
      if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
      try {
        if (request.method === "GET") return reply(200, { notes: await list() });
        if (request.method !== "POST") return reply(405);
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
}

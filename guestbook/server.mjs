// Separate single-process adapter. Never run this inside the Pages export.
import { createServer } from "node:http";
import { randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync, renameSync, existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

const directory = join(homedir(), ".amanda-good-things");
const records = join(directory, "notes.json");
const secretFile = join(directory, "owner.key");
const origin = process.env.SITE_ORIGIN || "http://127.0.0.1:4317";
const port = Number(process.env.GUESTBOOK_PORT || 4318);
const allowed = new Set(["approve","reject","remove"]);
const maxBytes = 4096;

function validate(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)
    || Object.keys(data).some(k => !["note","name","website"].includes(k))
    || typeof data.note !== "string" || typeof (data.name ?? "") !== "string"
    || data.website || data.note.length > 280 || (data.name ?? "").length > 40) return;
  const note = data.note.normalize().trim();
  const name = (data.name || "").normalize().trim();
  if (!note || /[\r\n]/.test(name) || /[\p{Cc}\p{Cf}]/u.test((note + name).replace(/[\r\n\u200d]/g, ""))
    || /https?:|www\.|[\w-]+\.(com|net|org|io|ru|xyz)\b/i.test(note + " " + name)) return;
  return { note, name };
}

async function body(req) {
  let length = 0;
  const chunks = [];
  for await (const chunk of req) {
    length += chunk.length;
    if (length > maxBytes) throw new Error("too long");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function start() {
  process.umask(0o077);
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  if (!existsSync(secretFile)) writeFileSync(secretFile, randomBytes(32).toString("hex"), { flag: "wx" });
  const owner = Buffer.from("Bearer " + readFileSync(secretFile, "utf8").trim());
  let rows = existsSync(records) ? JSON.parse(readFileSync(records, "utf8")) : [];
  const limits = new Map();
  function commit(next) {
    writeFileSync(records + ".tmp", JSON.stringify(next), { mode: 0o600 });
    renameSync(records + ".tmp", records);
    rows = next;
  }
  function throttled(address) {
    const now = Date.now();
    for (const [key, value] of limits) if (value.until <= now) limits.delete(key);
    const bucket = limits.get(address) || { count: 0, until: now + 60000 };
    if (limits.size >= 5000 && !limits.has(address)) return true;
    limits.set(address, bucket);
    return ++bucket.count > 5;
  }

  const server = createServer({ requestTimeout: 10000, headersTimeout: 8000 }, async (req, res) => {
    const send = (code, data = {}) => {
      res.writeHead(code, { "Content-Type":"application/json", "Cache-Control":"no-store", "X-Content-Type-Options":"nosniff" });
      res.end(JSON.stringify(data));
    };
    const { method, url, headers } = req;
    if (url !== "/notes" && url !== "/owner") return send(404);
    const admin = url === "/owner";
    // A receipt belongs to one submitting tab. It confers no moderation rights.
    const supplied = headers["x-note-receipt"];
    const receipt = typeof supplied === "string" && /^[0-9a-f]{64}$/.test(supplied) ? supplied : null;
    if (admin) {
      const provided = Buffer.from(headers.authorization || "");
      if (headers.origin || provided.length !== owner.length || !timingSafeEqual(provided, owner)) return send(403);
      if (method === "GET") return send(200, { notes: rows.map(({ id, state, name, note }) => ({ id, state, name, note })) });
    } else {
      if (headers.origin && headers.origin !== origin) return send(403);
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, X-Note-Receipt");
      res.setHeader("Vary", "Origin, X-Note-Receipt");
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
      if (method === "OPTIONS") return send(204);
      if (method === "GET") {
        const notes = rows
          .filter(item => item.state === "approved" || (receipt && item.receipt === receipt))
          .map(({ id, name, note, state }) =>
            state === "approved" ? { id, name, note } : { id, name, note, pending: true }
          );
        return send(200, { notes });
      }
      if (headers.origin !== origin) return send(403);
      if (throttled(req.socket.remoteAddress)) return send(429);
    }
    if (method !== "POST") return send(405);
    if (headers["content-type"]?.split(";")[0] !== "application/json") return send(415);
    if (Number(headers["content-length"]) > maxBytes) return send(413);
    let data;
    try { data = await body(req); } catch { return send(400); }
    try {
      if (admin) {
        if (!allowed.has(data?.action)) return send(400);
        const row = rows.find(item => item.id === data.id);
        if (!row || row.state !== (data.action === "remove" ? "approved" : "pending")) return send(409);
        const { id, note, name } = row;
        commit(data.action === "approve"
          ? rows.map(item => item === row ? { id, note, name, state: "approved" } : item)
          : rows.filter(item => item !== row));
        return send(200, { updated: true });
      }
      const valid = validate(data);
      if (!valid) return send(400);
      if (rows.filter(item => item.state === "pending").length >= 250) return send(503);
      const item = { ...valid, id: randomUUID() };
      const token = receipt || randomBytes(32).toString("hex");
      commit([{ ...item, receipt: token, state: "pending" }, ...rows]);
      return send(202, { pending: true, item, receipt: token });
    } catch { return send(500); }
  });
  server.listen(port, "127.0.0.1", () => console.log("Local guestbook on port", port));
}

const [action,id] = process.argv.slice(2);
if (!action) start();
else if (action === "list" || (allowed.has(action) && id)) {
  const result = await fetch("http://127.0.0.1:" + port + "/owner", {
    method: action === "list" ? "GET" : "POST",
    headers: { Authorization: "Bearer " + readFileSync(secretFile, "utf8").trim(), "Content-Type": "application/json" },
    body: action === "list" ? undefined : JSON.stringify({ action, id }),
  });
  if (!result.ok) throw new Error("Review failed (" + result.status + "). Check the note ID and state.");
  console.log(JSON.stringify(await result.json(), null, 2));
} else throw new Error("Use list, approve ID, reject ID or remove ID.");

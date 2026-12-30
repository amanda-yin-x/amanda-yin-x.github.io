import assert from "node:assert/strict";
import test from "node:test";
import { createHandler } from "./neon/handler.mjs";

// Exercise the deployed request handler without loading any database client.
function request(method, origin, note = "Local fixture") {
  const headers = new Headers();
  if (origin !== undefined) headers.set("Origin", origin);
  if (method === "OPTIONS") {
    headers.set("Access-Control-Request-Method", "POST");
    headers.set("Access-Control-Request-Headers", "content-type");
  }
  if (method === "POST") headers.set("Content-Type", "application/json");
  return new Request("https://example.invalid/notes", {
    method, headers, body: method === "POST" ? JSON.stringify({ note }) : undefined
  });
}

for (const origin of ["https://amandayin.fyi", "https://www.amandayin.fyi", "https://amanda-yin-x.github.io"]) {
  test("preflight, submit and read with " + origin, async () => {
    const rows = [];
    const handler = createHandler({
      list: async () => rows,
      insert: async item => { rows.push(item); return item; }
    });
    for (const [method, status] of [["OPTIONS", 204], ["POST", 201], ["GET", 200]]) {
      const response = await handler.fetch(request(method, origin));
      assert.equal(response.status, status);
      assert.equal(response.headers.get("Access-Control-Allow-Origin"), origin);
      assert.equal(response.headers.get("Vary"), "Origin");
      if (method === "OPTIONS") {
        assert.match(response.headers.get("Access-Control-Allow-Methods"), /POST/);
        assert.equal(response.headers.get("Access-Control-Allow-Headers"), "Content-Type");
        assert.equal(rows.length, 0);
      }
      if (method === "GET") assert.deepEqual((await response.json()).notes, [{ note: "Local fixture", name: "" }]);
    }
  });
}

test("reject unlisted origins before reading or writing", async () => {
  const handler = createHandler({ list: assert.fail, insert: assert.fail });
  for (const origin of ["null", "", "http://amandayin.fyi", "https://amandayin.fyi:8443",
    "https://amandayin.fyi.example.org", "https://other.amandayin.fyi", "http://127.0.0.1:4317"]) {
    for (const method of ["OPTIONS", "GET", "POST"]) {
      const response = await handler.fetch(request(method, origin));
      assert.equal(response.status, 403);
      assert.equal(response.headers.get("Vary"), "Origin");
      assert.equal(response.headers.has("Access-Control-Allow-Origin"), false);
    }
  }
});

test("originless reads remain public but writes require a listed origin", async () => {
  const handler = createHandler({ list: async () => [], insert: assert.fail });
  const read = await handler.fetch(request("GET"));
  assert.equal(read.status, 200);
  assert.equal(read.headers.has("Access-Control-Allow-Origin"), false);
  assert.equal((await handler.fetch(request("POST"))).status, 403);
  assert.equal((await handler.fetch(request("POST", "https://amandayin.fyi", "  "))).status, 400);
  assert.equal((await handler.fetch(request("DELETE", "https://amandayin.fyi"))).status, 405);
});

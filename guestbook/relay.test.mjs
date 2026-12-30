import assert from "node:assert/strict";
import test from "node:test";
import endpoints from "./endpoints.json" with { type: "json" };
import { createHandler } from "./neon/handler.mjs";
import relay from "./relay/index.mjs";

const origin = "https://amandayin.fyi";
const headers = { Origin: origin, "Content-Type": "application/json" };
const body = JSON.stringify({ note: "今天和家人一起吃饭，很开心！" });

test("the relay preserves Neon CORS, validation and shared notes, without forwarding credentials", async t => {
  const rows = [];
  const neon = createHandler({
    list: async () => rows,
    insert: async item => { rows.push(item); return item; },
  });
  const upstream = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, endpoints.direct);
    assert.equal(options.redirect, "manual");
    assert.equal(options.cache, "no-store");
    assert.equal(options.headers.has("Cookie"), false);
    assert.equal(options.headers.has("Authorization"), false);
    return neon.fetch(new Request(url, { ...options, duplex: "half" }));
  });
  const send = async (method, requestHeaders, data) =>
    relay.fetch(new Request(endpoints.backup, { method, headers: requestHeaders, body: data }));
  const options = await send("OPTIONS", {
    Origin: origin, "Access-Control-Request-Method": "POST", "Access-Control-Request-Headers": "content-type",
  });
  assert.equal(options.status, 204);
  assert.equal(options.headers.get("Access-Control-Allow-Origin"), origin);
  assert.equal(options.headers.get("Vary"), "Origin");
  assert.match(options.headers.get("Access-Control-Allow-Methods"), /POST/);
  assert.equal((await send("POST", { ...headers, Origin: "https://amandayin.fyi.invalid" }, body)).status, 403);
  assert.equal((await send("POST", headers, JSON.stringify({ note: "https://example.com" }))).status, 400);
  assert.equal(rows.length, 0);
  const posted = await send("POST", { ...headers, Cookie: "test=1", Authorization: "test" }, body);
  assert.equal(posted.status, 201);
  assert.equal(posted.headers.get("Access-Control-Allow-Origin"), origin);
  assert.equal(rows.length, 1);
  const read = await send("GET", { Origin: origin });
  assert.equal(read.status, 200);
  assert.equal(read.headers.get("Cache-Control"), "no-store");
  assert.deepEqual((await read.json()).notes, [{ ...JSON.parse(body), name: "" }]);
  assert.equal(upstream.mock.callCount(), 5);
});

test("the backup is confined to /notes and never retries a write", async t => {
  const upstream = t.mock.method(globalThis, "fetch", async () => { throw new Error("Connection lost"); });
  const post = { method: "POST", headers, body };
  for (const path of ["/owner", "/notes?target=elsewhere", "/"]) {
    assert.equal((await relay.fetch(new Request(new URL(path, endpoints.backup), post))).status, 404);
  }
  for (const [init, status] of [
    [{ method: "DELETE", headers }, 405],
    [{ ...post, headers: {} }, 403],
    [{ ...post, headers: { ...headers, "Content-Length": "4097" } }, 413],
  ]) assert.equal((await relay.fetch(new Request(endpoints.backup, init))).status, status);
  assert.equal(upstream.mock.callCount(), 0);
  assert.equal((await relay.fetch(new Request(endpoints.backup, post))).status, 502);
  assert.equal(upstream.mock.callCount(), 1);
});

test("the relay never passes a redirect to the browser", async t => {
  t.mock.method(globalThis, "fetch", async () => Response.redirect("https://example.invalid", 307));
  const response = await relay.fetch(new Request(endpoints.backup, { headers }));
  assert.equal(response.status, 502);
  assert.equal(response.headers.has("Location"), false);
});

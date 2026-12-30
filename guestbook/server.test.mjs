import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, readFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

test("only the owner can publish, reject and remove notes", async t => {
  const home = mkdtempSync(join(tmpdir(), "good-things-"));
  const port = 14318;
  const base = "http://127.0.0.1:" + port;
  const origin = "http://127.0.0.1:4317";
  const server = fileURLToPath(new URL("./server.mjs", import.meta.url));
  const env = { ...process.env, HOME: home, GUESTBOOK_PORT: String(port), SITE_ORIGIN: origin };
  let child;
  async function boot() {
    child = spawn(process.execPath, [server], {env, stdio:["ignore","pipe","inherit"]});
    const result = await Promise.race([once(child.stdout, "data"), once(child, "exit")]);
    assert.match(String(result[0]), /Local guestbook/);
  }
  async function stop() {
    if (child?.exitCode === null && !child.killed) {
      child.kill();
      await once(child, "exit");
    }
  }
  t.after(async () => { await stop(); rmSync(home, {recursive:true,force:true}); });
  await boot();
  const privateDir = join(home, ".amanda-good-things");
  const keyFile = join(privateDir, "owner.key");
  assert.equal(statSync(keyFile).mode & 0o077, 0);
  const auth = { Authorization: "Bearer " + readFileSync(keyFile, "utf8") };
  const get = async (path, headers) => (await (await fetch(base + path,{headers})).json()).notes;
  const send = async (path, data, headers) => fetch(base + path, {
    method: "POST", headers: { "Content-Type":"application/json", ...headers },
    body: JSON.stringify(data)
  });
  assert.equal((await fetch(base + "/owner")).status,403);
  assert.equal((await send("/owner", {action:"approve"}, {origin})).status,403);
  assert.equal((await fetch(base + "/owner",{headers:{...auth,origin}})).status,403);
  assert.equal((await send("/notes",{note:"Test"},{origin:"https://example.invalid"})).status,403);
  assert.deepEqual(await get("/notes"),[]);
  const previews = [];
  for (const note of ["测试 & <b>text</b>", "Second test"]) {
    const posted = await send("/notes",{note,name:"Test"}, {origin});
    assert.equal(posted.status,202);
    const preview = await posted.json();
    assert.equal(preview.pending, true);
    assert.match(preview.receipt, /^[0-9a-f]{64}$/);
    assert.equal(preview.item.note, note);
    assert.equal(preview.item.name, "Test");
    assert.ok(preview.item.id);
    previews.push(preview);
  }
  assert.deepEqual(await get("/notes"),[]);
  assert.notEqual(previews[0].receipt, previews[1].receipt);
  const mine = index => get("/notes", { "X-Note-Receipt": previews[index].receipt, origin });
  const expected = index => [{ ...previews[index].item, pending: true }];
  assert.deepEqual(await mine(0), expected(0));
  assert.deepEqual(await mine(1), expected(1));
  assert.deepEqual(await get("/notes", { "X-Note-Receipt": "0".repeat(64) }), []);
  assert.equal((await fetch(base+"/owner", {headers: {Authorization: "Bearer " + previews[0].receipt}})).status, 403);
  const options = await fetch(base+"/notes",{method:"OPTIONS",headers:{origin}});
  assert.match(options.headers.get("Access-Control-Allow-Headers"), /X-Note-Receipt/);
  assert.equal(statSync(join(privateDir,"notes.json")).mode & 0o077, 0);
  await stop();
  await boot();
  const [rejected, approved] = await get("/owner", auth);
  assert.equal(approved.state,"pending");
  assert.equal("receipt" in approved, false);
  assert.deepEqual(await mine(0), expected(0));
  const change = async (action,id) => (await send("/owner",{action,id},auth)).status;
  assert.equal(await change("remove",rejected.id),409);
  assert.equal(await change("reject",rejected.id),200);
  assert.deepEqual(await mine(1), []);
  assert.equal(await change("approve",rejected.id),409);
  assert.equal(await change("approve",approved.id),200);
  assert.deepEqual(await get("/notes"), [{name:"Test",note:approved.note,id:approved.id}]);
  assert.deepEqual(await mine(0), [previews[0].item]);
  assert.deepEqual(await mine(1), [previews[0].item]);
  assert.equal(await change("remove",approved.id),200);
  assert.deepEqual(await mine(0), []);
  assert.deepEqual(await get("/notes"),[]);
  assert.deepEqual(await get("/owner",auth),[]);
  for (const data of [{note:"   "},{note:"x".repeat(281)},{note:"hi",state:"approved"},{note:"https://example.org"},{note:"hi",website:"bot"}]) {
    assert.equal((await send("/notes",data,{origin})).status,400);
  }
  assert.equal((await send("/notes",{note:"hi"},{origin})).status,429);
  await stop();
  await boot();
  assert.equal((await send("/notes",{note:"x".repeat(4097)},{origin})).status,413);
  assert.equal((await send("/notes",{note:"hi",name:"x".repeat(41)},{origin})).status,400);
  assert.equal((await send("/notes",{note:"ok"},{origin,"Content-Type":"text/plain"})).status,415);
  const first = await (await send("/notes", {note:"First"}, {origin})).json();
  const headers = {origin, "X-Note-Receipt": first.receipt};
  const second = await (await send("/notes", {note:"Second"}, headers)).json();
  assert.equal(second.receipt, first.receipt);
  assert.deepEqual(await get("/notes", headers), [second.item, first.item].map(item=>({...item,pending:true})));
  assert.deepEqual(await get("/notes"), []);
});

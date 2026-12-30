import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { extname, join, resolve, sep } from "node:path";

const port = Number(process.env.PORT || 4317);
const root = resolve("out");
const types = { ".html":"text/html; charset=utf-8", ".txt":"text/plain; charset=utf-8", ".css":"text/css", ".js":"application/javascript", ".png":"image/png", ".jpg":"image/jpeg", ".svg":"image/svg+xml", ".pdf":"application/pdf", ".woff2":"font/woff2", ".json":"application/json" };

createServer((req,res) => {
  let file;
  try {
    file = resolve(root, "." + decodeURIComponent(new URL(req.url,"http://localhost").pathname));
  } catch { res.writeHead(400).end(); return; }
  if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403).end(); return; }
  const target = [file, file + ".html", join(file,"index.html")].find(f => statSync(f, { throwIfNoEntry:false })?.isFile());
  const source = target || join(root,"404.html");
  res.writeHead(target ? 200 : 404, {
    "Content-Type": types[extname(source)] || "application/octet-stream",
    "Cache-Control": "no-store",
    "X-Content-Type-Options":"nosniff"
  });
  if (req.method === "HEAD") return res.end();
  createReadStream(source).on("error", () => res.destroy()).pipe(res);
}).listen(port,"127.0.0.1", () => console.log("Preview at http://127.0.0.1:" + port));

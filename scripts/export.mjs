// Retain the original .html addresses and support directory-style direct requests on Pages.
import { copyFileSync, existsSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";

function prepare(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!entry.name.startsWith("_")) prepare(file);
    } else if (entry.name.endsWith(".code-workspace")) {
      unlinkSync(file); // Only the generated copy in out/.
    } else if (entry.name.endsWith(".html") && !["index.html","404.html"].includes(entry.name)) {
      const folder = file.slice(0, -5);
      mkdirSync(folder, {recursive:true});
      copyFileSync(file, join(folder, "index.html"));
    }
  }
}

if (process.env.LOCAL_REVIEW === "1" && process.env.GITHUB_ACTIONS) throw new Error("Local reviews cannot be deployed");
prepare("out");
if (existsSync("out/art-source") || existsSync("out/.env")) throw new Error("Unexpected private files in export");

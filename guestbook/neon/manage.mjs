// Run with the owner's authenticated Neon CLI. There is no public admin route.
import { execFileSync } from "node:child_process";

const [command, id] = process.argv.slice(2);
let query;
if (command === "list") {
  query = "SELECT row_to_json(n) FROM (SELECT * FROM public.happiness_notes ORDER BY created_at DESC) n";
} else if (command === "remove" && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(id)) {
  query = "DELETE FROM public.happiness_notes WHERE id = '" + id + "' RETURNING id";
} else {
  throw new Error("Use npm run happiness -- list or npm run happiness -- remove ID");
}
execFileSync("neon", [
  "psql", "--project-id", "dry-wildflower-77134145", "--no-analytics",
  "--", "-X", "-v", "ON_ERROR_STOP=1", "-Atc", query
], { stdio: "inherit" });

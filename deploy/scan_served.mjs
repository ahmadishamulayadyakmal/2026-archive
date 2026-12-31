// Usage: node scan_served.mjs <base-url>. Fetches every file in site/ from the base URL and greps text files for private markers; checks that removed paths give 404.
import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { execFileSync } from "node:child_process";
const base = process.argv[2].replace(/\/$/, "");
const root = new URL("../site", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1").replace(/%20/g, " ");
function walk(d) { return readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; }).filter((p) => !p.includes(".vercel")); }
const files = walk(root).map((p) => relative(root, p).replace(/\\/g, "/"));
const bad = /D:[\\/]|C:[\\/]Users|R9000P|file:\/\/|[A-Za-z]:\\\\|AIza[0-9A-Za-z_-]{20,}|[\w.+-]+@[\w-]+\.(com|org|id|net)/i;
let problems = 0;
async function get(path) {
  const r = await fetch(base + "/" + path + "?r=" + Date.now());
  return r;
}
for (const f of ["", ...files]) {
  const r = await get(f);
  const ct = r.headers.get("content-type") || "";
  const txt = /text|json|javascript|svg|xml/.test(ct) ? await r.text() : "";
  const hit = txt && bad.test(txt) ? txt.match(bad)[0] : "";
  if (r.status !== 200 || hit) { problems++; console.log("PROBLEM", f || "/", r.status, hit); }
}
console.log("served files checked:", files.length + 1, "problems:", problems);
for (const p of ["screens/_shot.mjs", "screens/v4-1280-hero.png", "screens/", "deploy/V1_journey.md", "check/v4_check.md", ".vercel/project.json", "vercel.json", "README.md", "data/archive.json"]) {
  const r = await get(p);
  console.log("must be 404:", p, r.status, r.status === 404 ? "OK" : "NOT 404");
  if (r.status !== 404) problems++;
}
console.log(problems ? "FAILURES " + problems : "ALL OK");

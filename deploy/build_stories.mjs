// Merge the hand-written stories (deploy/_src/*.json) into data/archive.json,
// then copy to site/data.json and site/data.js. Run: node deploy/build_stories.mjs
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "..");
const rd = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const D = rd("data/archive.json");
const months = rd("deploy/_src/months.json");
const evs = ["ev1", "ev2", "ev3", "ev4"].flatMap((n) => rd(`deploy/_src/${n}.json`));
const byTitle = new Map(evs.map((e) => [e.title, e]));
let n = 0, words = [];
for (const m of D.months) {
  if (!months[m.month]) throw new Error("no intro for " + m.month);
  m.intro = months[m.month];
  for (const e of m.events) {
    const s = byTitle.get(e.title);
    if (!s) throw new Error("no story for: " + e.title);
    e.story = s.story;
    e.chips = s.chips;
    n++;
    const w = s.story.map((x) => x.p).join(" ").split(/\s+/).length;
    words.push([e.title.slice(0, 40), w]);
  }
}
if (n !== byTitle.size) throw new Error("unused stories: " + (byTitle.size - n));
// correct a count: the sources list five repositories, not four
for (const m of D.months) for (const e of m.events)
  if (e.title === "Steel industry data dashboards")
    e.text = "Five repositories on China steel, Indonesian nickel downstream, the Indonesian nickel smelter map, steel demand and circular carbon were started. Each got a data refresh on 2026-12-03.";
const json = JSON.stringify(D, null, 2);
fs.writeFileSync(path.join(root, "data/archive.json"), json);
fs.writeFileSync(path.join(root, "site/data.json"), json);
fs.writeFileSync(path.join(root, "site/data.js"), "window.ARCHIVE = " + json + ";\n");
console.log("events with story:", n);
words.forEach(([t, w]) => console.log(String(w).padStart(4), t));
for (const m of D.months) console.log(m.month, "intro words", m.intro.split(/\s+/).length);

// Replace local drive paths in event "source" fields with short labels (repo/project names only).
import { readFileSync, writeFileSync } from "node:fs";
const map = {
  "D:\\Github\\ahmadishamulayadyakmal.github.io (git log)": "git log: portfolio site repo",
  "D:\\Claude Code\\Dicoding\\* (git log)": "git log: Dicoding course repos",
  "D:\\Claude Code\\Direktori PCMI Jatim (git log)": "git log: directory web app repo",
  "D:\\Claude Thesis\\Inclusion Growth Project\\Origin of Inclussion (git log)": "git log: Inclusion Growth project",
  "D:\\Github\\Metallurgy Project (git log)": "git log: Metallurgy Project repo",
  "D:\\Github\\* (git log, first commit dates)": "git log: case repos, first commit dates",
  "D:\\Github\\alloy-alchemist (git log)": "git log: alloy-alchemist",
  "D:\\Github\\steel-tutor (git log)": "git log: steel-tutor",
  "D:\\Github\\ml-metallurgy, D:\\Github\\fatigue-corrosion (git log)": "git log: ml-metallurgy, fatigue-corrosion",
  "D:\\Github\\steel-microstructure, D:\\Github\\steel-industry-energy (git log)": "git log: steel-microstructure, steel-industry-energy",
  "D:\\Github\\china-steel-overview, indonesia-*, steel-demand-forecast, steel-circular-carbon (git log)": "git log: china-steel-overview, indonesia-*, steel-demand-forecast, steel-circular-carbon",
  "D:\\Github\\metallurgy-insight-hub (git log)": "git log: metallurgy-insight-hub",
  "D:\\WorkBuddy\\investment-dashboard (git log)": "git log: investment-dashboard",
  "D:\\Github\\steel-defect-detection (git log)": "git log: steel-defect-detection",
  "D:\\JetBrain, D:\\JetBrain\\cathodescreen (git log)": "git log: cathodescreen",
  "d:\\Hermes\\HaoYu\\assets\\data (counted by script)": "HaoYu app data (counted by script)",
  "d:\\Hermes\\HaoYu\\supabase\\migrations, .vercel folder dates": "HaoYu migration file and deploy dates",
  "D:\\JetBrain\\metallurgy-videos\\out\\quenching.mp4 (file date)": "metallurgy-videos: quenching.mp4 (file date)",
  "D:\\JetBrain\\metallurgy-videos\\out\\final (file dates)": "metallurgy-videos: final renders (file dates)",
  "L:\\02_Backup\\OneDrive Backup\\Photo (file count only)": "photo backup folder (file count only)",
};
for (const f of ["../data/archive.json", "../site/data.json", "../site/data.js"]) {
  let t = readFileSync(f, "utf8"); let n = 0;
  for (const [a, b] of Object.entries(map)) {
    const ja = JSON.stringify(a).slice(1, -1), jb = JSON.stringify(b).slice(1, -1);
    const parts = t.split(ja); n += parts.length - 1; t = parts.join(jb);
  }
  writeFileSync(f, t);
  console.log(f, "replaced", n, "leftover drive paths:", (t.match(/[A-Za-z]:\\\\/g) || []).length);
}

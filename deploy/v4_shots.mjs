// Usage: node v3_shots.mjs <url> <outdir>. Screenshots of hero, trail, open card, log, guide at 1280/768/320 and console errors.
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
const URL_ = process.argv[2], OUT = process.argv[3] || ".";
mkdirSync(OUT, { recursive: true });
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9850 + Math.floor(Math.random() * 40);
const prof = mkdtempSync(process.env.TEMP + "\\chr_v4_");
spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, "--user-data-dir=" + prof, "--no-first-run", "about:blank"], { stdio: "ignore" });
let tabs;
for (let i = 0; i < 60; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); let errors = [];
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); }
  if (d.method === "Runtime.exceptionThrown") errors.push("exception " + JSON.stringify(d.params.exceptionDetails.exception?.description));
  if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") errors.push("console.error"); 
  if (d.method === "Log.entryAdded" && d.params.entry.level === "error") errors.push("log " + d.params.entry.text + " " + d.params.entry.url); };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send("Runtime.evaluate", { returnByValue: true, awaitPromise: true, expression: expr }); return r.exceptionDetails ? "EXC " + JSON.stringify(r.exceptionDetails.exception?.description) : r.result.value; };
const shot = async (name) => { const r = await send("Page.captureScreenshot", { format: "png" }); writeFileSync(OUT + "\\" + name, Buffer.from(r.data, "base64")); };
await send("Runtime.enable"); await send("Page.enable"); await send("Log.enable");
for (const [w, h] of [[1280, 800], [768, 1000], [320, 700]]) {
  errors = [];
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
  await send("Page.navigate", { url: URL_ + "?r=" + Date.now() });
  await sleep(3200);
  await shot(`v4-${w}-hero.png`);
  await ev(`document.getElementById('m-2026-11').scrollIntoView()`); await sleep(1800);
  await shot(`v4-${w}-nov.png`);
  await ev(`document.querySelectorAll('.ev')[8].click()`); await sleep(1500);
  await shot(`v4-${w}-card.png`);
  await ev(`document.getElementById('c-close').click()`);
  await ev(`document.getElementById('numbers').scrollIntoView()`); await sleep(2500);
  await shot(`v4-${w}-log.png`);
  await ev(`document.getElementById('guide').scrollIntoView()`); await sleep(1800);
  await ev("document.getElementById('m-2026-06').scrollIntoView()"); await sleep(1800); await shot(`v4-${w}-quiet.png`);
  await shot(`v4-${w}-guide.png`);
  console.log(w, "errors:", errors.length, errors.join("|"));
}
process.exit(0);

import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const url = "file:///D:/Kiro/Dev%20New%20Year%20Challenge/archive/site/index.html";
const out = "D:/Kiro/Dev New Year Challenge/archive/site/screens/";
const port = 9333;
const p = spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, "--user-data-dir=" + process.env.TEMP + "\\chr_arch", "--no-first-run", "--disable-gpu", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tabs;
for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); const errors = [];
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); }
  if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails.text + " " + (d.params.exceptionDetails.exception?.description || ""));
  if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") errors.push("console.error " + JSON.stringify(d.params.args.map((a) => a.value)));
  if (d.method === "Log.entryAdded" && d.params.entry.level === "error") errors.push("log " + d.params.entry.text + " " + d.params.entry.url);
};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Runtime.enable"); await send("Log.enable"); await send("Page.enable");
for (const w of [320, 768, 1280]) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 700 });
  await send("Page.navigate", { url }); await sleep(1500);
  // open first event, check overflow, count
  const r = await send("Runtime.evaluate", { returnByValue: true, expression: `(()=>{const b=document.querySelector('.ev');b.click();return JSON.stringify({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,events:document.querySelectorAll('.ev').length,months:document.querySelectorAll('.month').length,open:!document.querySelector('.detail').hidden})})()` });
  console.log(w, r.result.value);
  await send("Runtime.evaluate", { expression: "document.querySelectorAll('.chip')[2].click()" });
  const r2 = await send("Runtime.evaluate", { returnByValue: true, expression: "document.getElementById('count').textContent" });
  console.log(w, "after video off:", r2.result.value);
  await send("Runtime.evaluate", { expression: "document.querySelectorAll('.chip')[2].click();window.scrollTo(0,0)" });
  const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
  writeFileSync(out + `archive-${w}.png`, Buffer.from(shot.data, "base64"));
}
// no-key click
await send("Runtime.evaluate", { expression: "document.getElementById('key').value='';document.getElementById('go').click()" });
const a = await send("Runtime.evaluate", { returnByValue: true, expression: "document.getElementById('answer').textContent.slice(0,60)" });
console.log("nokey:", a.result.value);
console.log("ERRORS:", errors.length, errors);
ws.close(); p.kill();
process.exit(0);

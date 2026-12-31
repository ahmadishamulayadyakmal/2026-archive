import { spawn } from "node:child_process";
const URL_ = process.argv[2];
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const port = 9455;
const p = spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, "--user-data-dir=" + process.env.TEMP + "\\chr_live", "--no-first-run", "--disable-gpu", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tabs;
for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); let errors = [];
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); }
  if (d.method === "Runtime.exceptionThrown") errors.push("exception " + d.params.exceptionDetails.text);
  if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") errors.push("console.error");
  if (d.method === "Log.entryAdded" && d.params.entry.level === "error") errors.push("log " + d.params.entry.text + " " + d.params.entry.url);
};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Runtime.enable"); await send("Log.enable"); await send("Page.enable");
for (const w of [320, 1280]) {
  errors = [];
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 700 });
  await send("Page.navigate", { url: URL_ }); await sleep(3000);
  const r = await send("Runtime.evaluate", { returnByValue: true, expression: `JSON.stringify({title:document.title,events:document.querySelectorAll('.ev').length,hscroll:document.documentElement.scrollWidth>document.documentElement.clientWidth})` });
  console.log(`width ${w}:`, r.result.value, "errors:", errors.length, errors);
}
ws.close(); p.kill();
process.exit(0);

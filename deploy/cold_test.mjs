// Usage: node cold_test.mjs <url> [runs]. Fresh Chrome profile per run, CPU 4x slower, cache off.
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
const URL_ = process.argv[2];
const RUNS = +(process.argv[3] || 5);
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let bad = 0;
for (let run = 1; run <= RUNS; run++) {
  const port = 9500 + run;
  const prof = mkdtempSync(process.env.TEMP + "\\chr_cold_");
  const p = spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, "--user-data-dir=" + prof, "--no-first-run", "--disable-gpu", "about:blank"], { stdio: "ignore" });
  let tabs;
  for (let i = 0; i < 60; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); } }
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
  await send("Network.enable"); await send("Network.setCacheDisabled", { cacheDisabled: true });
  await send("Emulation.setCPUThrottlingRate", { rate: 4 });
  for (const w of [320, 1280]) {
    errors = [];
    await send("Emulation.setDeviceMetricsOverride", { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 700 });
    await send("Page.navigate", { url: URL_ + (URL_.includes("?") ? "&" : "?") + "r=" + Date.now() + w });
    await sleep(3000);
    const r = await send("Runtime.evaluate", { returnByValue: true, expression: `JSON.stringify({events:document.querySelectorAll('.ev').length,loadHidden:document.getElementById('loadstate').hidden,hscroll:document.documentElement.scrollWidth>document.documentElement.clientWidth})` });
    const v = JSON.parse(r.result.value);
    const ok = v.events === 28 && errors.length === 0;
    if (!ok) bad++;
    console.log(`run ${run} width ${w}: ${r.result.value} errors=${errors.length} ${errors.join("|")} ${ok ? "OK" : "FAIL"}`);
  }
  ws.close(); p.kill();
  await sleep(500);
}
console.log(bad === 0 ? "ALL OK" : "FAILURES: " + bad);
process.exit(bad ? 1 : 0);

// Usage: node deploy/make_og.mjs <url> <out.png>
// Renders a clean 1200x630 Open Graph / DEV.to cover image from the live hero.
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
const URL_ = process.argv[2];
const OUT = process.argv[3];
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9820 + Math.floor(Math.random() * 50);
const prof = mkdtempSync(process.env.TEMP + "\\chr_og_");
const proc = spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, "--user-data-dir=" + prof, "--no-first-run", "about:blank"], { stdio: "ignore" });
let tabs;
for (let i = 0; i < 60; i++) {
  try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); }
}
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Runtime.enable"); await send("Page.enable");
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: URL_ + (URL_.includes("?") ? "&" : "?") + "og=" + Date.now() });
await sleep(2200);
await send("Runtime.evaluate", { expression: `
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
  ['.top','.hud','.topline','.btn.go'].forEach(function(sel){
    var el = document.querySelector(sel); if (el) el.style.display = 'none';
  });
  var h = document.querySelector('.hero');
  if (h) { h.style.minHeight = '630px'; h.style.height = '630px'; h.style.padding = '24px 48px'; }
  var st = document.querySelector('.statement');
  if (st) { st.style.bottom = '28px'; st.style.right = '36px'; }
  window.scrollTo(0, 0);
` });
await sleep(600);
const r = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
writeFileSync(OUT, Buffer.from(r.data, "base64"));
console.log("Wrote OG image:", OUT, Math.round(Buffer.from(r.data, "base64").length / 1024), "KB");
ws.close();
proc.kill();

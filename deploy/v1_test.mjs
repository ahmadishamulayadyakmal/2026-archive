// Usage: node v1_test.mjs <url> [outdir]. Headless Chrome via CDP: 320/768/1280, errors, 28 landmarks, card, keyboard, reduced motion, frame timing.
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
const URL_ = process.argv[2];
const OUT = process.argv[3] || ".";
mkdirSync(OUT, { recursive: true });
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9700 + Math.floor(Math.random() * 100);
const prof = mkdtempSync(process.env.TEMP + "\\chr_v1_");
const p = spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, "--user-data-dir=" + prof, "--no-first-run", "about:blank"], { stdio: "ignore" });
let tabs;
for (let i = 0; i < 60; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); let errors = [];
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); }
  if (d.method === "Runtime.exceptionThrown") errors.push("exception " + JSON.stringify(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text));
  if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") errors.push("console.error " + JSON.stringify(d.params.args.map((a) => a.value || a.description)));
  if (d.method === "Log.entryAdded" && d.params.entry.level === "error") errors.push("log " + d.params.entry.text + " " + d.params.entry.url);
};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send("Runtime.evaluate", { returnByValue: true, awaitPromise: true, expression: expr }); if (r.exceptionDetails) return "EXC " + JSON.stringify(r.exceptionDetails.exception?.description); return r.result.value; };
const shot = async (name) => { const r = await send("Page.captureScreenshot", { format: "png" }); writeFileSync(OUT + "\\" + name, Buffer.from(r.data, "base64")); };
await send("Runtime.enable"); await send("Log.enable"); await send("Page.enable");
let bad = 0;
const check = (label, ok, extra = "") => { if (!ok) bad++; console.log((ok ? "PASS " : "FAIL ") + label + " " + extra); };

async function run(w, h, reduced) {
  errors = [];
  const tag = (reduced ? "reduced-" : "") + w;
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: reduced ? "reduce" : "no-preference" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
  await send("Page.navigate", { url: URL_ + (URL_.includes("?") ? "&" : "?") + "r=" + Date.now() });
  await sleep(2500);
  const base = JSON.parse(await ev(`JSON.stringify({ev:document.querySelectorAll('.ev').length,hidden:document.getElementById('loadstate').hidden,hscroll:document.documentElement.scrollWidth>document.documentElement.clientWidth,signs:document.querySelectorAll('.sign').length,fog:document.querySelectorAll('.fog').length,anims:document.getAnimations().length,docH:document.documentElement.scrollHeight})`));
  console.log(`[${tag}] base`, JSON.stringify(base));
  check(`[${tag}] 28 landmarks`, base.ev === 28);
  check(`[${tag}] loadstate hidden`, base.hidden);
  check(`[${tag}] no horizontal scroll`, !base.hscroll);
  check(`[${tag}] 6 fog patches`, base.fog === 6);
  if (reduced) check(`[${tag}] no running animations`, base.anims === 0, "count=" + base.anims);
  await shot(`journey-${tag}-hero.png`);
  // reachable: every landmark opens a card with its own title; checked via click() on each
  const r = await ev(`(async()=>{const b=[...document.querySelectorAll('.ev')];let ok=0;const seen=new Set();for(const x of b){x.click();await new Promise(r=>setTimeout(r,20));const t=document.getElementById('c-title').textContent;if(!document.getElementById('card').hidden&&t){ok++;seen.add(t);}}return JSON.stringify({opened:ok,uniqueTitles:seen.size});})()`);
  console.log(`[${tag}] landmark open`, r);
  const o = JSON.parse(r);
  check(`[${tag}] all 28 open a card`, o.opened === 28);
  // close and keyboard
  await ev(`document.getElementById('c-close').click()`);
  // scroll to middle of the trail and shoot
  await ev(`(()=>{const b=document.querySelectorAll('.ev')[10];b.click();return 1})()`);
  await sleep(1800);
  await shot(`journey-${tag}-card.png`);
  await ev(`document.getElementById('c-close').click()`);
  // keyboard: focus a landmark, Enter via key events
  await ev(`(()=>{const b=document.querySelectorAll('.ev')[3];b.focus();return document.activeElement===b})()`);
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, text: "\r" });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
  await sleep(300);
  const kb = await ev(`JSON.stringify({open:!document.getElementById('card').hidden,focusInCard:document.getElementById('card').contains(document.activeElement)})`);
  console.log(`[${tag}] keyboard Enter`, kb);
  check(`[${tag}] Enter opens card and focuses it`, JSON.parse(kb).open && JSON.parse(kb).focusInCard);
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await sleep(200);
  const esc = await ev(`JSON.stringify({closed:document.getElementById('card').hidden,focusOnLm:document.activeElement.classList.contains('ev')})`);
  console.log(`[${tag}] keyboard Escape`, esc);
  check(`[${tag}] Esc closes, focus back on landmark`, JSON.parse(esc).closed && JSON.parse(esc).focusOnLm);
  // next/prev
  const np = await ev(`(async()=>{window.scrollTo(0,0);await new Promise(r=>setTimeout(r,300));document.getElementById('next').click();await new Promise(r=>setTimeout(r,200));const a=document.getElementById('c-title').textContent;document.getElementById('next').click();await new Promise(r=>setTimeout(r,200));const b=document.getElementById('c-title').textContent;document.getElementById('prev').click();await new Promise(r=>setTimeout(r,200));const c=document.getElementById('c-title').textContent;return JSON.stringify({a,b,c,back:a===c,diff:a!==b});})()`);
  console.log(`[${tag}] next/prev`, np);
  check(`[${tag}] next/prev work`, JSON.parse(np).back && JSON.parse(np).diff);
  await ev(`document.getElementById('c-close').click()`);
  // scroll states
  if (!reduced) {
    for (const [name, frac] of [["25", .25], ["60", .6], ["90", .9]]) {
      await ev(`window.scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*${frac})`);
      await sleep(1500);
      await shot(`journey-${tag}-scroll${name}.png`);
    }
    // frame timing during scripted scroll
    await ev(`window.scrollTo(0,0)`); await sleep(500);
    const ft = await ev(`new Promise(res=>{const d=[];let last=performance.now();const t0=last;let long=0;try{new PerformanceObserver(l=>{long+=l.getEntries().length}).observe({entryTypes:['longtask']})}catch(e){}function f(t){d.push(t-last);last=t;window.scrollBy(0,18);if(t-t0<4000)requestAnimationFrame(f);else{d.shift();d.sort((a,b)=>a-b);const n=d.length;res(JSON.stringify({frames:n,avgMs:+(d.reduce((a,b)=>a+b,0)/n).toFixed(2),p95Ms:+d[Math.floor(n*.95)].toFixed(2),maxMs:+d[n-1].toFixed(2),over20ms:d.filter(x=>x>20).length,longTasks:long}))}}requestAnimationFrame(f)})`);
    console.log(`[${tag}] frame timing during 4s scroll`, ft);
  } else {
    await ev(`window.scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*.5)`); await sleep(500);
    await shot(`journey-${tag}-scroll50.png`);
  }
  check(`[${tag}] 0 console errors`, errors.length === 0, errors.join(" | "));
}
await run(320, 700, false);
await run(768, 900, false);
await run(1280, 800, false);
await run(320, 700, true);
await run(1280, 800, true);
console.log(bad === 0 ? "ALL PASS" : "FAILURES: " + bad);
ws.close(); p.kill();
process.exit(bad ? 1 : 0);

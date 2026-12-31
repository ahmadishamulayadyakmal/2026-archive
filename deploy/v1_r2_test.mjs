// Usage: node v1_r2_test.mjs <url> <outdir>. Round 2: traveller walk cycle, soft motion, CPU 4x frame timing at 320.
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
const URL_ = process.argv[2], OUT = process.argv[3] || ".";
mkdirSync(OUT, { recursive: true });
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9900 + Math.floor(Math.random() * 90);
const prof = mkdtempSync(process.env.TEMP + "\\chr_r2_");
spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, "--user-data-dir=" + prof, "--no-first-run", "about:blank"], { stdio: "ignore" });
let tabs;
for (let i = 0; i < 60; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); let errors = [];
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); }
  if (d.method === "Runtime.exceptionThrown") errors.push("exception " + JSON.stringify(d.params.exceptionDetails.exception?.description));
  if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") errors.push("console.error"); };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send("Runtime.evaluate", { returnByValue: true, awaitPromise: true, expression: expr }); return r.exceptionDetails ? "EXC " + JSON.stringify(r.exceptionDetails.exception?.description) : r.result.value; };
const shot = async (name) => { const r = await send("Page.captureScreenshot", { format: "png" }); writeFileSync(OUT + "\\" + name, Buffer.from(r.data, "base64")); };
await send("Runtime.enable"); await send("Page.enable");
let bad = 0;
const check = (l, ok, x = "") => { if (!ok) bad++; console.log((ok ? "PASS " : "FAIL ") + l + " " + x); };

async function load(w, h, reduced, cpu = 1) {
  errors = [];
  await send("Emulation.setCPUThrottlingRate", { rate: cpu });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: reduced ? "reduce" : "no-preference" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
  await send("Page.navigate", { url: URL_ + "?r=" + Date.now() });
  await sleep(2500);
}
const sampler = `new Promise(function(res){
  var t=document.getElementById('traveller'), fl=document.getElementById('tvFL'), s=[], t0=performance.now(), last=t0, fr=[];
  function xy(){var m=new DOMMatrix(getComputedStyle(t).transform);return [m.m41,m.m42];}
  function f(now){fr.push(now-last);last=now;var p=xy();s.push({t:now-t0,y:p[1],a:fl.getAttribute('transform'),idle:t.classList.contains('idle')});
    if(now-t0<DUR) requestAnimationFrame(f); else res(JSON.stringify({s:s,fr:fr}));}
  requestAnimationFrame(f);
  ACTION
})`;
for (const [w, h, cpu] of [[320, 700, 4], [1280, 800, 1]]) {
  await load(w, h, false, cpu);
  // jump scroll by 1500 px at once, sample 3 s
  const code = sampler.replace("DUR", "5000").replace("ACTION", "window.scrollTo(0, 1500);");
  const o = JSON.parse(await ev(code));
  const ys = o.s.map((p) => p.y);
  let maxStep = 0; for (let i = 1; i < ys.length; i++) maxStep = Math.max(maxStep, Math.abs(ys[i] - ys[i - 1]));
  const total = ys[ys.length - 1] - ys[0];
  const angles = new Set(o.s.map((p) => p.a)); 
  const idleEnd = o.s[o.s.length - 1].idle;
  const sorted = o.fr.slice(2).sort((a, b) => a - b);
  const avg = sorted.reduce((a, b) => a + b, 0) / sorted.length;
  console.log(`[${w} cpu${cpu}] traveller moved ${total.toFixed(0)}px in 5s, max per-frame step ${maxStep.toFixed(1)}px, leg poses ${angles.size}, idle at end ${idleEnd}, frames ${sorted.length} avg ${avg.toFixed(1)}ms p95 ${sorted[Math.floor(sorted.length * .95)].toFixed(1)}ms max ${sorted[sorted.length - 1].toFixed(1)}ms over33 ${sorted.filter((x) => x > 33).length}`);
  check(`[${w}] traveller moved (not snapped): travel >200px, max step < 25% of travel`, total > 200 && maxStep < total * 0.25, "");
  check(`[${w}] walk cycle: many leg poses`, angles.size > 15);
  check(`[${w}] settles into idle`, idleEnd === true);
  // start slow: first 100 ms moves less than 100-200 ms (ease in)
  const at = (ms) => { const p = o.s.find((q) => q.t >= ms); return p ? p.y : ys[ys.length - 1]; };
  const st = o.s.find((q) => Math.abs(q.y - ys[0]) > 0.3).t;
  const d1 = at(st + 80) - at(st), d2 = at(st + 240) - at(st + 160);
  if (cpu === 1) check(`[${w}] ease-in (first 80ms of motion moved less than a later 80ms)`, d1 < d2, `d1=${d1.toFixed(1)} d2=${d2.toFixed(1)}`);
  await shot(`r2-${w}-walk.png`);
  check(`[${w}] 0 console errors`, errors.length === 0, errors.join("|"));
}
// steady scroll, 320 px, CPU 4x, 5 s
await load(320, 700, false, 4);
{
  const o = JSON.parse(await ev(`new Promise(function(res){var t0=performance.now(),last=t0,fr=[],y=0;function f(n){fr.push(n-last);last=n;y+=7;window.scrollTo(0,y);if(n-t0<5000)requestAnimationFrame(f);else res(JSON.stringify(fr));}requestAnimationFrame(f);})`));
  const s = o.slice(3).sort((a, b) => a - b);
  const avg = s.reduce((a, b) => a + b, 0) / s.length;
  console.log(`[320 cpu4 steady scroll] frames ${s.length} avg ${avg.toFixed(1)}ms p50 ${s[s.length >> 1].toFixed(1)} p95 ${s[Math.floor(s.length * .95)].toFixed(1)} max ${s[s.length - 1].toFixed(1)} over33 ${s.filter((x) => x > 33).length}`);
  check("[320 cpu4] steady scroll p95 < 33ms", s[Math.floor(s.length * .95)] < 33);
  await shot("r2-320-scrolled.png");
}
// reduced motion: static pose, no animations
await load(320, 700, true);
const rr = JSON.parse(await ev(`JSON.stringify({anims:document.getAnimations().length, idle:document.getElementById('traveller').classList.contains('idle'), a:document.getElementById('tvFL').getAttribute('transform')})`));
check("[reduced] 0 running animations, no idle breathing", rr.anims === 0 && !rr.idle, JSON.stringify(rr));
check("[reduced] 0 console errors", errors.length === 0);
console.log(bad ? "FAILURES " + bad : "ALL PASS");
process.exit(0);

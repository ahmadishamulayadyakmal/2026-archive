// Usage: node deploy/v9_test.mjs <url> <shotdir>. One headless Chrome.
// Round 9 checks: living animations (ambient hero glow, marquee ticker, hero parallax,
// 3D card tilt, chart peak pulse, NPC spin, staggered stats), strict reduced-motion = 0 anims,
// N-1 hero clearance with live bobbing, 0 overflow, 0 console errors.
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
const URL_ = process.argv[2];
const SHOTS = process.argv[3];
mkdirSync(SHOTS, { recursive: true });
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9900 + Math.floor(Math.random() * 40);
const prof = mkdtempSync(process.env.TEMP + "\\chr_v9t_");
const proc = spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, "--user-data-dir=" + prof, "--no-first-run", "about:blank"], { stdio: "ignore" });
let tabs;
for (let i = 0; i < 60; i++) {
  try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); }
}
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); let errors = [];
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); }
  if (d.method === "Runtime.exceptionThrown") errors.push("exception " + JSON.stringify(d.params.exceptionDetails.exception?.description));
  if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") errors.push("console.error");
  if (d.method === "Log.entryAdded" && d.params.entry.level === "error") errors.push("log " + d.params.entry.text + " " + d.params.entry.url);
};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => {
  const r = await send("Runtime.evaluate", { returnByValue: true, awaitPromise: true, expression: expr });
  return r.exceptionDetails ? "EXC " + JSON.stringify(r.exceptionDetails.exception?.description) : r.result.value;
};
await send("Runtime.enable"); await send("Page.enable"); await send("Log.enable"); await send("Network.enable");
let bad = 0;
const check = (l, ok, x = "") => { if (!ok) bad++; console.log((ok ? "PASS " : "FAIL ") + l + (x ? " " + x : "")); };
const shot = async (name) => { const r = await send("Page.captureScreenshot", { format: "png" }); writeFileSync(SHOTS + "\\" + name + ".png", Buffer.from(r.data, "base64")); };

async function nav(url, w, h, reduced = false) {
  errors = [];
  await send("Network.setCacheDisabled", { cacheDisabled: true });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: reduced ? "reduce" : "no-preference" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
  await send("Page.navigate", { url });
  await sleep(2200);
}

for (const [w, h, reduced] of [[320, 700, false], [768, 1000, false], [1280, 800, false], [1280, 800, true]]) {
  const tag = (reduced ? "reduced-" : "") + w;
  await nav(URL_ + "?r=" + Date.now(), w, h, reduced);
  const d = JSON.parse(await ev(`JSON.stringify({
    hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    glows: document.querySelectorAll('.hero-glow .gb').length,
    tickerItems: document.querySelectorAll('#ticker-track span').length,
    peakRing: !!document.querySelector('#curve svg .peak-ring'),
    anims: document.getAnimations().length
  })`));
  check(`[${tag}] no hscroll, 2 hero glows, 14 ticker items, peak-ring present`, !d.hscroll && d.glows === 2 && d.tickerItems === 14 && d.peakRing, JSON.stringify(d));
  if (reduced) {
    check(`[${tag}] reduced motion has strictly 0 running animations`, d.anims === 0, "count=" + d.anims);
    const rmVis = JSON.parse(await ev(`JSON.stringify({
      statsOp: getComputedStyle(document.querySelector('#stats li')).opacity,
      catTr: getComputedStyle(document.querySelector('.catbar')).transform,
      peakDisp: getComputedStyle(document.querySelector('.peak-ring')).display
    })`));
    check(`[${tag}] reduced motion keeps stats, catbar visible & hides peak-ring`, rmVis.statsOp === "1" && (rmVis.catTr === "none" || rmVis.catTr === "matrix(1, 0, 0, 1, 0, 0)") && rmVis.peakDisp === "none", JSON.stringify(rmVis));
  } else if (w === 1280) {
    check(`[1280] active motion has > 10 live animations`, d.anims > 10, "count=" + d.anims);
    await sleep(600);
    await shot("hero_1280");
    // N-1 check on 1280
    const hc = JSON.parse(await ev(`(function(){
      function ov(a,b){ return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom); }
      var pill = document.querySelector('.pill').getBoundingClientRect();
      var hud = document.querySelector('.hud').getBoundingClientRect();
      var bad = [];
      document.querySelectorAll('.fc').forEach(function(el, i){
        var r = el.getBoundingClientRect();
        if (ov(r, pill) || ov(r, hud)) bad.push([i, Math.round(r.top), Math.round(r.bottom)]);
      });
      return JSON.stringify({ ok: bad.length === 0, bad: bad });
    })()`));
    check("[1280] N-1 hero cards still clear header pill and HUD", hc.ok, JSON.stringify(hc));
    // Scroll to numbers then curve for screenshot & reveal check
    await ev(`document.getElementById('stats').scrollIntoView({block:'center'})`);
    await sleep(600);
    await ev(`document.getElementById('curve').scrollIntoView({block:'center'})`);
    await sleep(1400);
    await shot("numbers_1280");
    const numVis = JSON.parse(await ev(`JSON.stringify({ statsIn: document.getElementById('stats').classList.contains('in'), catIn: document.getElementById('catwrap').classList.contains('in'), curveDrawn: document.getElementById('curve').classList.contains('drawn') })`));
    check("[1280] stats, catwrap, and curve animate in on scroll", numVis.statsIn && numVis.catIn && numVis.curveDrawn, JSON.stringify(numVis));
  } else if (w === 320) {
    await sleep(600);
    await shot("hero_320");
    const hc = JSON.parse(await ev(`(function(){
      var pill = document.querySelector('.pill').getBoundingClientRect();
      var big = document.querySelector('h1 .big').getBoundingClientRect();
      var fcs = [...document.querySelectorAll('.fc')].filter(function(el){ return getComputedStyle(el).display !== 'none'; });
      var boxes = fcs.map(function(el){ var r = el.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom) }; });
      return JSON.stringify({ ok: fcs.length === 2 && boxes.every(function(b){ return b.top >= pill.bottom - 2 && b.bottom <= big.top + 8; }), pillBottom: Math.round(pill.bottom), bigTop: Math.round(big.top), boxes: boxes });
    })()`));
    check("[320] N-1 hero cards still clear header pill and 2026 wordmark", hc.ok, JSON.stringify(hc));
  }
  check(`[${tag}] 0 console errors`, errors.length === 0, errors.join("|"));
}

// Interactive pointer tests at 1280: hero parallax & 3D card tilt
await nav(URL_ + "?r=" + Date.now(), 1280, 800, false);
const para = await ev(`(async function(){
  var h = document.getElementById('top');
  h.dispatchEvent(new PointerEvent('pointermove', { clientX: 1100, clientY: 120, bubbles: true }));
  await new Promise(r => setTimeout(r, 350));
  return JSON.stringify({ mx: h.style.getPropertyValue('--mx'), my: h.style.getPropertyValue('--my') });
})()`);
const p = JSON.parse(para);
check("Hero pointer parallax updates --mx and --my", Math.abs(parseFloat(p.mx || "0")) > 0.05 && Math.abs(parseFloat(p.my || "0")) > 0.05, para);

const tilt = await ev(`(function(){
  var m = document.querySelector('#m-2026-11');
  m.scrollIntoView();
  m.classList.add('in');
  var c = m.querySelector('.ev');
  var r = c.getBoundingClientRect();
  c.dispatchEvent(new PointerEvent('pointermove', { clientX: r.left + r.width * 0.85, clientY: r.top + r.height * 0.2, bubbles: true }));
  var on = c.classList.contains('tilting');
  var rx = c.style.getPropertyValue('--rx');
  var ry = c.style.getPropertyValue('--ry');
  document.getElementById('months').dispatchEvent(new PointerEvent('pointerleave', { bubbles: false }));
  var off = !c.classList.contains('tilting');
  return JSON.stringify({ on: on, rx: rx, ry: ry, off: off });
})()`);
const t = JSON.parse(tilt);
check("3D card tilt activates on pointermove and resets on pointerleave", t.on && t.off && t.rx !== "" && t.ry !== "", tilt);

console.log(bad ? "FAILURES " + bad : "ALL PASS");
ws.close();
proc.kill();
process.exit(bad ? 1 : 0);

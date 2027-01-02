// Usage: node v7_test.mjs <url> <shotdir>. One headless Chrome.
// Round 7 checks: N-1 hero cards, filter counts, search + reset + empty notice,
// reading panel scrim / pinned Close / Prev+Next / Arrow keys / deep link,
// clickable HUD segments, clickable chart points, Ask box chips / local search / Gemini 3.5 Flash-Lite mock / Clear key.
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
const URL_ = process.argv[2];
const SHOTS = process.argv[3];
mkdirSync(SHOTS, { recursive: true });
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9750 + Math.floor(Math.random() * 90);
const prof = mkdtempSync(process.env.TEMP + "\\chr_v7t_");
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

  const base = JSON.parse(await ev(`JSON.stringify({
    hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    ev: document.querySelectorAll('.ev').length,
    anims: document.getAnimations().length,
    segs: document.querySelectorAll('#segs .seg').length,
    pts: document.querySelectorAll('#curve svg .pt').length,
    og: !!document.querySelector('meta[property="og:title"]'),
    tc: !!document.querySelector('meta[name="theme-color"]')
  })`));
  check(`[${tag}] base layout, 28 events, 12 segs, 12 chart pts, meta tags`, !base.hscroll && base.ev === 28 && base.segs === 12 && base.pts === 12 && base.og && base.tc, JSON.stringify(base));
  if (reduced) check(`[${tag}] reduced motion has 0 running animations`, base.anims === 0, "count=" + base.anims);

  // Scroll to load images and check broken images
  const H = await ev(`document.documentElement.scrollHeight`);
  for (let y = 0; y < H; y += h * 0.9) { await ev(`window.scrollTo(0,${Math.round(y)})`); await sleep(120); }
  await sleep(400);
  const broken = await ev(`[...document.querySelectorAll('img')].filter(i=>!i.complete||i.naturalWidth===0).length`);
  check(`[${tag}] 0 broken images`, broken === 0, "broken=" + broken);
  await ev(`window.scrollTo(0,0)`); await sleep(500);

  // N-1 hero card clearance checks
  if (w === 320) {
    await sleep(600);
    await shot("hero_320");
    const heroCheck = JSON.parse(await ev(`(function(){
      var pill = document.querySelector('.pill').getBoundingClientRect();
      var big = document.querySelector('h1 .big').getBoundingClientRect();
      var fcs = [...document.querySelectorAll('.fc')].filter(function(el){ return getComputedStyle(el).display !== 'none'; });
      var boxes = fcs.map(function(el){ var r = el.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right) }; });
      var ok = fcs.length === 2 && boxes.every(function(b){ return b.top >= pill.bottom - 2 && b.bottom <= big.top + 8; });
      return JSON.stringify({ ok: ok, pillBottom: Math.round(pill.bottom), bigTop: Math.round(big.top), boxes: boxes });
    })()`));
    check("[320] N-1 hero cards clear header pill and 2026 wordmark", heroCheck.ok, JSON.stringify(heroCheck));
  }
  if (w === 1280 && !reduced) {
    await sleep(600);
    await shot("hero_1280");
    const heroCheck = JSON.parse(await ev(`(function(){
      function ov(a,b){ return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom); }
      var pill = document.querySelector('.pill').getBoundingClientRect();
      var hud = document.querySelector('.hud').getBoundingClientRect();
      var bad = [];
      document.querySelectorAll('.fc').forEach(function(el, i){
        var r = el.getBoundingClientRect();
        if (ov(r, pill) || ov(r, hud)) bad.push({ i: i, top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), pillBottom: Math.round(pill.bottom), hudTop: Math.round(hud.top) });
      });
      return JSON.stringify({ ok: bad.length === 0, bad: bad });
    })()`));
    check("[1280] N-1 hero cards do not overlap header pill or HUD", heroCheck.ok, JSON.stringify(heroCheck));
  }

  // Pinned Close & reading panel checks at 320 and 1280
  if ((w === 320 || w === 1280) && !reduced) {
    await ev(`document.querySelectorAll('.ev')[23].click()`);
    await sleep(500);
    await ev(`document.getElementById('c-body').scrollTop = 99999`);
    await sleep(300);
    await shot(`story_${w}`);
    const panel = JSON.parse(await ev(`(function(){
      var x = document.getElementById('c-close').getBoundingClientRect();
      var src = document.getElementById('c-src').getBoundingClientRect();
      var scrimVis = !document.getElementById('scrim').hidden;
      var pos = document.getElementById('c-pos').textContent;
      return JSON.stringify({
        scrimVis: scrimVis,
        closeVisible: x.top >= 0 && x.bottom <= innerHeight,
        srcVisible: src.top >= 0 && src.bottom <= innerHeight + 1,
        pos: pos
      });
    })()`));
    check(`[${tag}] reading panel scrim visible, Close pinned, src visible`, panel.scrimVis && panel.closeVisible && panel.srcVisible, JSON.stringify(panel));
    await ev(`document.getElementById('scrim').click()`);
    await sleep(200);
    const closedByScrim = await ev(`document.getElementById('card').hidden && document.getElementById('scrim').hidden`);
    check(`[${tag}] clicking scrim closes reading panel`, closedByScrim === true);
  }

  check(`[${tag}] 0 console errors`, errors.length === 0, errors.join("|"));
}

// Detailed feature checks at 1280
await nav(URL_ + "?r=" + Date.now(), 1280, 800, false);

// Filter counts + Search + Reset + Empty notice
const chipText = JSON.parse(await ev(`JSON.stringify([...document.querySelectorAll('#filters .chip')].map(c => c.textContent.trim()))`));
check("filter chips include counts", chipText.join("|") === "Code12|Research11|Language2|Photo1|Video2", JSON.stringify(chipText));

await ev(`(function(){ var s = document.getElementById('search'); s.value = 'Fortran'; s.dispatchEvent(new Event('input')); })()`);
const fFortran = JSON.parse(await ev(`JSON.stringify({
  shown: document.querySelectorAll('.ev:not(.off)').length,
  resetVisible: !document.getElementById('f-reset').hidden,
  count: document.getElementById('count').textContent
})`));
check("search 'Fortran' filters events and shows Reset", fFortran.shown >= 1 && fFortran.shown < 28 && fFortran.resetVisible, JSON.stringify(fFortran));

await ev(`(function(){ var s = document.getElementById('search'); s.value = 'zzznomatch'; s.dispatchEvent(new Event('input')); })()`);
const fNone = JSON.parse(await ev(`JSON.stringify({
  shown: document.querySelectorAll('.ev:not(.off)').length,
  emptyNotices: [...document.querySelectorAll('.mempty')].filter(m => !m.hidden).length
})`));
check("search 'zzznomatch' shows 0 events and empty-month notices", fNone.shown === 0 && fNone.emptyNotices === 6, JSON.stringify(fNone));

await ev(`document.getElementById('f-reset').click()`);
const fReset = JSON.parse(await ev(`JSON.stringify({
  shown: document.querySelectorAll('.ev:not(.off)').length,
  resetHidden: document.getElementById('f-reset').hidden
})`));
check("Reset restores all 28 events and hides Reset", fReset.shown === 28 && fReset.resetHidden, JSON.stringify(fReset));

// Reading panel Prev/Next & ArrowRight/ArrowLeft
await ev(`document.querySelectorAll('.ev')[0].click()`);
const navTest = JSON.parse(await ev(`(function(){
  var p0 = document.getElementById('c-pos').textContent;
  var t0 = document.getElementById('c-title').textContent;
  document.getElementById('c-next').click();
  var p1 = document.getElementById('c-pos').textContent;
  var t1 = document.getElementById('c-title').textContent;
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
  var p2 = document.getElementById('c-pos').textContent;
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
  var p3 = document.getElementById('c-pos').textContent;
  var hash = location.hash;
  document.getElementById('c-close').click();
  return JSON.stringify({ p0: p0, t0: t0, p1: p1, t1: t1, p2: p2, p3: p3, hash: hash, hashAfterClose: location.hash });
})()`));
check("reading panel Prev/Next, Arrow keys, and URL hash work", navTest.p0 === "1 / 28" && navTest.p1 === "2 / 28" && navTest.p2 === "3 / 28" && navTest.p3 === "2 / 28" && navTest.t0 !== navTest.t1 && navTest.hash === "#event-2" && navTest.hashAfterClose === "", JSON.stringify(navTest));

// Deep link #event-24 opens HaoYu on load
await nav(URL_ + "?dl=" + Date.now() + "#event-24", 1280, 800, false);
const dl = JSON.parse(await ev(`JSON.stringify({ open: !document.getElementById('card').hidden, title: document.getElementById('c-title').textContent })`));
check("deep link #event-24 opens HaoYu automatically", dl.open && /HaoYu/i.test(dl.title), JSON.stringify(dl));

// Clickable HUD segment (index 10 = November)
await nav(URL_ + "?seg=" + Date.now(), 1280, 800, false);
await ev(`document.querySelectorAll('#segs .seg')[10].click()`);
await sleep(1200);
const hudNov = await ev(`document.getElementById('hudtxt').textContent`);
check("clicking HUD segment 10 jumps to November", /November/.test(hudNov), hudNov);

// Ask box: starter chips, local fallback with links, mocked Gemini 3.5 Flash-Lite & thought filtering, Clear key
await ev(`document.getElementById('guide').scrollIntoView()`);
await sleep(600);
const qchipCount = await ev(`document.querySelectorAll('#qchips .qchip').length`);
check("Ask box has 4 starter question chips", qchipCount === 4, "count=" + qchipCount);

await ev(`document.querySelectorAll('#qchips .qchip')[1].click()`);
await sleep(200);
const localRes = JSON.parse(await ev(`JSON.stringify({
  text: document.getElementById('answer').textContent.slice(0, 120),
  links: [...document.querySelectorAll('#ans-links .ans-link')].map(b => b.textContent)
})`));
check("starter chip without key searches archive and renders event links", /Closest verified events/.test(localRes.text) && localRes.links.some(l => /HaoYu/i.test(l)), JSON.stringify(localRes));
await shot("guide_1280");

const mockRes = await ev(`(async function(){
  var captured = null;
  var orig = window.fetch;
  window.fetch = function(url, opts){
    captured = { url: url, headers: opts.headers, method: opts.method };
    return Promise.resolve({
      ok: true, status: 200,
      json: function(){ return Promise.resolve({ candidates: [{ content: { parts: [
        { thought: true, text: "INTERNAL_THOUGHT_MUST_NOT_SHOW" },
        { text: "Clean mock answer about HaoYu." }
      ] } }] }); }
    });
  };
  var k = document.getElementById('key');
  k.value = 'MOCK-KEY-999';
  k.dispatchEvent(new Event('input'));
  document.getElementById('go').click();
  await new Promise(r => setTimeout(r, 150));
  var ans = document.getElementById('answer').textContent;
  var clearVis = !document.getElementById('clear-key').hidden;
  document.getElementById('clear-key').click();
  var afterClear = { val: k.value, stored: sessionStorage.getItem('gk'), hidden: document.getElementById('clear-key').hidden };
  window.fetch = orig;
  return JSON.stringify({ captured: captured, ans: ans, clearVis: clearVis, afterClear: afterClear });
})()`);
const mr = JSON.parse(mockRes);
check("Gemini call uses gemini-3.5-flash-lite with exact CORS-safe headers", /v1beta\/models\/gemini-3\.5-flash-lite:generateContent$/.test(mr.captured.url) && Object.keys(mr.captured.headers).sort().join(",") === "Content-Type,x-goog-api-key", JSON.stringify(mr.captured));
check("pickText filters out thought parts", mr.ans === "Clean mock answer about HaoYu.", JSON.stringify(mr.ans));
check("Clear key wipes input and sessionStorage", mr.clearVis && mr.afterClear.val === "" && mr.afterClear.stored === null && mr.afterClear.hidden, JSON.stringify(mr.afterClear));

// Mocked 400 error path
const errRes = await ev(`(async function(){
  var orig = window.fetch;
  window.fetch = function(){
    return Promise.resolve({ ok: false, status: 400, json: function(){ return Promise.resolve({ error: { message: "API key not valid." } }); } });
  };
  document.getElementById('key').value = 'BAD';
  document.getElementById('go').click();
  await new Promise(r => setTimeout(r, 150));
  var ans = document.getElementById('answer').textContent;
  document.getElementById('clear-key').click();
  window.fetch = orig;
  return ans;
})()`);
check("mocked 400 shows readable invalid-key error", /key was not accepted/.test(errRes), errRes.slice(0, 120));

console.log(bad ? "FAILURES " + bad : "ALL PASS");
ws.close();
proc.kill();
process.exit(bad ? 1 : 0);

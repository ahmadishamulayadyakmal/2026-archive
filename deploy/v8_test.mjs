// Usage: node deploy/v8_test.mjs <url> <shotdir>. One headless Chrome.
// Round 8 checks: WCAG AA contrast, OG/canonical/robots/sitemap, lightbox open/Esc/layering,
// modal focus trap (Tab/Shift+Tab), interactive category breakdown bar, reduced motion, 0 console errors.
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
const URL_ = process.argv[2];
const SHOTS = process.argv[3];
mkdirSync(SHOTS, { recursive: true });
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9850 + Math.floor(Math.random() * 40);
const prof = mkdtempSync(process.env.TEMP + "\\chr_v8t_");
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
  const H = await ev(`document.documentElement.scrollHeight`);
  for (let y = 0; y < H; y += h * 0.9) { await ev(`window.scrollTo(0,${Math.round(y)})`); await sleep(110); }
  await sleep(400);
  await ev(`window.scrollTo(0,0)`); await sleep(200);
  const d = JSON.parse(await ev(`JSON.stringify({
    hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    broken: [...document.querySelectorAll('img')].filter(i => !i.complete || i.naturalWidth === 0).length,
    anims: document.getAnimations().length,
    modal: document.getElementById('card').getAttribute('aria-modal')
  })`));
  check(`[${tag}] no hscroll, 0 broken imgs, aria-modal=true`, !d.hscroll && d.broken === 0 && d.modal === "true", JSON.stringify(d));
  if (reduced) check(`[${tag}] reduced motion 0 running animations`, d.anims === 0, "count=" + d.anims);
  if ((w === 320 || w === 1280) && !reduced) {
    await ev(`document.getElementById('catwrap').scrollIntoView({block:'center'})`);
    await sleep(600);
    await shot(`numbers_${w}`);
  }
  check(`[${tag}] 0 console errors`, errors.length === 0, errors.join("|"));
}

// Detailed Round 8 checks at 1280
await nav(URL_ + "?r=" + Date.now(), 1280, 800, false);

// WCAG AA computed contrast check
const contrast = JSON.parse(await ev(`(function(){
  function parse(c){ var m = c.match(/\\d+/g); return m ? [+m[0], +m[1], +m[2]] : [0,0,0]; }
  function lum(rgb){
    var a = rgb.map(function(v){ v /= 255; return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
    return 0.2126*a[0] + 0.7152*a[1] + 0.0722*a[2];
  }
  function cr(fg, bg){ var l1 = lum(parse(fg)), l2 = lum(parse(bg)); return +((Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05)).toFixed(2); }
  var paper = getComputedStyle(document.body).backgroundColor;
  var white = 'rgb(255, 255, 255)';
  var dim = getComputedStyle(document.querySelector('.statement .dim')).color;
  var link = getComputedStyle(document.querySelector('.more')).color;
  var aLink = getComputedStyle(document.documentElement).getPropertyValue('--blue').trim();
  var code = getComputedStyle(document.documentElement).getPropertyValue('--code').trim();
  var photo = getComputedStyle(document.documentElement).getPropertyValue('--photo').trim();
  function hexRgb(h){ var m = h.replace('#','').match(/../g); return 'rgb(' + m.map(function(x){return parseInt(x,16);}).join(',') + ')'; }
  return JSON.stringify({
    dimOnPaper: cr(dim, paper),
    blueOnPaper: cr(hexRgb(aLink), paper),
    codeOnWhite: cr(hexRgb(code), white),
    photoOnWhite: cr(hexRgb(photo), white)
  });
})()`));
check("WCAG AA contrast >= 4.5:1 for dim, blue, code, photo", contrast.dimOnPaper >= 4.5 && contrast.blueOnPaper >= 4.5 && contrast.codeOnWhite >= 4.5 && contrast.photoOnWhite >= 4.5, JSON.stringify(contrast));

// SEO tags & assets (og.png, robots.txt, sitemap.xml)
const seo = JSON.parse(await ev(`(async function(){
  var ogImg = document.querySelector('meta[property="og:image"]');
  var twImg = document.querySelector('meta[name="twitter:image"]');
  var can = document.querySelector('link[rel="canonical"]');
  var rOg = await fetch('og.png');
  var rRb = await fetch('robots.txt');
  var rSm = await fetch('sitemap.xml');
  var im = new Image();
  var loaded = await new Promise(function(res){ im.onload = function(){ res({w: im.naturalWidth, h: im.naturalHeight}); }; im.onerror = function(){ res({w:0,h:0}); }; im.src = 'og.png?t=' + Date.now(); });
  return JSON.stringify({
    ogImg: ogImg && ogImg.content,
    twImg: twImg && twImg.content,
    can: can && can.href,
    statuses: [rOg.status, rRb.status, rSm.status],
    ogDim: loaded
  });
})()`));
check("SEO meta tags, og.png 1200x630, robots.txt & sitemap.xml HTTP 200", !!seo.ogImg && !!seo.twImg && !!seo.can && seo.statuses.join(",") === "200,200,200" && seo.ogDim.w === 1200 && seo.ogDim.h === 630, JSON.stringify(seo));

// Lightbox on real image (HaoYu = index 23), no zoom on SVG illustration (Portfolio = index 0)
await ev(`document.querySelectorAll('.ev')[0].click()`);
const noZoom = await ev(`!document.getElementById('c-zoom')`);
check("SVG illustration event has no Zoom button", noZoom === true);
await ev(`document.getElementById('c-close').click()`);

await ev(`document.querySelectorAll('.ev')[23].click()`);
await sleep(300);
const hasZoom = await ev(`!!document.getElementById('c-zoom')`);
check("Real image event has Zoom button", hasZoom === true);
await ev(`document.getElementById('c-zoom').click()`);
await sleep(400);
await shot("lightbox_1280");
const lbState = JSON.parse(await ev(`JSON.stringify({
  open: !document.getElementById('lightbox').hidden,
  imgOk: (function(){ var i = document.querySelector('#lb-stage img'); return !!(i && i.complete && i.naturalWidth > 0); })(),
  cap: document.getElementById('lb-cap').textContent,
  focused: document.activeElement.id
})`));
check("Lightbox opens with loaded image, caption, and focus on lb-close", lbState.open && lbState.imgOk && lbState.cap.length > 5 && lbState.focused === "lb-close", JSON.stringify(lbState));

await ev(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
await sleep(200);
const afterLbEsc = JSON.parse(await ev(`JSON.stringify({
  lbHidden: document.getElementById('lightbox').hidden,
  lbEmpty: document.querySelector('#lb-stage img') === null,
  cardStillOpen: !document.getElementById('card').hidden,
  focusBack: document.activeElement.id
})`));
check("Escape closes lightbox only, clears img, keeps card open, returns focus to c-zoom", afterLbEsc.lbHidden && afterLbEsc.lbEmpty && afterLbEsc.cardStillOpen && afterLbEsc.focusBack === "c-zoom", JSON.stringify(afterLbEsc));

// Focus trap inside #card (Shift+Tab on first -> last, Tab on last -> first)
const trap = JSON.parse(await ev(`(function(){
  var fList = [...document.getElementById('card').querySelectorAll('button:not([disabled]):not([hidden])')].filter(function(n){ return n.offsetParent !== null; });
  var first = fList[0], last = fList[fList.length - 1];
  first.focus();
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true }));
  var wrappedBack = document.activeElement === last;
  last.focus();
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: false, bubbles: true, cancelable: true }));
  var wrappedFwd = document.activeElement === first;
  return JSON.stringify({ first: first.id, last: last.id, wrappedBack: wrappedBack, wrappedFwd: wrappedFwd });
})()`));
check("Focus trap wraps Tab and Shift+Tab inside reading panel", trap.wrappedBack && trap.wrappedFwd, JSON.stringify(trap));
await ev(`document.getElementById('c-close').click()`);

// Interactive Category Breakdown bar
const catCheck = JSON.parse(await ev(`(function(){
  var segs = document.querySelectorAll('#catbar .catseg').length;
  var legs = [...document.querySelectorAll('#catleg .catbtn')].map(function(b){ return b.textContent.trim(); });
  return JSON.stringify({ segs: segs, legs: legs });
})()`));
check("Category breakdown renders 5 bars and legend chips", catCheck.segs === 5 && catCheck.legs.join("|") === "Code 12|Research 11|Language 2|Video 2|Photo 1", JSON.stringify(catCheck));

await ev(`[...document.querySelectorAll('#catleg .catbtn')][1].click()`);
await sleep(300);
const solo = JSON.parse(await ev(`JSON.stringify({
  shown: document.querySelectorAll('.ev:not(.off)').length,
  resetVis: !document.getElementById('f-reset').hidden
})`));
check("Clicking Research in category breakdown solos 11 Research events", solo.shown === 11 && solo.resetVis, JSON.stringify(solo));

console.log(bad ? "FAILURES " + bad : "ALL PASS");
ws.close();
proc.kill();
process.exit(bad ? 1 : 0);

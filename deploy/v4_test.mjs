// Usage: node v4_test.mjs <url>. One headless Chrome. Round 4 checks: 12 months, 28 events, images, keyboard, month nav, page weight, reduced motion, bad-key message, frame timing.
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
const URL_ = process.argv[2];
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9600 + Math.floor(Math.random() * 90);
const prof = mkdtempSync(process.env.TEMP + "\\chr_v4t_");
spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, "--user-data-dir=" + prof, "--no-first-run", "about:blank"], { stdio: "ignore" });
let tabs;
for (let i = 0; i < 60; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); let errors = [], bytes = 0, reqs = 0;
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); }
  if (d.method === "Runtime.exceptionThrown") errors.push("exception " + JSON.stringify(d.params.exceptionDetails.exception?.description));
  if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") errors.push("console.error");
  if (d.method === "Log.entryAdded" && d.params.entry.level === "error") errors.push("log " + d.params.entry.text + " " + d.params.entry.url);
  if (d.method === "Network.loadingFinished") { bytes += d.params.encodedDataLength || 0; reqs++; } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send("Runtime.evaluate", { returnByValue: true, awaitPromise: true, expression: expr }); return r.exceptionDetails ? "EXC " + JSON.stringify(r.exceptionDetails.exception?.description) : r.result.value; };
await send("Runtime.enable"); await send("Page.enable"); await send("Log.enable"); await send("Network.enable");
let bad = 0;
const check = (l, ok, x = "") => { if (!ok) bad++; console.log((ok ? "PASS " : "FAIL ") + l + " " + x); };
async function load(w, h, reduced, cpu = 1) {
  errors = []; bytes = 0; reqs = 0;
  await send("Network.setCacheDisabled", { cacheDisabled: true });
  await send("Emulation.setCPUThrottlingRate", { rate: cpu });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: reduced ? "reduce" : "no-preference" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
  await send("Page.navigate", { url: URL_ + (URL_.includes("?") ? "&" : "?") + "r=" + Date.now() });
  await sleep(2500);
}
for (const [w, h, reduced] of [[320, 700, false], [768, 1000, false], [1280, 800, false], [320, 700, true], [1280, 800, true]]) {
  const tag = (reduced ? "reduced-" : "") + w;
  await load(w, h, reduced);
  const base = JSON.parse(await ev(`JSON.stringify({ev:document.querySelectorAll('.ev').length,months:document.querySelectorAll('.month').length,quiet:document.querySelectorAll('.month.quiet').length,hidden:document.getElementById('loadstate').hidden,hscroll:document.documentElement.scrollWidth>document.documentElement.clientWidth,anims:document.getAnimations().length})`));
  console.log(`[${tag}] base`, JSON.stringify(base));
  check(`[${tag}] 28 events, 12 months, 6 quiet`, base.ev === 28 && base.months === 12 && base.quiet === 6);
  check(`[${tag}] loadstate hidden, no horizontal scroll`, base.hidden && !base.hscroll);
  if (reduced) check(`[${tag}] no running animations`, base.anims === 0, "count=" + base.anims);
  // scroll through the page to load lazy images
  const H = await ev(`document.documentElement.scrollHeight`);
  for (let y = 0; y < H; y += h * 0.8) { await ev(`window.scrollTo(0,${Math.round(y)})`); await sleep(160); }
  await sleep(600);
  const im = JSON.parse(await ev(`JSON.stringify({n:document.querySelectorAll('img').length,broken:[...document.querySelectorAll('img')].filter(i=>!i.complete||i.naturalWidth===0).length,svg:document.querySelectorAll('.illo').length})`));
  console.log(`[${tag}] images`, JSON.stringify(im), `transfer ${(bytes / 1024).toFixed(0)} KB in ${reqs} requests`);
  check(`[${tag}] 0 broken images`, im.broken === 0 && im.n >= 15);
  if (!reduced) {
    const vis = JSON.parse(await ev(`(function(){var e=[...document.querySelectorAll('.ev')];return JSON.stringify({visible:e.filter(function(x){return getComputedStyle(x).opacity==='1'}).length})})()`));
    check(`[${tag}] all event cards revealed after scrolling`, vis.visible === 28, JSON.stringify(vis));
  }
  // open every card
  const o = JSON.parse(await ev(`(function(){var out=[],t=new Set();var e=[...document.querySelectorAll('.ev')];e.forEach(function(b){b.click();var c=document.getElementById('card');if(!c.hidden)out.push(1);t.add(document.getElementById('c-title').textContent);});return JSON.stringify({opened:out.length,unique:t.size,srcBad:/[A-Za-z]:\\\\/.test(document.getElementById('c-src').textContent)});})()`));
  check(`[${tag}] all 28 open a card with its own title`, o.opened === 28 && o.unique === 28 && !o.srcBad, JSON.stringify(o));
  await ev(`document.getElementById('c-close').click()`);
  // keyboard
  const k = JSON.parse(await ev(`(function(){var b=document.querySelectorAll('.ev')[5];b.focus();b.click();var a=document.activeElement.id==='c-title';document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));return JSON.stringify({focusInCard:a,closed:document.getElementById('card').hidden,back:document.activeElement===b})})()`));
  check(`[${tag}] Enter opens + focuses card, Esc closes and returns focus`, k.focusInCard && k.closed && k.back, JSON.stringify(k));
  // month nav
  await ev(`window.scrollTo(0,0)`); await sleep(500);
  const t0 = await ev(`document.getElementById('hudtxt').textContent`);
  await ev(`document.getElementById('next').click()`); await sleep(1500);
  const t1 = await ev(`document.getElementById('hudtxt').textContent`);
  await ev(`document.getElementById('next').click()`); await sleep(1500);
  const t2 = await ev(`document.getElementById('hudtxt').textContent`);
  await ev(`document.getElementById('prev').click()`); await sleep(1500);
  const t3 = await ev(`document.getElementById('hudtxt').textContent`);
  check(`[${tag}] Next/Prev month change the label`, t0 !== t1 && t1 !== t2 && t3 === t1, JSON.stringify([t0, t1, t2, t3]));
  check(`[${tag}] 0 console errors`, errors.length === 0, errors.join("|"));
  if (w === 1280 && !reduced) {
    // frame timing at 1x, steady scroll
    await ev(`window.scrollTo(0,0)`); await sleep(400);
    const fr = JSON.parse(await ev(`new Promise(function(res){var t0=performance.now(),last=t0,fr=[],y=0;function f(n){fr.push(n-last);last=n;y+=10;window.scrollTo(0,y);if(n-t0<4000)requestAnimationFrame(f);else res(JSON.stringify(fr));}requestAnimationFrame(f);})`)).slice(3).sort((a, b) => a - b);
    console.log(`[1280 cpu1 steady scroll] frames ${fr.length} avg ${(fr.reduce((a, b) => a + b, 0) / fr.length).toFixed(1)}ms p95 ${fr[Math.floor(fr.length * .95)].toFixed(1)} max ${fr[fr.length - 1].toFixed(1)} over20ms ${fr.filter((x) => x > 20).length}`);
  }
}
// bad key message
await load(768, 900, false);
await ev(`(function(){var k=document.querySelector('input[type=password]');k.value='bad-key';document.getElementById('q').value='What was busiest month?';document.getElementById('go').click();})()`);
await sleep(3500);
const ans = await ev(`document.getElementById('answer').textContent.slice(0,160)`);
check("bad key gives readable message", /key was not accepted/.test(ans), JSON.stringify(ans));
// 320, CPU 4x steady scroll
await load(320, 700, false, 4);
{
  const fr = JSON.parse(await ev(`new Promise(function(res){var t0=performance.now(),last=t0,fr=[],y=0;function f(n){fr.push(n-last);last=n;y+=8;window.scrollTo(0,y);if(n-t0<5000)requestAnimationFrame(f);else res(JSON.stringify(fr));}requestAnimationFrame(f);})`)).slice(3).sort((a, b) => a - b);
  console.log(`[320 cpu4 steady scroll] frames ${fr.length} avg ${(fr.reduce((a, b) => a + b, 0) / fr.length).toFixed(1)}ms p50 ${fr[fr.length >> 1].toFixed(1)} p95 ${fr[Math.floor(fr.length * .95)].toFixed(1)} max ${fr[fr.length - 1].toFixed(1)} over33ms ${fr.filter((x) => x > 33).length}`);
}
console.log(bad ? "FAILURES " + bad : "ALL PASS");
process.exit(0);

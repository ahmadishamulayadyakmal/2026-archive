// Usage: node v6_test.mjs <url> <shotdir>. One headless Chrome. Round 6: long stories, chips, month intros, card fit, keyboard, console.
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
const URL_ = process.argv[2];
const SHOTS = process.argv[3];
mkdirSync(SHOTS, { recursive: true });
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9700 + Math.floor(Math.random() * 90);
const prof = mkdtempSync(process.env.TEMP + "\\chr_v6t_");
spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, "--user-data-dir=" + prof, "--no-first-run", "about:blank"], { stdio: "ignore" });
let tabs;
for (let i = 0; i < 60; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); let errors = [];
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); }
  if (d.method === "Runtime.exceptionThrown") errors.push("exception " + JSON.stringify(d.params.exceptionDetails.exception?.description));
  if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") errors.push("console.error");
  if (d.method === "Log.entryAdded" && d.params.entry.level === "error") errors.push("log " + d.params.entry.text + " " + d.params.entry.url); };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send("Runtime.evaluate", { returnByValue: true, awaitPromise: true, expression: expr }); return r.exceptionDetails ? "EXC " + JSON.stringify(r.exceptionDetails.exception?.description) : r.result.value; };
await send("Runtime.enable"); await send("Page.enable"); await send("Log.enable");
let bad = 0;
const check = (l, ok, x = "") => { if (!ok) bad++; console.log((ok ? "PASS " : "FAIL ") + l + " " + x); };
const shot = async (name) => { const r = await send("Page.captureScreenshot", { format: "png" }); writeFileSync(SHOTS + "\\" + name + ".png", Buffer.from(r.data, "base64")); };
for (const [w, h, reduced] of [[320, 700, false], [768, 1000, false], [1280, 800, false], [1280, 800, true]]) {
  const tag = (reduced ? "reduced-" : "") + w;
  errors = [];
  await send("Network.enable"); await send("Network.setCacheDisabled", { cacheDisabled: true });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: reduced ? "reduce" : "no-preference" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
  await send("Page.navigate", { url: URL_ + (URL_.includes("?") ? "&" : "?") + "r=" + Date.now() });
  await sleep(2500);
  const d = JSON.parse(await ev(`JSON.stringify({intros:[...document.querySelectorAll('.mintro')].length,ev:document.querySelectorAll('.ev').length,hscroll:document.documentElement.scrollWidth>document.documentElement.clientWidth,closedHasStory:!!document.querySelector('.ev .c-story'),anims:document.getAnimations().length})`));
  check(`[${tag}] 12 month intros, 28 cards, no hscroll`, d.intros === 12 && d.ev === 28 && !d.hscroll, JSON.stringify(d));
  if (reduced) check(`[${tag}] no running animations`, d.anims === 0, "count=" + d.anims);
  // open each card: story sections, words, chips, fit
  const o = JSON.parse(await ev(`(function(){var bad=[],words=[];var e=[...document.querySelectorAll('.ev')];e.forEach(function(b,i){b.click();var c=document.getElementById('card');var r=c.getBoundingClientRect();var h4=c.querySelectorAll('.c-story h4').length;var wd=c.querySelector('.c-story').textContent.trim().split(/\\s+/).length;words.push(wd);var chips=c.querySelectorAll('.c-chips li').length;var fits=r.top>=0&&r.bottom<=innerHeight+1&&r.left>=-1&&r.right<=innerWidth+1;var tw=c.querySelector('.c-story p').getBoundingClientRect().width;if(h4!==5||wd<150||wd>300||chips<3||!fits)bad.push([i,h4,wd,chips,fits,Math.round(r.top),Math.round(r.bottom)]);});return JSON.stringify({bad:bad,min:Math.min.apply(null,words),max:Math.max.apply(null,words)});})()`));
  check(`[${tag}] all 28 stories: 5 headings, 150-300 words, 3+ chips, card inside viewport`, o.bad.length === 0, JSON.stringify(o));
  // reading width and line height on an open card
  await ev(`document.querySelectorAll('.ev')[27].click()`);
  const rd = JSON.parse(await ev(`(function(){var p=document.querySelector('#c-story p');var cs=getComputedStyle(p);var fs=parseFloat(cs.fontSize);var lh=parseFloat(cs.lineHeight);var cpl=p.getBoundingClientRect().width/(fs*0.5);return JSON.stringify({fs:fs,lh:+(lh/fs).toFixed(2),w:Math.round(p.getBoundingClientRect().width),approxChars:Math.round(cpl)})})()`));
  check(`[${tag}] font >= 16px, line height >= 1.6, column <= 700px`, rd.fs >= 16 && rd.lh >= 1.6 && rd.w <= 700, JSON.stringify(rd));
  await sleep(1200); await shot(`story_${tag}`);
  // scroll inside the card reaches the end (source line visible)
  const sc = JSON.parse(await ev(`(function(){var c=document.getElementById('card'),b=document.getElementById('c-body');var s=getComputedStyle(c).overflowY==='auto'?c:b;s.scrollTop=99999;var src=document.getElementById('c-src').getBoundingClientRect();return JSON.stringify({scrollable:s.scrollHeight>s.clientHeight,srcVisible:src.bottom<=innerHeight+1&&src.top>=0})})()`));
  check(`[${tag}] card scrolls to its source line`, sc.srcVisible, JSON.stringify(sc));
  // keyboard: focus into story, Esc closes, focus returns
  await ev(`document.getElementById('c-close').click()`);
  const k = JSON.parse(await ev(`(function(){var b=document.querySelectorAll('.ev')[10];b.focus();b.click();var a=document.activeElement.id==='c-title';document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));return JSON.stringify({focusInCard:a,closed:document.getElementById('card').hidden,back:document.activeElement===b})})()`));
  check(`[${tag}] focus moves into card, Esc closes, focus returns`, k.focusInCard && k.closed && k.back, JSON.stringify(k));
  // month intro look
  await ev(`document.querySelector('#m-2026-11').scrollIntoView()`); await sleep(1800);
  await shot(`month_nov_${tag}`);
  check(`[${tag}] 0 console errors`, errors.length === 0, errors.join("|"));
}
// Gemini context includes stories
const ctx = await ev(`(function(){var s=JSON.stringify(window.ARCHIVE);return JSON.stringify({len:s.length,hasStory:s.indexOf('"story"')>0,events:window.ARCHIVE.months.reduce(function(a,m){return a+m.events.filter(function(e){return e.story&&e.story.length}).length},0)})})()`);
console.log("context", ctx);
check("Gemini context holds 28 stories", JSON.parse(ctx).events === 28);
console.log(bad ? "FAILURES " + bad : "ALL PASS");
ws.close();
process.exit(bad ? 1 : 0);


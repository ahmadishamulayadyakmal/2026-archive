// Usage: node v1_fix_test.mjs <url> <outdir>. Fix-round checks: sign/traveller overlap, fog label bounds, card docking, bad-key message.
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
const URL_ = process.argv[2], OUT = process.argv[3] || ".";
mkdirSync(OUT, { recursive: true });
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9800 + Math.floor(Math.random() * 100);
const prof = mkdtempSync(process.env.TEMP + "\\chr_fix_");
spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, "--user-data-dir=" + prof, "--no-first-run", "about:blank"], { stdio: "ignore" });
let tabs;
for (let i = 0; i < 60; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send("Runtime.evaluate", { returnByValue: true, awaitPromise: true, expression: expr }); return r.exceptionDetails ? "EXC " + JSON.stringify(r.exceptionDetails.exception?.description) : r.result.value; };
const shot = async (name) => { const r = await send("Page.captureScreenshot", { format: "png" }); writeFileSync(OUT + "\\" + name, Buffer.from(r.data, "base64")); };
await send("Runtime.enable"); await send("Page.enable");
let bad = 0;
const check = (l, ok, x = "") => { if (!ok) bad++; console.log((ok ? "PASS " : "FAIL ") + l + " " + x); };

async function load(w, h) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
  await send("Page.navigate", { url: URL_ + "?r=" + Date.now() });
  await sleep(2500);
}
// 320: at every sign, traveller must not cover the sign text; every fog label inside the screen
await load(320, 800);
const signs = JSON.parse(await ev(`JSON.stringify([...document.querySelectorAll('.sign')].map(s=>s.offsetTop))`));
const n = signs.length;
let worst = 0, covered = [];
for (let i = 0; i < n; i++) {
  const r = JSON.parse(await ev(`(function(){var s=document.querySelectorAll('.sign')[${i}];s.scrollIntoView({block:'center'});return new Promise(function(res){setTimeout(function(){
    var a=s.querySelector('.pin').getBoundingClientRect(), t=document.getElementById('traveller').getBoundingClientRect();
    var cx=a.left+a.width/2, cy=a.top+a.height/2; var top=document.elementFromPoint(cx,cy);
    res(JSON.stringify({name:s.querySelector('h3').textContent, topIsSign:!!(top&&s.contains(top))}));},400);});})()`));
  if (!r.topIsSign) covered.push(r.name);
  if (i === 6) await shot("fix-320-sign.png");
}
check("[320] every sign is on top at its centre (traveller does not cover it)", covered.length === 0, JSON.stringify(covered));
const fogs = JSON.parse(await ev(`JSON.stringify([...document.querySelectorAll('.fog p')].map(p=>{var b=p.getBoundingClientRect();return {l:Math.round(b.left),r:Math.round(b.right),h:Math.round(b.height)}}))`));
check("[320] fog labels inside 0..320", fogs.length === 6 && fogs.every((f) => f.l >= 0 && f.r <= 320), JSON.stringify(fogs));
await ev(`document.querySelectorAll('.fog')[0].scrollIntoView({block:'center'})`); await sleep(500); await shot("fix-320-fog.png");
// 1280: open card, check trail visible above card
await load(1280, 800);
await ev(`document.querySelectorAll('.ev')[13].scrollIntoView({block:'center'})`); await sleep(500);
await ev(`document.querySelectorAll('.ev')[13].click()`); await sleep(900);
const g = JSON.parse(await ev(`(function(){var c=document.getElementById('card').getBoundingClientRect(),b=document.querySelectorAll('.ev')[13].getBoundingClientRect(),t=document.getElementById('traveller').getBoundingClientRect();return JSON.stringify({cardTop:Math.round(c.top),cardH:Math.round(c.height),vh:innerHeight,lmBottom:Math.round(b.bottom),travBottom:Math.round(t.bottom)})})()`));
check("[1280] card docked low, landmark and traveller above it", g.lmBottom < g.cardTop && g.travBottom < g.cardTop && g.cardTop > g.vh * 0.55, JSON.stringify(g));
await shot("fix-1280-card.png");
// source labels
const src = await ev(`(function(){var o=0;for(var i=0;i<28;i++){document.querySelectorAll('.ev')[i].click();var s=document.querySelector('#card .src');if(s&&/[A-Za-z]:\\\\/.test(s.textContent))o++;}return o})()`);
check("no drive paths in any card source", src === 0, "bad=" + src);
// bad key flow
await load(768, 900);
await ev(`(function(){var k=document.querySelector('input[type=password]');k.value='bad-key';document.getElementById('q').value='What was busiest month?';document.getElementById('go').click();})()`);
await sleep(3500);
const ans = await ev(`document.getElementById('answer').textContent.slice(0,200)`);
check("bad key gives readable message", /key was not accepted|Gemini did not answer/.test(ans), JSON.stringify(ans));
console.log(bad ? "FAILURES " + bad : "ALL PASS");
process.exit(0);

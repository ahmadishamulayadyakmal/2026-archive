import { spawn } from "node:child_process";
import http from "node:http";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
const SITE = "D:/Kiro/Dev New Year Challenge/archive/site";
const DATA = JSON.parse(readFileSync("D:/Kiro/Dev New Year Challenge/archive/data/archive.json", "utf8").replace(/^\uFEFF/, ""));
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png" };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split("?")[0]); if (p === "/") p = "/index.html";
  const f = path.join(SITE, p);
  if (!existsSync(f)) { r.writeHead(404); r.end("nf"); return; }
  r.writeHead(200, { "content-type": types[path.extname(f)] || "text/plain" }); r.end(readFileSync(f));
}).listen(8765);
const port = 9444;
const p = spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, "--user-data-dir=" + process.env.TEMP + "\\chr_check", "--no-first-run", "--disable-gpu", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tabs;
for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); let errors = []; let reqs = [];
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); }
  if (d.method === "Runtime.exceptionThrown") errors.push("exception " + d.params.exceptionDetails.text + " " + (d.params.exceptionDetails.exception?.description || ""));
  if (d.method === "Runtime.consoleAPICalled" && (d.params.type === "error" || d.params.type === "warning")) errors.push("console." + d.params.type + " " + JSON.stringify(d.params.args.map((a) => a.value)));
  if (d.method === "Log.entryAdded" && ["error", "warning"].includes(d.params.entry.level)) errors.push("log " + d.params.entry.text + " " + d.params.entry.url);
  if (d.method === "Network.requestWillBeSent") reqs.push(d.params.request.method + " " + d.params.request.url);
};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send("Runtime.evaluate", { returnByValue: true, awaitPromise: true, expression: expr }); return r.result.value ?? r.exceptionDetails; };
await send("Runtime.enable"); await send("Log.enable"); await send("Page.enable"); await send("Network.enable");
const total = DATA.months.reduce((n, m) => n + m.events.length, 0);
console.log("archive.json events:", total);
const urls = { file: "file:///D:/Kiro/Dev%20New%20Year%20Challenge/archive/site/index.html", http: "http://127.0.0.1:8765/index.html" };
for (const [mode, url] of Object.entries(urls)) for (const w of [320, 768, 1280]) {
  errors = []; reqs = [];
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 700 });
  await send("Page.navigate", { url }); await sleep(1500);
  const o = await ev(`JSON.stringify({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,bodysw:document.body.scrollWidth,events:document.querySelectorAll('.ev').length,months:document.querySelectorAll('.month').length,count:document.getElementById('count').textContent,stats:[...document.querySelectorAll('.stat')].map(s=>s.textContent),
   wide:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+1).map(e=>e.tagName+'.'+e.className).slice(0,5)})`);
  console.log(`[${mode} ${w}]`, o);
  console.log(`  errors: ${errors.length}`, errors, "external reqs:", reqs.filter(r => !r.includes("127.0.0.1") && !r.startsWith("GET file:")));
}
// Detailed checks on http at each width
await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
errors = []; await send("Page.navigate", { url: urls.http }); await sleep(1500);
// 1: content match for every event
const dom = JSON.parse(await ev(`JSON.stringify([...document.querySelectorAll('.month')].map(m=>({h:m.querySelector('h3').textContent,evs:[...m.querySelectorAll('.ev')].map(b=>({t:b.textContent,d:document.getElementById(b.getAttribute('aria-controls')).textContent}))})))`));
let bad = 0, seen = 0;
DATA.months.forEach((m, mi) => {
  const dm = dom[mi];
  if (dm.evs.length !== m.events.length) { bad++; console.log("COUNT MISMATCH", m.month, dm.evs.length, m.events.length); }
  m.events.forEach((e, i) => { const x = dm.evs[i]; if (!x) return; seen++;
    const okb = x.t.includes(e.date.slice(5)) && x.t.includes(e.title);
    const okd = x.d.includes(e.text) && x.d.includes(e.source) && x.d.includes(e.title) && x.d.includes(e.date) && x.d.includes(e.category);
    if (!okb || !okd) { bad++; console.log("MISMATCH", m.month, i, e.title, okb, okd); } });
  const c = DATA.stats.git.commits_by_month[m.month];
  const want = c ? c + " commits" : "no commits found";
  if (!dm.h.includes(want)) { bad++; console.log("COMMIT LABEL MISMATCH", m.month, dm.h); }
});
console.log("events matched:", seen, "of", total, "mismatches:", bad);
// 2: filters
const names = ["Code", "Research", "Video", "Language", "Photo"]; const cats = ["code", "research", "video", "language", "photo"];
for (let i = 0; i < 5; i++) {
  await ev(`document.querySelectorAll('.chip')[${i}].click()`);
  const c = await ev(`document.getElementById('count').textContent+' | pressed='+document.querySelectorAll('.chip')[${i}].getAttribute('aria-pressed')+' | '+document.querySelectorAll('.ev').length`);
  const exp = total - DATA.months.reduce((n, m) => n + m.events.filter(e => e.category === cats[i]).length, 0);
  console.log("filter off", names[i], "->", c, "expected shown", exp);
  await ev(`document.querySelectorAll('.chip')[${i}].click()`);
}
// all off
await ev(`document.querySelectorAll('.chip').forEach(c=>c.click())`);
console.log("all off:", await ev(`document.getElementById('count').textContent+' | '+[...document.querySelectorAll('.quietnote')].length+' notes'`));
await ev(`document.querySelectorAll('.chip').forEach(c=>c.click())`);
console.log("all on:", await ev(`document.getElementById('count').textContent`));
// 3: click open/close
console.log("click:", await ev(`(()=>{const b=document.querySelector('.ev');const d=document.getElementById(b.getAttribute('aria-controls'));const r=[d.hidden];b.click();r.push(d.hidden,b.getAttribute('aria-expanded'));b.click();r.push(d.hidden,b.getAttribute('aria-expanded'));return JSON.stringify(r)})()`));
// 4: keyboard: Tab to first chip, Enter on event
async function key(k, code, vk) { await send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code, windowsVirtualKeyCode: vk, text: k === "Enter" ? "\r" : undefined }); await send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code, windowsVirtualKeyCode: vk }); }
await send("Page.navigate", { url: urls.http }); await sleep(1200);
const trail = []; let firstEv = false;
for (let i = 0; i < 12; i++) {
  await key("Tab", "Tab", 9); await sleep(60);
  const a = await ev(`(()=>{const e=document.activeElement;const cs=getComputedStyle(e);return e.tagName+'.'+e.className+' '+(e.textContent||'').slice(0,20)+' outline='+cs.outlineStyle+' '+cs.outlineWidth+' '+cs.outlineColor})()`);
  trail.push(a);
  if (!firstEv && /^BUTTON\.ev/.test(a)) {
    firstEv = true;
    await key("Enter", "Enter", 13); await sleep(100);
    console.log("Enter on event ->", await ev(`document.activeElement.getAttribute('aria-expanded')+' detail hidden='+document.getElementById(document.activeElement.getAttribute('aria-controls')).hidden`));
    await key(" ", "Space", 32); await sleep(100);
    console.log("Space on event ->", await ev(`document.activeElement.getAttribute('aria-expanded')`));
  }
}
console.log("tab trail:\n  " + trail.join("\n  "));
// Enter on filter chip via keyboard
await send("Page.navigate", { url: urls.http }); await sleep(1200);
await key("Tab", "Tab", 9); await key("Tab", "Tab", 9); await sleep(50); // skip link, then first chip
console.log("focus now:", await ev(`document.activeElement.className+' '+document.activeElement.textContent`));
await key("Enter", "Enter", 13); await sleep(100);
console.log("Enter on chip ->", await ev(`document.activeElement.getAttribute('aria-pressed')+' '+document.getElementById('count').textContent`));
// 5: contrast
const contrast = await ev(`(()=>{
 function lum(c){const m=c.match(/[\\d.]+/g).map(Number);const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(m[0])+.7152*f(m[1])+.0722*f(m[2])}
 function bg(e){while(e){const c=getComputedStyle(e).backgroundColor;const m=c.match(/[\\d.]+/g);if(m&&(m.length<4||+m[3]>0.5))return c;e=e.parentElement}return 'rgb(20,16,14)'}
 const out=[];const seen=new Set();
 document.querySelectorAll('h1,h1 span,.sub,.stat b,.stat span,.hint,.chip,.ev,.ev time,.month h3,.month h3 small,.quietnote,.note,.btn,label,.answer,.err,footer p,.tag,.curve text,.src,input,textarea').forEach(e=>{
  const cs=getComputedStyle(e);const k=e.tagName+e.className+cs.color+bg(e);if(seen.has(k))return;seen.add(k);
  const a=lum(cs.color),b=lum(bg(e));const r=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);out.push((r<4.5?'LOW ':'ok  ')+r.toFixed(2)+' '+e.tagName+'.'+e.className+' '+cs.color+' on '+bg(e)+' '+cs.fontSize)});
 return out.join('\\n')})()`);
console.log("contrast:\n" + contrast);
// open detail contrast + tag
// 6: no-key path
await send("Page.navigate", { url: urls.http }); await sleep(1200); reqs = [];
await ev(`document.getElementById('key').value='';document.getElementById('go').click()`);
console.log("no-key answer:", JSON.stringify(await ev(`document.getElementById('answer').textContent`)));
console.log("network after no-key click:", reqs.filter(r => !r.startsWith("GET http://127")));
await ev(`document.getElementById('q').value='';document.getElementById('go').click()`);
console.log("empty q:", await ev(`document.getElementById('answer').textContent`));
// summary correctness
console.log("storage after no-key:", await ev(`JSON.stringify({ls:Object.keys(localStorage),ss:Object.keys(sessionStorage)})`));
// fake key with intercepted fetch: inspect request, key storage
await ev(`window.__f=[];window.fetch=function(u,o){window.__f.push({u:u,m:o.method,h:o.headers,b:o.body.slice(0,120),bl:o.body.length});return Promise.reject(new Error('blocked by test'))}`);
await ev(`document.getElementById('q').value='test?';const k=document.getElementById('key');k.value='FAKEKEY123';k.dispatchEvent(new Event('change'));document.getElementById('go').click()`);
await sleep(300);
console.log("fake-key request:", await ev(`JSON.stringify(window.__f)`));
console.log("storage after fake key:", await ev(`JSON.stringify({ls:Object.entries(localStorage),ss:Object.entries(sessionStorage),cookie:document.cookie})`));
console.log("error answer:", JSON.stringify((await ev(`document.getElementById('answer').textContent`)).slice(0, 80)), "btn disabled:", await ev(`document.getElementById('go').disabled`));
console.log("key input type:", await ev(`document.getElementById('key').type+' autocomplete='+document.getElementById('key').autocomplete`));
// 7: reduced motion
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await send("Page.navigate", { url: urls.http }); await sleep(1200);
console.log("reduced:", await ev(`(()=>{document.querySelector('.ev').click();const d=document.querySelector('.detail:not([hidden])');const cs=getComputedStyle(d);const e=getComputedStyle(document.querySelector('.ev'));return JSON.stringify({anim:cs.animationName,trans:e.transitionDuration,scroll:getComputedStyle(document.documentElement).scrollBehavior})})()`));
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
await send("Page.navigate", { url: urls.http }); await sleep(1200);
console.log("no-pref:", await ev(`(()=>{document.querySelector('.ev').click();const d=document.querySelector('.detail:not([hidden])');return JSON.stringify({anim:getComputedStyle(d).animationName,scroll:getComputedStyle(document.documentElement).scrollBehavior})})()`));
// 8: open details at 320 for overflow
await send("Emulation.setDeviceMetricsOverride", { width: 320, height: 800, deviceScaleFactor: 1, mobile: true });
await send("Page.navigate", { url: urls.http }); await sleep(1200);
console.log("320 all details open:", await ev(`(()=>{document.querySelectorAll('.ev').forEach(b=>b.click());return JSON.stringify({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,minBtn:Math.min(...[...document.querySelectorAll('.ev,.chip,.btn')].map(e=>e.getBoundingClientRect().height))})})()`));
console.log("final errors:", errors);
ws.close(); p.kill(); srv.close(); process.exit(0);

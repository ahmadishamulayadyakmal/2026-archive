// Probe https://anubi.io/ in one headless Chrome: screenshots, computed styles, fonts, libs. For style study only.
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
const OUT = process.argv[2] || "..\\check\\anubi";
mkdirSync(OUT, { recursive: true });
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9950 + Math.floor(Math.random() * 40);
const prof = mkdtempSync(process.env.TEMP + "\\chr_an_");
spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, "--user-data-dir=" + prof, "--no-first-run", "--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader", "about:blank"], { stdio: "ignore" });
let tabs;
for (let i = 0; i < 60; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); const reqs = [];
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); }
  if (d.method === "Network.responseReceived") reqs.push(d.params.response.url.slice(0, 140) + " " + d.params.response.mimeType); };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send("Runtime.evaluate", { returnByValue: true, awaitPromise: true, expression: expr }); return r.exceptionDetails ? "EXC " + JSON.stringify(r.exceptionDetails.exception?.description) : r.result.value; };
const shot = async (name) => { const r = await send("Page.captureScreenshot", { format: "png" }); writeFileSync(OUT + "\\" + name, Buffer.from(r.data, "base64")); };
await send("Runtime.enable"); await send("Page.enable"); await send("Network.enable");
for (const [w, h, tag] of [[1280, 800, "d"], [390, 844, "m"]]) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
  await send("Page.navigate", { url: "https://anubi.io/" });
  await sleep(6000);
  await shot(`${tag}_0.png`);
  const info = await ev(`JSON.stringify({title:document.title,docH:document.documentElement.scrollHeight,canvases:[...document.querySelectorAll('canvas')].map(c=>c.width+'x'+c.height),
    body:(function(){var s=getComputedStyle(document.body);return {bg:s.backgroundColor,color:s.color,font:s.fontFamily,size:s.fontSize}})(),
    h:[...document.querySelectorAll('h1,h2,h3,p,a,button,nav,li')].slice(0,40).map(function(e){var s=getComputedStyle(e);var r=e.getBoundingClientRect();return [e.tagName,(e.innerText||'').trim().slice(0,40),s.fontFamily.slice(0,50),s.fontSize,s.fontWeight,s.textTransform,s.letterSpacing,s.lineHeight,s.color,Math.round(r.left),Math.round(r.top),Math.round(r.width)].join('|')}),
    css:[...document.styleSheets].map(function(s){return s.href||'inline'}),
    scripts:[...document.scripts].map(function(s){return s.src||'inline'}),
    fonts:[...document.fonts].map(function(f){return f.family+' '+f.weight+' '+f.status}),
    vars:(function(){var o=[];try{var cs=getComputedStyle(document.documentElement);for(var i=0;i<cs.length;i++){if(cs[i].indexOf('--')===0)o.push(cs[i]+':'+cs.getPropertyValue(cs[i]).trim().slice(0,40))}}catch(e){}return o.slice(0,40)})(),
    cursor:getComputedStyle(document.body).cursor, libs:{gsap:!!window.gsap,three:!!window.THREE,lenis:!!window.Lenis,scrollTrigger:!!window.ScrollTrigger,barba:!!window.barba}})`);
  writeFileSync(OUT + `\\info_${tag}.json`, info);
  const sh = await ev(`document.documentElement.scrollHeight`);
  for (let i = 1; i <= 5; i++) {
    await ev(`window.scrollTo(0, ${Math.round((sh - h) * i / 5)})`);
    await sleep(1500);
    await shot(`${tag}_s${i}.png`);
  }
  await ev(`window.scrollTo(0,0)`); await sleep(800);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: Math.round(w / 2), y: Math.round(h / 2) });
  await sleep(600); await shot(`${tag}_hover.png`);
}
writeFileSync(OUT + "\\requests.txt", [...new Set(reqs)].join("\n"));
console.log("done", reqs.length);
process.exit(0);

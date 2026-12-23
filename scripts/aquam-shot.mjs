import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const PORT = 4188;
const CDP_PORT = 9229;
const OUT = process.argv[2];

const preview = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PORT)], {
  cwd: process.cwd(),
  stdio: 'ignore',
});

await new Promise(r => setTimeout(r, 2000));

const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new',
  '--remote-debugging-port=' + CDP_PORT,
  '--no-first-run',
  '--no-default-browser-check',
  '--window-size=1440,900',
  '--hide-scrollbars',
  'about:blank',
], { stdio: 'ignore' });

let wsUrl = null;
for (let i = 0; i < 30; i++) {
  try {
    const res = await fetch('http://127.0.0.1:' + CDP_PORT + '/json/list');
    const list = await res.json();
    const page = list.find(t => t.type === 'page');
    if (page && page.webSocketDebuggerUrl) { wsUrl = page.webSocketDebuggerUrl; break; }
  } catch {}
  await new Promise(r => setTimeout(r, 300));
}
if (!wsUrl) throw new Error('Chrome CDP failed to start');

const ws = new WebSocket(wsUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0;
const pending = new Map();
ws.onmessage = e => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
  }
};
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const mid = ++id;
  pending.set(mid, { resolve, reject });
  ws.send(JSON.stringify({ id: mid, method, params }));
});

const sleep = ms => new Promise(r => setTimeout(r, ms));
const evalJs = async expr => {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  return r.result && r.result.value;
};
const shot = async name => {
  await sleep(800);
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(OUT + '/' + name, Buffer.from(data, 'base64'));
  console.log('Saved', name);
};

try {
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
  await send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/' });
  await sleep(2500);

  const imgCheck = await evalJs('Array.from(document.images).map(i => ({ src: i.getAttribute("src"), ok: i.complete && i.naturalWidth > 0, w: i.naturalWidth }))');
  console.log('Images:', JSON.stringify(imgCheck));

  await shot('desktop-01-arrival.png');

  await evalJs('(() => { const el = document.querySelector("[class*=story]") || document.body; const h = el.scrollHeight || 5000; window.scrollTo(0, Math.round(h * 0.44)); })()');
  await shot('desktop-02-exploded.png');

  await evalJs('(() => { const el = document.querySelector("[class*=story]") || document.body; const h = el.scrollHeight || 5000; window.scrollTo(0, Math.round(h * 0.94)); })()');
  await shot('desktop-03-desert-landing.png');

  await evalJs('(() => { const el = document.querySelector(".editorial-hero, #editorial, #hero") || (document.querySelector("img[src*=hero-desert]") && document.querySelector("img[src*=hero-desert]").closest("section")); if (el) el.scrollIntoView({ behavior: "instant" }); })()');
  await shot('desktop-04-hero.png');

  await evalJs('(() => { const el = document.querySelector("#collection"); if (el) el.scrollIntoView({ behavior: "instant" }); })()');
  await shot('desktop-05-collection.png');

  await evalJs('(() => { const card = document.querySelector("#collection button, .product-card button"); if (card) card.click(); })()');
  await sleep(500);
  await evalJs('(() => { const btns = Array.from(document.querySelectorAll("button")); const addBtn = btns.find(b => /add to.*bag|reserve/i.test(b.textContent || "")); if (addBtn) addBtn.click(); })()');
  await sleep(600);
  await shot('desktop-06-bag.png');

  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/' });
  await sleep(2200);
  await shot('mobile-01-arrival.png');

  await evalJs('(() => { const el = document.querySelector("[class*=story]") || document.body; const h = el.scrollHeight || 4500; window.scrollTo(0, Math.round(h * 0.44)); })()');
  await shot('mobile-02-exploded.png');

  await evalJs('(() => { const el = document.querySelector("#collection"); if (el) el.scrollIntoView({ behavior: "instant" }); })()');
  await shot('mobile-03-collection.png');
} finally {
  ws.close();
  chrome.kill('SIGTERM');
  preview.kill('SIGTERM');
}

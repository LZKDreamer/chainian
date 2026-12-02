/* 临时：按 HANDOFF §6.18 的口径复测首屏与切封面（390×844 / DPR2 / 4x CPU 降速）。
 *   node perf-check.mjs [dist/maker.html|dist/site/maker.html]
 */
import path from 'node:path';
import fs from 'node:fs';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SITE = path.join(ROOT, 'dist/site');
const target = process.argv[2] || 'dist/maker.html';

const MIME = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
  let file = p === '/' ? path.join(SITE, 'index.html') : path.join(SITE, p);
  if (target.startsWith('dist/') && !target.startsWith('dist/site')) file = path.join(ROOT, target);
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); res.end('nope'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(buf);
  });
}).listen(8391);

const url = target.startsWith('dist/site') ? 'http://127.0.0.1:8391/maker.html' : 'http://127.0.0.1:8391/maker.html';

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--hide-scrollbars'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const cdp = await page.target().createCDPSession();
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });

const t0 = Date.now();
await page.goto(url, { waitUntil: 'domcontentloaded' });
console.log('DOMContentLoaded  ' + (Date.now() - t0) + 'ms');
await page.waitForFunction(() => document.documentElement.dataset.coverReady === '1', { timeout: 120000 });
console.log('静态封面就绪    ' + (Date.now() - t0) + 'ms');
await page.waitForFunction(() => ['live', 'static'].includes(document.documentElement.dataset.previewState), { timeout: 120000 });
const previewState = await page.evaluate(() => document.documentElement.dataset.previewState);
console.log('立体预览        ' + previewState + '  ' + (Date.now() - t0) + 'ms');

for (const [label, ctx] of [['主文档', page], ['预览 iframe', page.frames().find((f) => f !== page.mainFrame())]]) {
  const list = await ctx.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const res = performance.getEntriesByType('resource').map((r) => [r.name.split('/').pop().slice(0, 28), r.encodedBodySize || 0]);
    return { nav: nav ? nav.encodedBodySize || 0 : 0, res };
  });
  const total = list.nav + list.res.reduce((a, r) => a + r[1], 0);
  const big = list.res.filter((r) => r[1] > 20000).map((r) => r[0] + ' ' + Math.round(r[1] / 1024) + 'KB');
  console.log(`${label} 传输 ${(total / 1024).toFixed(0)}KB / ${list.res.length} 个请求  ${big.join('  ')}`);
}

const frame = page.frames().find((f) => f !== page.mainFrame());
await frame.evaluate(() => {
  window.__lt = [];
  new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push(Math.round(e.duration)); })
    .observe({ type: 'longtask' });
  const proto = WebGL2RenderingContext.prototype;
  window.__c = { link: 0 };
  const l = proto.linkProgram;
  proto.linkProgram = function (...a) { window.__c.link++; return l.apply(this, a); };
});

// 前两次是「新外观」，第三次切回上一次用过的外观（spare 命中），只该有换场动画的开销
for (const theme of ['rose', 'gold', 'rose', 'christmas', 'rose']) {
  await page.click('[data-tool="cover"]');
  await page.click(`.theme[data-id="${theme}"]`);
  await new Promise((r) => setTimeout(r, 1500));
  const out = await frame.evaluate(() => {
    const lt = window.__lt; window.__lt = [];
    const c = window.__c.link; window.__c.link = 0;
    return { lt, link: c };
  });
  console.log(`切到 ${theme.padEnd(9)} 阻塞 ${String(out.lt.reduce((a, b) => a + b, 0)).padStart(4)}ms  编译 ${out.link}  长任务 ${JSON.stringify(out.lt)}`);
}

await browser.close();
server.close();

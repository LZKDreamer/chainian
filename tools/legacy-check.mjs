/* 老浏览器兜底验收：手机自带浏览器常见 Chromium 70~86，不认 inset 简写、
 * 也不认 aspect-ratio。这里把这两类声明去掉、强制走 @supports 兜底，确认火漆开场
 * 仍然是满屏的、信封和火漆都有尺寸，而不是左上角一条提示。
 *
 *   node legacy-check.mjs
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'dist/site');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const outDir = path.join(ROOT, 'tools/out-legacy');
fs.mkdirSync(outDir, { recursive: true });

const MIME = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };

// 可选：直接验线上那份 HTML（本地起一个只回 index.html 的壳，资源 404 不影响火漆层）
const liveUrl = (process.env.CARD_URL || '').replace(/\/$/, '');
const liveHtml = liveUrl
  ? await fetch(liveUrl + '/index.html?cb=' + Date.now()).then((r) => r.text())
  : null;

function legacyHtml() {
  let html = liveHtml || fs.readFileSync(path.join(SITE, 'index.html'), 'utf8');
  // 现代覆盖块（@supports (aspect-ratio...)）要关掉，模拟老浏览器不认它。
  // 注意：不把 @supports not (inset:0) 改成 @media all——要验证的是「不动 @supports、
  // 只靠直接写在元素上的 top/right/bottom/left」也能撑住。
  html = html.replace(/@supports \(aspect-ratio: 1 \/ 1\)/g, '@media not all');
  html = html.replace(/inset:\s*0;?/g, '');
  html = html.replace(/aspect-ratio:\s*[^;}]+;?/g, '');
  return html;
}

const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
  if (p === '/' || p === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html;charset=utf-8' });
    res.end(legacyHtml());
    return;
  }
  const f = path.join(SITE, p);
  fs.readFile(f, (e, b) => {
    if (e) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    res.end(b);
  });
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = 'http://127.0.0.1:' + server.address().port;

const payload = fs.readFileSync(path.join(ROOT, 'tools/sample-payload.txt'), 'utf8').trim();
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));

await page.goto(base + '/index.html#' + payload, { waitUntil: 'domcontentloaded' });
await page.waitForSelector('#seal', { visible: true, timeout: 30000 });
await new Promise((r) => setTimeout(r, 500));

const problems = [];
function check(ok, msg) { console.log((ok ? '  ✓ ' : '  ✗ ') + msg); if (!ok) problems.push(msg); }

const m = await page.evaluate(() => {
  const box = (s) => {
    const r = document.querySelector(s).getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  };
  return {
    vw: innerWidth, vh: innerHeight,
    veil: box('#veil'), env: box('#env'), seal: box('#seal'), stage: box('.veil__stage'),
    hint: document.querySelector('#veilHint').textContent,
  };
});

check(m.veil.w >= m.vw - 1 && m.veil.h >= m.vh - 1, '火漆开场铺满屏幕（' + Math.round(m.veil.w) + '×' + Math.round(m.veil.h) + '）');
check(m.env.w > 200 && m.env.h > 280, '信封有尺寸（' + Math.round(m.env.w) + '×' + Math.round(m.env.h) + '）');
check(m.seal.w > 60 && m.seal.h > 60 && Math.abs(m.seal.w - m.seal.h) < 3, '火漆是正方形且有尺寸（' + Math.round(m.seal.w) + '×' + Math.round(m.seal.h) + '）');
check(m.stage.y > 0 && m.stage.y + m.stage.h < m.vh, '提示 / 信封整体在视口内（y=' + Math.round(m.stage.y) + '）');
check(m.hint.indexOf('火漆') >= 0, '提示文案正常');

await page.screenshot({ path: path.join(outDir, 'seal-legacy.png') });
check(errors.length === 0, '没有 JS 报错' + (errors.length ? '：' + errors[0] : ''));

await browser.close();
server.close();
console.log('\n' + (problems.length ? '失败 ' + problems.length + ' 项' : '全部通过'));
process.exit(problems.length ? 1 : 0);

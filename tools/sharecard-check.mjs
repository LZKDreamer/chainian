/* 收件人分享验收：打开卡片 -> 点分享 -> 生成 1080×1440 图片 -> 真的落盘。
 *
 *   node sharecard-check.mjs
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'dist/site');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const outDir = path.join(ROOT, 'tools/out-sharecard');
const dlDir = path.join(outDir, 'downloads');
fs.rmSync(dlDir, { recursive: true, force: true });
fs.mkdirSync(dlDir, { recursive: true });

const MIME = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };
const liveUrl = (process.env.CARD_URL || '').replace(/\/$/, '');
let server = null;
let base;
if (liveUrl) {
  base = liveUrl;
} else {
  server = http.createServer((req, res) => {
    const p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
    const f = p === '/' ? path.join(SITE, 'index.html') : path.join(SITE, p);
    fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(b); });
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + server.address().port;
}

const problems = [];
function check(ok, msg) { console.log((ok ? '  ✓ ' : '  ✗ ') + msg); if (!ok) problems.push(msg); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1');
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

const payload = fs.readFileSync(path.join(ROOT, 'tools/sample-payload.txt'), 'utf8').trim();
await page.goto(base + '/index.html#' + payload, { waitUntil: 'domcontentloaded' });
await page.waitForSelector('#seal', { visible: true, timeout: 30000 });
await page.click('#seal');
await page.waitForFunction(() => document.body.classList.contains('stage-card'), { timeout: 20000 });
await sleep(1800);

const client = await page.target().createCDPSession();
await client.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dlDir, eventsEnabled: true });

const btn = await page.$eval('#cardShare', (e) => ({ hidden: e.hidden, w: e.getBoundingClientRect().width }));
check(btn.w > 0, '分享按钮在卡片工具栏里可见');

await page.click('#cardShare');
await page.waitForFunction(() => {
  const img = document.getElementById('scImg');
  return !img.hidden && img.naturalWidth === 1080 && img.naturalHeight === 720;
}, { timeout: 15000 });
await sleep(300);
const state = await page.evaluate(() => ({
  src: document.getElementById('scImg').src.slice(0, 22),
  disabled: document.getElementById('scSave').disabled,
  video: !document.getElementById('scVideo').hidden,
  text: document.getElementById('sc').textContent,
}));
check(state.src.startsWith('data:image/png'), '分享图是 1080×720 的 PNG');
check(!state.disabled, '保存按钮已可用');
check(!/小红书|微信|朋友圈/.test(state.text), '分享面板没有平台引导文案');
await page.screenshot({ path: path.join(outDir, 'card-share.png') });

await page.click('#scSave');
let files = [];
for (let i = 0; i < 40; i++) {
  files = fs.readdirSync(dlDir).filter((f) => f.endsWith('.png'));
  if (files.length) break;
  await sleep(250);
}
check(files.length === 1, '保存图片真的落盘（' + (files[0] || '没有文件') + '）');
if (files[0]) {
  const size = fs.statSync(path.join(dlDir, files[0])).size;
  check(size > 50000, '图片不是空图（' + Math.round(size / 1024) + 'KB）');
}

// 录 6 秒视频
if (state.video) {
  await page.click('#scVideo');
  await sleep(7500);
  const vids = fs.readdirSync(dlDir).filter((f) => /\.(webm|mp4)$/.test(f));
  check(vids.length === 1, '录 6 秒视频真的落盘（' + (vids[0] || '没有文件') + '）');
  if (vids[0]) {
    const vs = fs.statSync(path.join(dlDir, vids[0])).size;
    check(vs > 10000, '视频不是空文件（' + Math.round(vs / 1024) + 'KB）');
  }
  check(!(await page.$eval('#sc', (e) => e.hidden)), '录完视频分享面板回到前台');
} else {
  console.log('  - 当前浏览器不支持 canvas 录制，跳过视频');
}

await page.keyboard.press('Escape');
await sleep(200);
check(await page.$eval('#sc', (e) => e.hidden), 'Esc 关闭分享面板');
check(errors.length === 0, '没有 JS 报错' + (errors.length ? '：' + errors[0] : ''));

await browser.close();
if (server) server.close();
console.log('\n' + (problems.length ? '失败 ' + problems.length + ' 项' : '全部通过'));
process.exit(problems.length ? 1 : 0);

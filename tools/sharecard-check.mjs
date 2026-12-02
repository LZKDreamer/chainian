/* 收件人分享验收：打开卡片 -> 点分享 -> 生成 1080×1350 JPEG -> 点图看大图 -> 真的落盘；
 * 再验 6 秒录制有没有可见状态、进度和取消。
 *
 *   node sharecard-check.mjs                 # 正常录制
 *   node sharecard-check.mjs --no-capture    # 模拟夸克拦截 captureStream：隐藏录制键 + 给说明
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const jsQR = require('jsqr');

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
const noCapture = process.argv.includes('--no-capture');

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'],
});
const page = await browser.newPage();
if (noCapture) {
  // 夸克的广告过滤会让 captureStream 返回空流，这里等价模拟
  await page.evaluateOnNewDocument(() => {
    HTMLCanvasElement.prototype.captureStream = function () { return new MediaStream(); };
  });
}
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
  return !img.hidden && img.naturalWidth === 1080 && img.naturalHeight === 1350;
}, { timeout: 15000 });
await sleep(300);
const state = await page.evaluate(() => ({
  src: document.getElementById('scImg').src.slice(0, 22),
  disabled: document.getElementById('scSave').disabled,
  video: !document.getElementById('scVideo').hidden,
  text: document.getElementById('sc').textContent,
}));
check(state.src.startsWith('data:image/jpeg'), '分享图是 1080×1350 的 JPEG');
check(!state.disabled, '保存按钮已可用');
check(!/小红书|微信|朋友圈/.test(state.text), '分享面板没有平台引导文案');
if (noCapture) {
  check(await page.$eval('#scVideo', (e) => e.hidden), 'captureStream 被拦截时隐藏录制按钮');
  check(!(await page.$eval('#scVideoNote', (e) => e.hidden)), 'captureStream 被拦截时显示原因和替代方案');
  check(/不支持|夸克/.test(await page.$eval('#scVideoNote', (e) => e.textContent)), '说明文案提到浏览器限制');
} else {
  check(await page.$eval('#scVideoNote', (e) => e.hidden), '能录制时不显示「不支持录制」提示');
}
await page.screenshot({ path: path.join(outDir, 'card-share.png') });

// 点图看大图：下载被浏览器拦住时，长按大图保存
await page.click('#scImg');
await page.waitForSelector('#view', { visible: true, timeout: 3000 });
const viewer = await page.$eval('#viewImg', (e) => ({ src: e.src.slice(0, 22), w: e.naturalWidth }));
check(viewer.src.startsWith('data:image/jpeg') && viewer.w === 1080, '点图片能打开 1080 宽的大图');
await page.screenshot({ path: path.join(outDir, 'view.png') });
await page.$eval('#viewClose', (e) => e.click());
await page.waitForFunction(() => document.getElementById('view').hidden, { timeout: 3000 });

await page.click('#scSave');
let files = [];
for (let i = 0; i < 40; i++) {
  files = fs.readdirSync(dlDir).filter((f) => /\.(png|jpe?g)$/i.test(f));
  if (files.length) break;
  await sleep(250);
}
check(files.length === 1, '保存图片真的落盘（' + (files[0] || '没有文件') + '）');
if (files[0]) {
  const size = fs.statSync(path.join(dlDir, files[0])).size;
  check(size > 50000, '图片不是空图（' + Math.round(size / 1024) + 'KB）');

  // 二维码必须在页脚（y > 700），而且真的能扫回这张卡
  const raw = await sharp(path.join(dlDir, files[0])).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const code = jsQR(new Uint8ClampedArray(raw.data), raw.info.width, raw.info.height);
  const href = await page.evaluate(() => location.href);
  check(!!code, '分享图里的二维码能被解码');
  if (code) {
    check(code.data === href, '二维码指向当前卡片链接');
    check(code.location.topLeftCorner.y > 700, '二维码在卡片下方页脚，不压内页');
  }
}

// 录 6 秒视频
if (state.video) {
  await page.click('#scVideo');
  await page.waitForSelector('#rec', { visible: true, timeout: 5000 });
  await sleep(1500);
  const live = await page.evaluate(() => ({
    label: document.getElementById('recLabel').textContent,
    time: document.getElementById('recTime').textContent,
    fill: parseFloat(getComputedStyle(document.getElementById('recFill')).width) || 0,
    tip: document.getElementById('recTip').textContent,
    cancel: !!document.getElementById('recCancel').offsetParent,
    sheetHidden: document.getElementById('sc').hidden,
  }));
  check(live.label === '正在录制', '录制时显示「正在录制」状态');
  check(live.time !== '0:00', '录制计时在走（' + live.time + '）');
  check(live.fill > 20, '录制进度条在走（' + Math.round(live.fill) + 'px）');
  check(live.cancel, '录制时有取消按钮');
  check(live.sheetHidden, '录制时分享面板让出画面');
  await page.screenshot({ path: path.join(outDir, 'recording.png') });

  await page.waitForFunction(() => document.getElementById('rec').hidden, { timeout: 12000 });
  await page.waitForFunction(() => !document.getElementById('sc').hidden, { timeout: 5000 });
  const vids = fs.readdirSync(dlDir).filter((f) => /\.(webm|mp4)$/.test(f));
  check(vids.length === 1, '录 6 秒视频真的落盘（' + (vids[0] || '没有文件') + '）');
  if (vids[0]) {
    const vs = fs.statSync(path.join(dlDir, vids[0])).size;
    check(vs > 10000, '视频不是空文件（' + Math.round(vs / 1024) + 'KB）');
  }
  check(!(await page.$eval('#sc', (e) => e.hidden)), '录完视频分享面板回到前台');

  // 取消：不产生第二个视频，回到分享面板
  const beforeCancel = vids.length;
  await page.click('#scVideo');
  await page.waitForSelector('#rec', { visible: true, timeout: 5000 });
  // 直接触发，避开 SwiftShader 下已经录完、取消键被 data-done 收起
  await page.$eval('#recCancel', (e) => e.click());
  await page.waitForFunction(() => document.getElementById('rec').hidden, { timeout: 5000 });
  await page.waitForFunction(() => !document.getElementById('sc').hidden, { timeout: 5000 });
  const afterCancel = fs.readdirSync(dlDir).filter((f) => /\.(webm|mp4)$/.test(f)).length;
  check(afterCancel === beforeCancel, '取消录制不产生视频');
  check(/取消/.test(await page.$eval('#scHint', (e) => e.textContent)), '取消后回到分享面板并提示');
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

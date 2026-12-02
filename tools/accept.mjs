/* 首屏验收：正常、无 WebGL、旧引擎（不带 previewId）、引擎 404、慢网。
 *
 *   node accept.mjs [截图目录]
 *
 * 这几条覆盖的是「打开 maker.html 能不能进首页」这条链路：
 * 静态封面必须先在 3 秒内出现，3D 接上或降级都不能把人挡在加载页。
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'dist/site');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const outDir = path.resolve(process.argv[2] || path.join(ROOT, 'tools/out-accept'));
fs.mkdirSync(outDir, { recursive: true });

const MIME = {
  '.html': 'text/html;charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json',
};
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
  const file = p === '/' ? path.join(SITE, 'index.html') : path.join(SITE, p);
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(buf);
  });
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = 'http://127.0.0.1:' + server.address().port;
const engineFile = fs.readdirSync(SITE).find((f) => /^engine-.*\.js$/.test(f));

const problems = [];
function check(ok, message) {
  if (ok) console.log('  ✓ ' + message);
  else { console.log('  ✗ ' + message); problems.push(message); }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launch(args) {
  return puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--hide-scrollbars', ...args] });
}

async function open(browser, { intercept, slowNet } = {}) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  if (intercept) {
    await page.setRequestInterception(true);
    page.on('request', (req) => {
      if (!/\/engine(?:-[^/]+)?\.js/.test(req.url())) return req.continue();
      return intercept(req);
    });
  }
  if (slowNet) {
    const cdp = await page.target().createCDPSession();
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false, latency: 250, downloadThroughput: (500 * 1024) / 8, uploadThroughput: (300 * 1024) / 8,
    });
  }
  const t0 = Date.now();
  await page.goto(base + '/maker.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.documentElement.dataset.coverReady === '1', { timeout: 20000 });
  const coverMs = Date.now() - t0;
  return { page, errors, coverMs };
}

async function normal() {
  console.log('\n[1] 正常（WebGL 可用）');
  const browser = await launch(['--use-gl=swiftshader', '--enable-unsafe-swiftshader']);
  const { page, errors, coverMs } = await open(browser);
  check(coverMs < 3000, '静态封面 3 秒内出现（实测 ' + coverMs + 'ms）');
  await page.waitForFunction(() => ['live', 'static'].includes(document.documentElement.dataset.previewState), { timeout: 20000 });
  const state = await page.evaluate(() => document.documentElement.dataset.previewState);
  check(state === 'live', '3D 预览接上（当前 ' + state + '）');
  // 软件渲染下引擎首帧会阻塞主线程，CSS 过渡要等它让出主线程才真正开始
  await page.waitForFunction(
    () => getComputedStyle(document.getElementById('previewPoster')).visibility === 'hidden',
    { timeout: 8000 }
  ).catch(() => {});
  const ui = await page.evaluate(() => ({
    notice: document.getElementById('previewNotice').hidden,
    status: document.getElementById('previewStatus').textContent,
    posterHidden: getComputedStyle(document.getElementById('previewPoster')).visibility === 'hidden',
  }));
  check(ui.notice, '没有错误提示');
  check(ui.status === '实时同步', '状态文案是实时同步');
  check(ui.posterHidden, '静态封面已让位给 3D');

  await page.click('.theme[data-id="rose"]');
  await sleep(2500);
  const frame = page.frames().find((f) => f !== page.mainFrame());
  const shown = frame ? await frame.$eval('.gc-sr', (e) => e.textContent) : '';
  check(shown.includes('干枯玫瑰'), '切封面后 3D 卡片跟着换（' + shown.slice(0, 16) + '）');
  const posterSrc = await page.$eval('#previewPosterImg', (e) => e.getAttribute('src') || '');
  check(/art-preview\/rose\.webp/.test(posterSrc), '静态封面也换成玫瑰');

  await page.click('[data-tool="text"]');
  await sleep(900);
  const title = await page.$eval('#previewTitle', (e) => e.textContent);
  check(title === '内页预览', '切到文字面板后标题是内页预览');
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(120);
  await page.screenshot({ path: path.join(outDir, 'normal.png') });
  check(errors.length === 0, '没有 JS 报错' + (errors.length ? '：' + errors[0] : ''));
  await browser.close();
}

async function noWebgl() {
  console.log('\n[2] 无 WebGL');
  const browser = await launch(['--disable-webgl', '--disable-3d-apis', '--disable-gpu']);
  const { page, errors, coverMs } = await open(browser);
  check(coverMs < 3000, '静态封面 3 秒内出现（实测 ' + coverMs + 'ms）');
  await page.waitForFunction(() => ['live', 'static'].includes(document.documentElement.dataset.previewState), { timeout: 20000 });
  const state = await page.evaluate(() => document.documentElement.dataset.previewState);
  check(state === 'static', '降级为静态封面（当前 ' + state + '）');
  const notice = await page.evaluate(() => ({
    hidden: document.getElementById('previewNotice').hidden,
    text: document.getElementById('previewNoticeText').textContent,
  }));
  check(!notice.hidden && /静态封面/.test(notice.text), '显示降级提示：' + notice.text);

  await page.click('[data-tool="text"]');
  await sleep(1200);
  await page.$eval('#to', (e) => {
    e.value = '小满';
    e.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await sleep(300);
  const poster = await page.evaluate(() => ({
    src: document.getElementById('previewPosterImg').getAttribute('src') || '',
    inside: document.getElementById('previewPosterCard').classList.contains('is-inside'),
    letter: document.getElementById('previewPosterLetter').textContent,
  }));
  check(poster.inside && /-spread\.webp/.test(poster.src), '文字面板显示内页静态图');
  check(/致 小满/.test(poster.letter) && /圣诞快乐/.test(poster.letter), '静态内页叠上了称呼和正文');
  check(errors.length === 0, '没有 JS 报错' + (errors.length ? '：' + errors[0] : ''));
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(120);
  await page.screenshot({ path: path.join(outDir, 'no-webgl.png') });
  await browser.close();
}

async function oldEngine() {
  console.log('\n[3] 旧引擎（消息不带 previewId）');
  const browser = await launch(['--use-gl=swiftshader', '--enable-unsafe-swiftshader']);
  const { page, errors } = await open(browser, {
    intercept(req) {
      let body = fs.readFileSync(path.join(SITE, engineFile), 'utf8');
      body = body.replace(/previewId:window\.__MAKER_PREVIEW_ID\|\|""/g, 'previewId:""');
      req.respond({ status: 200, contentType: 'text/javascript', body });
    },
  });
  await page.waitForFunction(() => ['live', 'static'].includes(document.documentElement.dataset.previewState), { timeout: 20000 });
  const state = await page.evaluate(() => document.documentElement.dataset.previewState);
  check(state === 'live', '靠同源探针接上 3D（当前 ' + state + '）');
  check(errors.length === 0, '没有 JS 报错');
  await browser.close();
}

async function blockedEngine() {
  console.log('\n[4] 引擎 404');
  const browser = await launch(['--use-gl=swiftshader', '--enable-unsafe-swiftshader']);
  const { page, coverMs } = await open(browser, {
    intercept(req) { req.abort('failed'); },
  });
  check(coverMs < 3000, '静态封面 3 秒内出现（实测 ' + coverMs + 'ms）');
  await page.waitForFunction(() => ['live', 'static'].includes(document.documentElement.dataset.previewState), { timeout: 20000 });
  const state = await page.evaluate(() => document.documentElement.dataset.previewState);
  check(state === 'static', '12 秒后降级为静态封面（当前 ' + state + '）');
  check(!(await page.$eval('#previewNotice', (e) => e.hidden)), '显示降级提示');
  await browser.close();
}

async function slowNetwork() {
  console.log('\n[5] 慢网 + 4× CPU 降速');
  const browser = await launch(['--use-gl=swiftshader', '--enable-unsafe-swiftshader']);
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const cdp = await page.target().createCDPSession();
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false, latency: 200, downloadThroughput: (700 * 1024) / 8, uploadThroughput: (300 * 1024) / 8,
  });
  const t0 = Date.now();
  await page.goto(base + '/maker.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.documentElement.dataset.coverReady === '1', { timeout: 20000 });
  const coverMs = Date.now() - t0;
  check(coverMs < 6000, '慢网下静态封面 6 秒内出现（实测 ' + coverMs + 'ms）');
  await page.waitForFunction(() => ['live', 'static'].includes(document.documentElement.dataset.previewState), { timeout: 30000 });
  const state = await page.evaluate(() => document.documentElement.dataset.previewState);
  check(state === 'live' || state === 'static', '3D 接上或已降级，没有卡死（当前 ' + state + '）');
  await browser.close();
}

try {
  await normal();
  await noWebgl();
  await oldEngine();
  await blockedEngine();
  await slowNetwork();
} finally {
  server.close();
}

console.log('\n' + (problems.length ? '失败 ' + problems.length + ' 项：\n  ' + problems.join('\n  ') : '全部通过'));
process.exit(problems.length ? 1 : 0);

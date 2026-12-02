/* 首屏验收：加载页 → 封面预览，以及失败/慢网/离线单文件。
 *
 *   node accept.mjs [截图目录]
 *
 * 验收口径（2026-12-02 起）：
 * - 打开先看见首屏加载页，制作台整体藏着；
 * - 3D 封面第一帧就绪后才进入封面预览；
 * - 封面预览页里没有静态封面、没有加载提示、没有失败提示；
 * - WebGL / 引擎真不可用时，停在加载页给出「重新点亮」；
 * - 离线单文件同样走「加载页 → 3D 封面」。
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

const problems = [];
function check(ok, message) {
  if (ok) console.log('  ✓ ' + message);
  else { console.log('  ✗ ' + message); problems.push(message); }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launch(args) {
  return puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: ['--hide-scrollbars', ...args],
  });
}

async function open(browser, { url = base + '/maker.html', intercept, fastFail, slowNet } = {}) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.evaluateOnNewDocument((opts) => {
    if (opts.fastFail) {
      window.__MAKER_STAGE_TIMEOUT_MS = 3000;
      try { sessionStorage.setItem('maker_boot_retry', '1'); } catch (e) {}
    }
  }, { fastFail: !!fastFail });
  if (intercept) {
    await page.setRequestInterception(true);
    page.on('request', (req) => {
      if (!/\/engine(?:-[^/]+)?\.js/.test(req.url())) return req.continue();
      return intercept(req);
    });
  }
  if (slowNet) {
    const cdp = await page.target().createCDPSession();
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false, latency: 200, downloadThroughput: (700 * 1024) / 8, uploadThroughput: (300 * 1024) / 8,
    });
  }
  const t0 = Date.now();
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  return { page, errors, t0 };
}

async function normal() {
  console.log('\n[1] 正常：加载页 → 3D 封面');
  const browser = await launch(['--use-gl=swiftshader', '--enable-unsafe-swiftshader']);
  const { page, errors, t0 } = await open(browser);
  const early = await page.evaluate(() => ({
    booted: document.body.classList.contains('is-booting'),
    bootHidden: document.getElementById('boot').hidden,
    studioVisible: getComputedStyle(document.getElementById('studio')).visibility,
    poster: !!document.getElementById('previewPoster'),
    notice: !!document.getElementById('previewNotice'),
  }));
  check(early.booted && !early.bootHidden, '首屏先显示加载页');
  check(early.studioVisible === 'hidden', '加载时制作台整体藏着');
  check(!early.poster && !early.notice, '预览区没有静态封面/加载/失败占位');
  await page.screenshot({ path: path.join(outDir, 'boot.png') });

  await page.waitForFunction(() => document.documentElement.dataset.coverReady === '1', { timeout: 20000 });
  const coverMs = Date.now() - t0;
  // 软件渲染下首帧编译会阻塞主线程几秒，启动页的退场定时器只能等它让出来
  await page.waitForFunction(() => document.getElementById('boot').hidden === true, { timeout: 20000 });
  const ready = await page.evaluate(() => ({
    booted: document.body.classList.contains('is-booting'),
    state: document.documentElement.dataset.previewState,
    gcReady: document.getElementById('gc').hasAttribute('data-ready'),
    canvasOpacity: getComputedStyle(document.querySelector('.gc-canvas')).opacity,
    status: document.getElementById('previewStatus').textContent,
  }));
  check(coverMs < 15000, '加载页在合理时间内退场（实测 ' + coverMs + 'ms）');
  check(!ready.booted, '加载页退场');
  check(ready.state === 'ready' && ready.gcReady, '3D 舞台已就绪');
  check(ready.canvasOpacity === '1', '3D 画布已可见');
  check(ready.status === '实时同步', '状态文案是实时同步');
  await page.screenshot({ path: path.join(outDir, 'cover.png') });

  await page.click('.theme[data-id="rose"]');
  await sleep(2600);
  const shown = await page.$eval('.gc-sr', (e) => e.textContent);
  check(shown.includes('干枯玫瑰'), '切封面后 3D 卡片跟着换（' + shown.slice(0, 20) + '）');

  await page.click('[data-tool="text"]');
  await sleep(1200);
  const inside = await page.evaluate(() => ({
    title: document.getElementById('previewTitle').textContent,
    sr: document.querySelector('.gc-sr').textContent,
  }));
  check(inside.title === '内页预览', '切到文字面板后标题是内页预览');
  check(/open|Inside/i.test(inside.sr), '内页时 3D 卡片自动摊开');

  await page.$eval('#msg', (e) => {
    e.value = '这句话要印在内页上';
    e.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await sleep(1600);
  const updated = await page.$eval('.gc-sr', (e) => e.textContent);
  check(updated.includes('这句话要印在内页上'), '改正文后 3D 内页跟着更新');

  await page.click('#replayPreview');
  await sleep(800);
  check(errors.length === 0, '「重播卡片」没有报错');

  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(150);
  await page.screenshot({ path: path.join(outDir, 'normal.png') });
  check(errors.length === 0, '没有 JS 报错' + (errors.length ? '：' + errors[0] : ''));
  await browser.close();
}

async function noWebgl() {
  console.log('\n[2] 无 WebGL：留在加载页');
  const browser = await launch(['--disable-webgl', '--disable-3d-apis', '--disable-gpu']);
  const { page, errors } = await open(browser, { fastFail: true });
  await page.waitForFunction(() => document.documentElement.dataset.coverReady === 'failed', { timeout: 15000 });
  const fail = await page.evaluate(() => ({
    booted: document.body.classList.contains('is-booting'),
    bootClass: document.getElementById('boot').className,
    failHidden: document.getElementById('bootFail').hidden,
    retry: document.getElementById('bootRetry').textContent,
    studio: getComputedStyle(document.getElementById('studio')).visibility,
    poster: !!document.getElementById('previewPoster'),
  }));
  check(fail.booted && /is-failed/.test(fail.bootClass), '停在加载页的失败态');
  check(!fail.failHidden && /重新点亮/.test(fail.retry), '给出「重新点亮」入口');
  check(fail.studio === 'hidden', '没有把制作台放出来');
  check(!fail.poster, '没有退化成静态封面');
  await page.screenshot({ path: path.join(outDir, 'no-webgl.png') });
  check(errors.length === 0, '没有未捕获的 JS 报错' + (errors.length ? '：' + errors[0] : ''));
  await browser.close();
}

async function blockedEngine() {
  console.log('\n[3] 引擎 404：加载页超时后给重试');
  const browser = await launch(['--use-gl=swiftshader', '--enable-unsafe-swiftshader']);
  const { page, errors } = await open(browser, {
    fastFail: true,
    intercept(req) { req.abort('failed'); },
  });
  await page.waitForFunction(() => document.documentElement.dataset.coverReady === 'failed', { timeout: 12000 });
  const fail = await page.evaluate(() => ({
    bootClass: document.getElementById('boot').className,
    title: document.getElementById('bootFailTitle').textContent,
    studio: getComputedStyle(document.getElementById('studio')).visibility,
  }));
  check(/is-failed/.test(fail.bootClass), '引擎没载入时停在加载页');
  check(fail.title.length > 0, '失败文案：' + fail.title);
  check(fail.studio === 'hidden', '制作台仍然藏着');
  check(errors.length === 0, '没有未捕获的 JS 报错');
  await browser.close();
}

async function slowNetwork() {
  console.log('\n[4] 慢网 + 4× CPU：加载页等到 3D 就绪');
  const browser = await launch(['--use-gl=swiftshader', '--enable-unsafe-swiftshader']);
  const { page, errors, t0 } = await open(browser, { slowNet: true });
  await page.waitForFunction(() => document.documentElement.dataset.coverReady === '1', { timeout: 30000 });
  const coverMs = Date.now() - t0;
  const state = await page.evaluate(() => ({
    state: document.documentElement.dataset.previewState,
    booted: document.body.classList.contains('is-booting'),
  }));
  check(coverMs < 30000, '慢网下仍能进入封面（实测 ' + coverMs + 'ms）');
  check(state.state === 'ready' && !state.booted, '进入的是 3D 封面，不是静态兜底');
  check(errors.length === 0, '没有未捕获的 JS 报错');
  await browser.close();
}

async function offline() {
  console.log('\n[5] 离线单文件');
  const browser = await launch(['--allow-file-access-from-files', '--use-gl=swiftshader', '--enable-unsafe-swiftshader']);
  const url = 'file:///' + path.join(ROOT, 'dist/maker.html').replace(/\\/g, '/');
  const { page, errors, t0 } = await open(browser, { url });
  await page.waitForFunction(() => document.documentElement.dataset.coverReady === '1', { timeout: 30000 });
  const state = await page.evaluate(() => ({
    state: document.documentElement.dataset.previewState,
    booted: document.body.classList.contains('is-booting'),
    gcReady: document.getElementById('gc').hasAttribute('data-ready'),
  }));
  check(Date.now() - t0 < 30000, '离线单文件能进入封面');
  check(state.state === 'ready' && state.gcReady && !state.booted, '离线也是 3D 封面');
  check(errors.length === 0, '没有未捕获的 JS 报错');
  await browser.close();
}

try {
  await normal();
  await noWebgl();
  await blockedEngine();
  await slowNetwork();
  await offline();
} finally {
  server.close();
}

console.log('\n' + (problems.length ? '失败 ' + problems.length + ' 项：\n  ' + problems.join('\n  ') : '全部通过'));
process.exit(problems.length ? 1 : 0);

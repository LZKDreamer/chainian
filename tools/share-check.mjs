/* 分享图验收：点「保存分享图」后给出真实 <img>，手机长按 / 下载，桌面下载 / 复制。
 *
 *   node share-check.mjs [截图目录]
 *   SHARE_URL=https://chainian.zaymino.com node share-check.mjs   # 直接验线上
 *
 * 验收口径（2026-12-02 起）：
 * - 桌面端不再调 navigator.share，不出系统分享面板；
 * - 浮层里是 <img>（不是 canvas），手机可以长按保存；
 * - 「下载图片」真的落盘；
 * - 手机提示长按，桌面提示右键；
 * - Esc 能关，焦点回按钮。
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'dist/site');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const outDir = path.resolve(process.argv[2] || path.join(ROOT, 'tools/out-share'));
const dlDir = path.join(outDir, 'downloads');
fs.mkdirSync(outDir, { recursive: true });
fs.rmSync(dlDir, { recursive: true, force: true });
fs.mkdirSync(dlDir, { recursive: true });

const MIME = {
  '.html': 'text/html;charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json',
};
const liveUrl = (process.env.SHARE_URL || '').replace(/\/$/, '');
let server = null;
let base;
if (liveUrl) {
  base = liveUrl;
} else {
  server = http.createServer((req, res) => {
    const p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
    const file = p === '/' ? path.join(SITE, 'index.html') : path.join(SITE, p);
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); res.end('not found'); return; }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
      res.end(buf);
    });
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + server.address().port;
}

const problems = [];
function check(ok, message) {
  if (ok) console.log('  ✓ ' + message);
  else { console.log('  ✗ ' + message); problems.push(message); }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function openPage(browser, { mobile }) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  if (mobile) {
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1');
  } else {
    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  }
  await page.goto(base + '/maker.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.documentElement.dataset.coverReady === '1', { timeout: 60000 });
  await page.waitForFunction(() => document.getElementById('boot').hidden === true, { timeout: 60000 });
  return { page, errors };
}

async function prepare(page) {
  await page.click('[data-tool="text"]');
  await page.$eval('#to', (e) => {
    e.value = '小房';
    e.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.click('#stagePack');
  await sleep(700);
  await page.waitForFunction(() => !document.getElementById('dlposter').disabled, { timeout: 10000 });
}

async function openSheet(page) {
  await page.click('#dlposter');
  await page.waitForFunction(() => {
    const img = document.getElementById('shareImg');
    return !img.hidden && img.naturalWidth > 0;
  }, { timeout: 15000 });
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--hide-scrollbars', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});

// ---------------------------------------------------------------- 手机
{
  console.log('\n[1] 手机 390×844');
  const { page, errors } = await openPage(browser, { mobile: true });
  await prepare(page);
  check((await page.$eval('#dlposter', (e) => e.textContent.trim())) === '保存分享图', '按钮文案是「保存分享图」');

  await page.screenshot({ path: path.join(outDir, 'panel-mobile.png'), fullPage: true });

  const client = await page.target().createCDPSession();
  await client.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dlDir, eventsEnabled: true });
  await openSheet(page);
  await sleep(300);
  await page.screenshot({ path: path.join(outDir, 'share-mobile.png') });

  const state = await page.evaluate(() => ({
    hint: document.getElementById('shareHint').textContent,
    img: (() => {
      const el = document.getElementById('shareImg');
      return { tag: el.tagName, w: el.naturalWidth, h: el.naturalHeight, src: el.src.slice(0, 22) };
    })(),
    native: !document.getElementById('shareNative').hidden,
    copy: !document.getElementById('shareCopyImg').hidden,
  }));
  check(state.img.tag === 'IMG' && state.img.w === 1080 && state.img.h === 1440, '浮层里是 1080×1440 的真实图片（可长按）');
  check(state.img.src.startsWith('data:image/png'), '图片用 data URL，长按保存更稳');
  check(state.hint.includes('长按'), '手机提示长按保存（' + state.hint + '）');
  check(!state.copy, '手机不显示桌面用的「复制图片」');
  const overlayText = await page.$eval('#share', (e) => e.textContent);
  check(!/小红书|微信/.test(overlayText), '浮层里没有平台引导文案');

  await page.click('#shareSave');
  await sleep(350);
  const toast = await page.evaluate(() => {
    const t = document.getElementById('toast');
    const r = t.getBoundingClientRect();
    const shareZ = +getComputedStyle(document.getElementById('share')).zIndex;
    return {
      on: t.classList.contains('is-on'),
      text: t.textContent,
      z: +getComputedStyle(t).zIndex,
      shareZ,
      opacity: +getComputedStyle(t).opacity,
      top: Math.round(r.top),
    };
  });
  check(toast.on && toast.opacity === 1 && toast.z > toast.shareZ,
    '保存提示 toast 在浮层之上可见（' + toast.text + '，z=' + toast.z + '>' + toast.shareZ + '）');
  await page.screenshot({ path: path.join(outDir, 'share-mobile-toast.png') });

  let files = [];
  for (let i = 0; i < 40; i++) {
    files = fs.readdirSync(dlDir).filter((f) => f.endsWith('.png'));
    if (files.length) break;
    await sleep(250);
  }
  check(files.length === 1, '点「下载图片」真的落盘（' + (files[0] || '没有文件') + '）');
  if (files[0]) {
    const size = fs.statSync(path.join(dlDir, files[0])).size;
    check(size > 20000, '下载文件不是空图（' + Math.round(size / 1024) + 'KB）');
    check(/^贺卡分享图-小房-\d{8}-\d{4}\.png$/.test(files[0]), '文件名带称呼与时间');
  }

  await page.keyboard.press('Escape');
  await sleep(200);
  check(await page.$eval('#share', (e) => e.hidden), 'Esc 关闭浮层');
  check(errors.length === 0, '手机没有 JS 报错' + (errors.length ? '：' + errors[0] : ''));
  await page.close();
}

// ---------------------------------------------------------------- 桌面
{
  console.log('\n[2] 桌面 1440×900');
  const { page, errors } = await openPage(browser, { mobile: false });
  await prepare(page);
  await openSheet(page);
  await sleep(300);
  await page.screenshot({ path: path.join(outDir, 'share-desktop.png') });

  const state = await page.evaluate(() => ({
    hint: document.getElementById('shareHint').textContent,
    native: !document.getElementById('shareNative').hidden,
    copy: !document.getElementById('shareCopyImg').hidden,
    shareFn: typeof navigator.share,
  }));
  check(state.hint.includes('右键'), '桌面提示右键另存（' + state.hint + '）');
  check(!state.native, '桌面不显示系统分享（navigator.share=' + state.shareFn + '）');
  check(state.copy, '桌面显示「复制图片」');

  await page.keyboard.press('Escape');
  await sleep(200);
  check(await page.$eval('#share', (e) => e.hidden), 'Esc 关闭浮层');
  check(errors.length === 0, '桌面没有 JS 报错' + (errors.length ? '：' + errors[0] : ''));
  await page.close();
}

await browser.close();
if (server) server.close();

console.log('\n' + (problems.length ? '失败 ' + problems.length + ' 项' : '全部通过'));
process.exit(problems.length ? 1 : 0);


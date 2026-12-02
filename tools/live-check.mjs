/* 线上部署烟测：打开真实域名，确认「加载页 → 3D 封面」和无 WebGL 的失败态。
 *
 *   node live-check.mjs
 *
 * 用本地 Chrome 访问 https://chainian.zaymino.com/maker.html，不改任何线上数据。
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = 'https://chainian.zaymino.com/maker.html';

async function run(label, args) {
  console.log('\n[' + label + ']');
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--hide-scrollbars', ...args] });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => errors.push('reqfail ' + r.url()));
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const t0 = Date.now();
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  const early = await page.evaluate(() => ({
    booted: document.body.classList.contains('is-booting'),
    stage: !!document.getElementById('previewStage'),
    poster: !!document.getElementById('previewPoster'),
  }));
  console.log('early', JSON.stringify(early));
  await new Promise((r) => setTimeout(r, 250));
  await page.screenshot({ path: path.join(ROOT, 'tools/out-accept/live-boot-' + label + '.png') });
  await page.waitForFunction(() => ['1', 'failed'].includes(document.documentElement.dataset.coverReady), { timeout: 30000 });
  const state = await page.evaluate(() => ({
    coverReady: document.documentElement.dataset.coverReady,
    previewState: document.documentElement.dataset.previewState,
    boot: document.getElementById('boot').className,
    bootHidden: document.getElementById('boot').hidden,
    gcReady: document.getElementById('gc').hasAttribute('data-ready'),
  }));
  console.log('state @' + (Date.now() - t0) + 'ms', JSON.stringify(state));
  const perf = await page.evaluate(() => performance.getEntriesByType('resource')
    .map((r) => [r.name.split('/').pop().slice(0, 30), Math.round(r.duration), Math.round(r.transferSize || 0)])
    .sort((a, b) => b[1] - a[1]).slice(0, 12));
  console.log('slowest', JSON.stringify(perf));
  await page.waitForFunction(() => document.getElementById('boot').hidden === true, { timeout: 20000 }).catch(() => {});
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ROOT, 'tools/out-accept/live-' + label + '.png') });
  console.log('errors', errors.length ? errors.slice(0, 5) : 'none');
  await browser.close();
}

await run('normal', ['--use-gl=swiftshader', '--enable-unsafe-swiftshader']);
await run('nogl', ['--disable-webgl', '--disable-3d-apis', '--disable-gpu']);

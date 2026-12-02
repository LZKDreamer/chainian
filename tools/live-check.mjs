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
  await page.evaluateOnNewDocument(() => { try { sessionStorage.setItem('maker_boot_retry', '1'); } catch (e) {} });
  const early = await page.evaluate(() => ({
    booted: document.body.classList.contains('is-booting'),
    stage: !!document.getElementById('previewStage'),
    poster: !!document.getElementById('previewPoster'),
  }));
  console.log('early', JSON.stringify(early));
  await page.waitForFunction(() => ['1', 'failed'].includes(document.documentElement.dataset.coverReady), { timeout: 30000 });
  const state = await page.evaluate(() => ({
    coverReady: document.documentElement.dataset.coverReady,
    previewState: document.documentElement.dataset.previewState,
    boot: document.getElementById('boot').className,
    bootHidden: document.getElementById('boot').hidden,
    gcReady: document.getElementById('gc').hasAttribute('data-ready'),
  }));
  console.log('state @' + (Date.now() - t0) + 'ms', JSON.stringify(state));
  await page.waitForFunction(() => document.getElementById('boot').hidden === true, { timeout: 20000 }).catch(() => {});
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ROOT, 'tools/out-accept/live-' + label + '.png') });
  console.log('errors', errors.length ? errors.slice(0, 5) : 'none');
  await browser.close();
}

await run('normal', ['--use-gl=swiftshader', '--enable-unsafe-swiftshader']);
await run('nogl', ['--disable-webgl', '--disable-3d-apis', '--disable-gpu']);

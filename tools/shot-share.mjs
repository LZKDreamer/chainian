/* 分享页目视检查：桌面 + 390px 手机上的「分享」面板整页截图。
 *
 *   node shot-share.mjs [输出目录]
 *
 * 只出图不断言。桌面出右栏面板，手机出整页（含底部预览）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const outDir = path.resolve(process.argv[2] || path.join(ROOT, 'tools/out'));
fs.mkdirSync(outDir, { recursive: true });
const URL_MAKER = 'file:///' + path.join(ROOT, 'dist/maker.html').replace(/\\/g, '/');

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--allow-file-access-from-files', '--hide-scrollbars']
});

async function fill(page, theme) {
  await page.click('[data-tool="cover"]');
  if (theme) await page.click(`.theme[data-id="${theme}"]`).catch(() => {});
  await page.click('[data-tool="text"]');
  await page.waitForSelector('#to', { visible: true });
  await page.click('#to', { clickCount: 3 });
  await page.type('#to', '小满', { delay: 15 });
  await page.$eval('#msg', (e, v) => {
    e.value = v;
    e.dispatchEvent(new Event('input', { bubbles: true }));
  }, '愿你今年所有的期待\n都慢慢开花。');
  await new Promise((r) => setTimeout(r, 2000));
}

const problems = [];
for (const [name, viewport] of [
  ['share-1440', { width: 1440, height: 900, deviceScaleFactor: 2 }],
  ['share-390', { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true }]
]) {
  const page = await browser.newPage();
  page.on('pageerror', (e) => problems.push(name + '：' + e.message));
  await page.setViewport(viewport);
  await page.goto(URL_MAKER, { waitUntil: 'load' });
  await page.waitForFunction(() => document.documentElement.dataset.coverReady === '1', { timeout: 60000 });
  await page.waitForFunction(() => ['live', 'static'].includes(document.documentElement.dataset.previewState), { timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1200));
  await fill(page, 'christmas');
  await page.click('#stagePack');
  // 软件渲染只有 5fps 左右，分享态这条预览要「换 size + 亮卡 + 重排」，1.2s 常常还没出第一帧
  await new Promise((r) => setTimeout(r, 4000));
  await page.screenshot({ path: path.join(outDir, name + '.png'), fullPage: true });
  console.log('写到', path.join(outDir, name + '.png'));
  await page.close();
}

console.log(problems.length ? '有报错：' + problems.join(' | ') : '没有报错');
await browser.close();

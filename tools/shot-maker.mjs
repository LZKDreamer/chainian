/* 生成器目视检查：截桌面版预览（切到「文字」后卡片会自动打开）和 390px 手机版整页。
 *
 *   node shot-maker.mjs [输出目录]
 *
 * 只用来给人看，不做断言——内页插画、文字落位、手机端有没有重叠，都得眼睛过一遍。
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
  await new Promise((r) => setTimeout(r, 2200));
}

const problems = [];
{
  const page = await browser.newPage();
  page.on('pageerror', (e) => problems.push('桌面：' + e.message));
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto(URL_MAKER, { waitUntil: 'load' });
  // 首屏先出静态封面，3D 预览在后台接上（§6.22）；两者任一稳定即可动手
  await page.waitForFunction(() => document.documentElement.dataset.coverReady === '1', { timeout: 60000 });
  await page.waitForFunction(() => ['live', 'static'].includes(document.documentElement.dataset.previewState), { timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1200));
  await fill(page, 'christmas');
  // 预览默认停在封口状态，点火漆把它拆开，才能看到内页
  const frame = page.frames().find((f) => f !== page.mainFrame());
  if (frame) {
    await frame.click('#seal').catch(() => {});
    await new Promise((r) => setTimeout(r, 20000));
  }
  const scene = await page.$('#previewScene');
  await scene.screenshot({ path: path.join(outDir, 'maker-preview.png') });
  console.log('写到', path.join(outDir, 'maker-preview.png'));
  await page.close();
}

{
  const page = await browser.newPage();
  page.on('pageerror', (e) => problems.push('手机：' + e.message));
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true });
  await page.goto(URL_MAKER, { waitUntil: 'load' });
  // 首屏先出静态封面，3D 预览在后台接上（§6.22）；两者任一稳定即可动手
  await page.waitForFunction(() => document.documentElement.dataset.coverReady === '1', { timeout: 60000 });
  await page.waitForFunction(() => ['live', 'static'].includes(document.documentElement.dataset.previewState), { timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1200));
  await fill(page, 'moon');
  await page.screenshot({ path: path.join(outDir, 'maker-390.png'), fullPage: true });
  console.log('写到', path.join(outDir, 'maker-390.png'));
  await page.close();
}

console.log(problems.length ? '有报错：' + problems.join(' | ') : '没有报错');
await browser.close();

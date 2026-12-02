/* 玩法：给生成器填一组内容，把二维码反向解码，确认「扫出来就是那条链接」。
 * 这是这个产品最不能出错的地方——二维码画得再好看，扫出来不对就全废。
 *
 *   node qr-check.mjs [文案字数]
 *
 * 会用三种配色各解一次：界面上的透明底、导出的 1024 PNG、打印用的纯黑。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const jsQRsrc = fs.readFileSync(path.join(ROOT, 'tools/node_modules/jsqr/dist/jsQR.js'), 'utf8');

const LEN = Number(process.argv[2] || 60);
const filler = '愿你今年所有的期待都慢慢开花也愿你被这个世界温柔以待往后的每一年我都想陪你一起过看春天的花夏天的海秋天的月亮冬天的雪生日快乐我最重要的人';
const message = filler.repeat(3).slice(0, LEN);

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--allow-file-access-from-files'],
});
const page = await browser.newPage();
const problems = [];
page.on('pageerror', (e) => problems.push(e.message));

await page.goto('file:///' + path.join(ROOT, 'dist/maker.html').replace(/\\/g, '/'), { waitUntil: 'load' });
await page.evaluate(jsQRsrc);
// 首屏加载页挡住制作台时点不到工具，等 3D 封面就绪再操作
await page.waitForFunction(
  () => document.documentElement.dataset.coverReady === '1' &&
    document.documentElement.dataset.previewState === 'ready',
  { timeout: 60000 }
);

// 生成器默认停在「封面」工具，「收件人」输入框在「文字」面板里，先切过去再填
await page.click('[data-tool="text"]');
await page.waitForSelector('#to', { visible: true });
await page.click('#to');
await page.type('#to', '小满', { delay: 10 });
await page.$eval('#msg', (e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, message);
await new Promise((r) => setTimeout(r, 1500));

const result = await page.evaluate(() => {
  const link = window.__MAKER_TEST.url();
  const out = { link, len: link.length, density: document.querySelector('#density').textContent, cases: {} };
  const cases = [
    ['ui', '#241b14', '#fbf7ef'],
    ['export', '#241b14', '#fdfaf3'],
    ['ink', '#000000', '#ffffff'],
  ];
  for (const [tag, ink, bg] of cases) {
    const S = 1000;
    const cv = document.createElement('canvas');
    cv.width = cv.height = S;
    const g = cv.getContext('2d');
    g.fillStyle = bg;
    g.fillRect(0, 0, S, S);
    CardQR.paint(g, link, 0, 0, S, { ink, bg, quiet: 3 });
    const px = g.getImageData(0, 0, S, S);
    const got = jsQR(px.data, S, S);
    out.cases[tag] = got ? (got.data === link ? 'MATCH' : 'MISMATCH') : 'NOT FOUND';
  }
  return out;
});

console.log('链接长度', result.len, '|', result.density);
console.log('开头', result.link.slice(0, 60) + '…');
console.log('解码', JSON.stringify(result.cases));
if (problems.length) console.log('报错', problems.join(' | '));

const ok = Object.values(result.cases).every((v) => v === 'MATCH');
await browser.close();
process.exit(ok ? 0 : 1);

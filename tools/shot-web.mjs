/* 线上那份制作台的目视检查：起一个本地静态服务，按手机尺寸打开 /maker.html，
 * 等预览就绪、切两个封面、进分享态，各截一张。
 *
 *   node shot-web.mjs [输出目录]
 *
 * 为什么单列一条：线上版和离线单文件不是同一份产物（§6.18）。线上版不内嵌播放器，预览是
 * 一个 src 指向 /index.html 的 iframe——这条路走不通时（路径不对、embed 参数没接住、
 * 播放器报 404）截图会是一片空白，而离线单文件那条仍然正常。
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'dist/site');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const outDir = path.resolve(process.argv[2] || path.join(ROOT, 'tools/out'));
fs.mkdirSync(outDir, { recursive: true });

const MIME = {
  '.html': 'text/html;charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json',
};

const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
  const file = p === '/' ? path.join(SITE, 'index.html') : path.join(SITE, p);
  fs.readFile(file, (err, buf) => {
    if (err) {
      res.writeHead(404);
      res.end('not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(buf);
  });
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = 'http://127.0.0.1:' + server.address().port;

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--hide-scrollbars'] });
const problems = [];

const page = await browser.newPage();
page.on('pageerror', (e) => problems.push('主文档：' + e.message));
page.on('requestfailed', (r) => problems.push('请求失败：' + r.url().replace(base, '')));
page.on('response', (r) => {
  if (r.status() >= 400) problems.push('HTTP ' + r.status() + '：' + r.url().replace(base, ''));
});
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.goto(base + '/maker.html', { waitUntil: 'domcontentloaded' });
// 静态封面先出来，3D 接上（live）或降级（static）都算首屏结束
await page.waitForFunction(() => document.documentElement.dataset.coverReady === '1', { timeout: 60000 });
await page.waitForFunction(() => ['live', 'static'].includes(document.documentElement.dataset.previewState), { timeout: 60000 });
// 交接有 0.52s 的等待 + 0.34s 淡入，等它稳定再截
await new Promise((r) => setTimeout(r, 1000));
await page.screenshot({ path: path.join(outDir, 'web-maker-390.png'), fullPage: true });
console.log('写到', path.join(outDir, 'web-maker-390.png'));

// 切一个封面，确认预览跟着换（src 装载下这条链路和离线版不同）
await page.click('[data-tool="cover"]');
await page.click('.theme[data-id="rose"]');
await new Promise((r) => setTimeout(r, 2500));
const frame = page.frames().find((f) => f !== page.mainFrame());
const shown = await frame.$eval('.gc-sr', (e) => e.textContent);
console.log('切到玫瑰后预览读到：', shown.slice(0, 24));
if (!shown.includes('玫瑰')) problems.push('切封面后预览没跟着换：' + shown.slice(0, 24));

// 切到另一个再切回来：舞台会直接换回上一张卡（§6.18 的 spare），必须换回**正确**的那张图，
// 不能把备位的卡当成当前外观的卡。这是那条缓存最容易写错的地方。
await page.click('.theme[data-id="gold"]');
await new Promise((r) => setTimeout(r, 2000));
await page.click('.theme[data-id="rose"]');
await new Promise((r) => setTimeout(r, 2000));
const back = await frame.$eval('.gc-sr', (e) => e.textContent);
console.log('切回玫瑰后预览读到：', back.slice(0, 24));
if (!back.includes('玫瑰')) problems.push('切回上一个封面时换错了卡：' + back.slice(0, 24));

await page.$eval('#previewScene', () => {});
const scene = await page.$('#previewScene');
await scene.screenshot({ path: path.join(outDir, 'web-maker-preview.png') });
console.log('写到', path.join(outDir, 'web-maker-preview.png'));

// 分享态：预览条换成 compact（不演火漆、直接亮卡）
await page.click('#nextStep');
await new Promise((r) => setTimeout(r, 2500));
await page.screenshot({ path: path.join(outDir, 'web-maker-share-390.png'), fullPage: true });
console.log('写到', path.join(outDir, 'web-maker-share-390.png'));

console.log(problems.length ? '有报错：\n  ' + problems.join('\n  ') : '没有报错');
await browser.close();
server.close();

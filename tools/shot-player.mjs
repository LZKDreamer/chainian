/* 玩法：把 dist/site 起成本地静态服务，走一遍「火漆 → 卡片 → 翻开 → 翻面」并逐帧截图。
 *
 *   node shot-player.mjs <payload|文件> [输出目录] [--seal]
 *
 * payload 是链接 # 后面那串；也可以给一个只含 payload 的 txt。
 * 默认跳过火漆（走 !q），加 --seal 就从火漆开场开始。
 *
 * 注意：软件渲染（SwiftShader）大约 5fps，入场动画会跑不完，截图里卡片会被顶到上方。
 * 这不是布局 bug。要确定性画面请用 shot-card.mjs。
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'dist/site');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const MIME = {
  '.html': 'text/html;charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json',
};

const args = process.argv.slice(2);
const withSeal = args.includes('--seal');
const positional = args.filter((a) => !a.startsWith('--'));
const input = positional[0];
const outDir = positional[1] || path.join(ROOT, 'tools/out');

if (!input) {
  console.error('用法：node shot-player.mjs <payload|文件> [输出目录] [--seal]');
  process.exit(2);
}

const payload = fs.existsSync(input)
  ? fs.readFileSync(input, 'utf8').trim()
  : input.trim();

fs.mkdirSync(outDir, { recursive: true });

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const file = path.join(SITE, p);
  if (!file.startsWith(SITE) || !fs.existsSync(file)) {
    res.writeHead(404); res.end('not found'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'],
  defaultViewport: null,
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
const problems = [];
page.on('pageerror', (e) => problems.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
page.on('response', (r) => { if (r.status() >= 400) problems.push('HTTP ' + r.status() + ' ' + r.url()); });

const shot = (name) => page.screenshot({ path: path.join(outDir, `${name}.png`) });

await page.goto(`http://127.0.0.1:${port}/#${payload}${withSeal ? '' : '!q'}`, { waitUntil: 'load' });
await new Promise((r) => setTimeout(r, withSeal ? 1500 : 4000));

if (withSeal) {
  await shot('1-seal');
  await page.click('#seal');
  await new Promise((r) => setTimeout(r, 400));
  await shot('2-cracking');
  await new Promise((r) => setTimeout(r, 3000));
}
await shot('3-front');

await page.mouse.click(195, 430);
await new Promise((r) => setTimeout(r, 4000));
await shot('4-open');

console.log(problems.length ? problems.join('\n') : '没有报错');
console.log('截图写到', outDir);

await browser.close();
server.close();

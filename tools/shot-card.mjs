/* 玩法：调一张卡片的烫金/工艺，用引擎的 ?record 模式逐帧驱动，拿到确定性画面。
 *
 *   node shot-card.mjs <themeId> <输出目录> [override.json]
 *
 * 为什么不用普通截图：软件渲染只有约 5fps，而引擎按真实时间推进动画（dt 还被截到 1/20），
 * 入场动画永远跑不完，画面会停在「卡片巨大且偏上」的中间态。
 * ?record 会把渲染暴露成 window.__cards.frame(1/15)，手动推帧就稳定了。
 *
 * override 里可以写 finish / foil / paper / effects / message 等，覆盖 themes.json 的默认值。
 * 例：{"finish":"paint","foil":{"colour":"gold","on":"colour","pick":[214,170,92],"amount":0.32}}
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const [themeId, outDirArg, overridePath] = process.argv.slice(2);
if (!themeId) {
  console.error('用法：node shot-card.mjs <themeId> <输出目录> [override.json]');
  process.exit(2);
}
const outDir = path.resolve(outDirArg || path.join(ROOT, 'tools/out'));
fs.mkdirSync(outDir, { recursive: true });

const themes = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/shared/themes.json'), 'utf8'));
const theme = themes.find((t) => t.id === themeId);
if (!theme) {
  console.error('没有这个主题：' + themeId + '，可选 ' + themes.map((t) => t.id).join(' / '));
  process.exit(2);
}

const override = overridePath && fs.existsSync(overridePath)
  ? JSON.parse(fs.readFileSync(overridePath, 'utf8'))
  : {};

const engine = fs.readFileSync(path.join(ROOT, 'build/engine.bundle.js'), 'utf8');
const tpl = fs.readFileSync(path.join(ROOT, 'src/player/index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'src/player/player.css'), 'utf8');

// 内页跨页图：和 build.mjs 用同一套落点，缺图时留空，引擎自动退回简笔装饰
const insideFile = path.join(ROOT, 'assets/inside-art', `${theme.id}-spread.webp`);
const insideArt = fs.existsSync(insideFile)
  ? 'file:///' + insideFile.replace(/\\/g, '/')
  : '';

const card = Object.assign({
  image: 'file:///' + path.join(ROOT, 'assets/art', theme.art).replace(/\\/g, '/'),
  alt: theme.name,
  name: theme.name,
  shape: 'portrait',
  finish: theme.finish,
  foil: theme.foil,
  paper: theme.paper,
  message: '愿你今年所有的期待\n都慢慢开花。',
  messageAt: 0.46,
  back: [],
  signature: ['', '阿哲'],
  recipient: '小满',
  sender: '阿哲',
  motifTheme: theme.id,
  insideArt,
  effects: { sparkle: true },
}, override);

const data = { title: 'preview', lang: 'zh-CN', page: { heading: '致 小满' }, cards: [card] };

const html = tpl
  .replace('/*@@STYLE@@*/', () => css)
  .replace('/*@@SHARED@@*/', () => 'window.CARD_THEMES=[];window.CARD_ART={};')
  .replace('/*@@PLAYER@@*/', () => '')
  .replace('<script>/*@@ENGINE@@*/</script>', () => `<script>${engine}</script>`)
  .replace('<script id="card-data" type="application/json"></script>',
    `<script id="card-data" type="application/json">${JSON.stringify(data)}</script>`);

const file = path.join(outDir, `_card-${themeId}.html`);
fs.writeFileSync(file, html);

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files', '--hide-scrollbars'],
  defaultViewport: null,
});

const page = await browser.newPage();
await page.setViewport({ width: 900, height: 1000, deviceScaleFactor: 1 });
const problems = [];
page.on('pageerror', (e) => problems.push(e.message));

await page.goto('file:///' + file.replace(/\\/g, '/') + '?record', { waitUntil: 'load' });
await page.waitForFunction(() => window.__cards?.ready, { timeout: 120000 });

const step = (s) => page.evaluate((n) => {
  for (let i = 0; i < Math.round(n * 15); i++) window.__cards.frame(1 / 15);
}, s);

const grab = async (label) => {
  const d = await page.evaluate(() => document.querySelector('canvas').toDataURL('image/png'));
  const out = path.join(outDir, `${themeId}-${label}.png`);
  fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64'));
  console.log('写到', out);
};

await step(2.4);
await grab('front');

await page.evaluate(() => window.__cards.setPointer(-0.05, 0.25));
await step(1.2);
await grab('lit');
await page.evaluate(() => window.__cards.setPointer(null));

await page.evaluate(() => window.__cards.setOpen(true));
await step(2.6);
await grab('inside');

await page.evaluate(() => { window.__cards.setOpen(false); window.__cards.turnTo('back'); });
await step(2.6);
await grab('back');

console.log(problems.length ? '有报错：' + problems.join(' | ') : '没有报错');
await browser.close();

/* 构建：把源码拼成两份产物
 *   dist/site/   部署到静态托管的播放器
 *   dist/maker.html  买家本地双击打开的生成器（单文件、离线可用）
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const readBuf = (p) => fs.readFileSync(path.join(ROOT, p));
const exists = (p) => fs.existsSync(path.join(ROOT, p));
const b64 = (p) => readBuf(p).toString('base64');

const themes = JSON.parse(read('src/shared/themes.json'));
const fonts = JSON.parse(read('build/font-ranges.json'));
if (!exists('build/engine.bundle.js')) {
  console.error(
    '缺少 build/engine.bundle.js（渲染引擎打包产物）。先跑：\n' +
    '  cd vendor/renderer && npm install && OUT=../../build/engine.bundle.js node build.mjs && cd ../..'
  );
  process.exit(1);
}
const engine = read('build/engine.bundle.js');
const playerTpl = read('src/player/index.html');
const playerCss = read('src/player/player.css');
const playerJs = read('src/player/player.js');
const codec = read('src/shared/codec.js');
const qrcode = read('src/shared/qrcode.js');
const qrPaint = read('src/shared/qr-paint.js');
const makerTpl = read('src/maker/maker.html');
const makerCss = read('src/maker/maker.css');
const previewJs = read('src/maker/preview.js');
const makerJs = read('src/maker/maker.js');
const makerIconNames = ['layout-grid', 'file-text', 'sparkles', 'typography', 'music'];
const makerIcons = Object.fromEntries(makerIconNames.map((name) => [
  name,
  read(`src/maker/icons/${name}.svg`)
    .replace(/^\s*<!--[\s\S]*?-->\s*/, '')
    .replace(/>\s+</g, '><')
    .trim()
]));

/* 底座地址（生成器里二维码指向的域名）
 *
 * 优先级：环境变量 CARD_BASE > build/base.txt（上次用过的）> 占位地址。
 * 为什么落盘：裸跑 `node build/build.mjs` 曾经把域名冲回 html2.link 占位地址，
 * 产物看起来完全正常、构建也不报错，只有扫码的人会发现打不开。
 * 现在只要带过一次 CARD_BASE 就会被记住，之后裸跑也安全。
 */
const BASE_FILE = path.join(ROOT, 'build/base.txt');
function resolveBase() {
  const fromEnv = (process.env.CARD_BASE || '').trim();
  if (fromEnv) {
    const saved = fs.existsSync(BASE_FILE) ? fs.readFileSync(BASE_FILE, 'utf8').trim() : '';
    if (saved !== fromEnv) fs.writeFileSync(BASE_FILE, fromEnv + '\n');
    return fromEnv;
  }
  if (fs.existsSync(BASE_FILE)) {
    const saved = fs.readFileSync(BASE_FILE, 'utf8').trim();
    if (saved) return saved;
  }
  return 'https://s-vqp6xgb5.html2.link/';
}
const BASE = resolveBase();

/* ---------------------------------------------------------------- 字体 */
// 17 条 @font-face，每条一片、各带 unicode-range：浏览器按正文实际用到的字挑着下载。
// 详见 build/fonts.py 的说明（按字频等分 16 片 + 生僻字 1 片）。
function fontFaces(urlOf) {
  const face = (file, range) =>
    "@font-face{font-family:'GCHand';font-style:normal;font-weight:400;font-display:block;" +
    `src:url(${urlOf(file)}) format('woff2');unicode-range:${range}}`;
  const all = fonts.shards.map((s) => face(s.file, s.range));
  all.push(face(fonts.l2.file, fonts.l2.range));
  return all.join('');
}

/* ---------------------------------------------------------------- 播放器 */
function playerHtml({ mode }) {
  const isSite = mode === 'site';

  const css = isSite
    ? fontFaces((f) => `'assets/fonts/${f}'`) + playerCss
    : fontFaces((f) => `data:font/woff2;base64,${b64(`assets/fonts/${f}`)}`) + playerCss;

  const art = {};
  const insideArt = {};
  for (const t of themes) {
    art[t.id] = isSite
      ? `assets/art/${t.art}`
      : `data:image/webp;base64,${b64(`assets/art-preview/${t.art}`)}`;
    const inside = `assets/inside-art/${t.id}-spread.webp`;
    if (exists(inside)) insideArt[t.id] = isSite ? `assets/inside-art/${t.id}-spread.webp` : `data:image/webp;base64,${b64(inside)}`;
  }

  const shared =
    `window.CARD_THEMES=${JSON.stringify(themes)};\n` +
    `window.CARD_ART=${JSON.stringify(art)};\n` +
    `window.CARD_INSIDE_ART=${JSON.stringify(insideArt)};\n` +
    codec;

  let html = playerTpl
    .replace('/*@@STYLE@@*/', () => css)
    .replace('/*@@SHARED@@*/', () => shared)
    .replace('/*@@PLAYER@@*/', () => playerJs);

  if (isSite) {
    html = html.replace(
      '<script>/*@@ENGINE@@*/</script>',
      '<script src="engine.js" defer></script>'
    );
  } else {
    html = html.replace('/*@@ENGINE@@*/', () => engine);
  }
  return html;
}

/* ---------------------------------------------------------------- 输出 */
function writeSite() {
  const dir = 'dist/site';
  fs.rmSync(path.join(ROOT, dir), { recursive: true, force: true });
  fs.mkdirSync(path.join(ROOT, dir, 'assets/art'), { recursive: true });
  fs.mkdirSync(path.join(ROOT, dir, 'assets/art-thumb'), { recursive: true });
  fs.mkdirSync(path.join(ROOT, dir, 'assets/inside-art'), { recursive: true });
  fs.mkdirSync(path.join(ROOT, dir, 'assets/fonts'), { recursive: true });

  fs.writeFileSync(path.join(ROOT, dir, 'index.html'), playerHtml({ mode: 'site' }));
  fs.writeFileSync(path.join(ROOT, dir, 'engine.js'), engine);
  for (const t of themes) {
    fs.copyFileSync(path.join(ROOT, 'assets/art', t.art), path.join(ROOT, dir, 'assets/art', t.art));
    // 制作台的主题缩略图（线上版用外链，不再 base64 内嵌）
    fs.copyFileSync(
      path.join(ROOT, 'assets/art-thumb', t.art),
      path.join(ROOT, dir, 'assets/art-thumb', t.art)
    );
    const inside = `assets/inside-art/${t.id}-spread.webp`;
    if (exists(inside)) fs.copyFileSync(path.join(ROOT, inside), path.join(ROOT, dir, inside));
  }
  // 中文字体全量拷过去：分片后是 17 个文件，别在这里写死文件名。
  // 只拷 hand-*（caveat-latin 没被 @font-face 引用，别跟着进产物白占 74KB）。
  for (const f of fs.readdirSync(path.join(ROOT, 'assets/fonts'))) {
    if (!/^hand-[\w-]+\.woff2$/.test(f)) continue;
    fs.copyFileSync(path.join(ROOT, 'assets/fonts', f), path.join(ROOT, dir, 'assets/fonts', f));
  }

  fs.writeFileSync(
    path.join(ROOT, dir, '_headers'),
    [
      '/engine.js',
      '  Cache-Control: public, max-age=31536000, immutable',
      '/assets/*',
      '  Cache-Control: public, max-age=31536000, immutable',
      '/*',
      '  Cache-Control: public, max-age=0, must-revalidate',
      ''
    ].join('\n')
  );

  // 缓存策略只写一份，按平台语法各出一份配置。
  // 文件名都不带哈希，所以不能照抄「一年 immutable」——改一次资源，老访客要等一年。
  // 三级折中：`assets/` 里是字体和插画，几乎不变给 30 天；引擎最可能改给 7 天；HTML 每次校验。
  // 发新版本时边缘缓存会自动失效，这里管的只是浏览器那一层。
  const cacheRules = [
    { pattern: '/assets/*', maxAge: 2592000 },
    { pattern: '/engine.js', maxAge: 604800 },
    { pattern: '/*', maxAge: 0 }
  ];
  const cacheValue = (maxAge) =>
    maxAge ? `public, max-age=${maxAge}` : 'public, max-age=0, must-revalidate';

  // EdgeOne Pages（`_headers` 是 Cloudflare 语法，EdgeOne 不认）
  fs.writeFileSync(
    path.join(ROOT, dir, 'edgeone.json'),
    JSON.stringify({
      headers: cacheRules.map((r) => ({
        source: r.pattern.replace('/assets/*', '/assets/**'),
        headers: [{ key: 'Cache-Control', value: cacheValue(r.maxAge) }]
      }))
    }, null, 2) + '\n'
  );

  // Vercel（source 是 path-to-regexp，`/assets/*` 写成 `/assets/(.*)`）
  //
  // 故意不写兜底那条 `/(.*)`：Vercel 的同名响应头是「后面的覆盖前面的」，
  // 一条 max-age=0 的兜底会把上面两条长缓存全压掉。而 Vercel 对 HTML 的
  // 默认策略本来就是 max-age=0，兜底这条纯属帮倒忙。
  fs.writeFileSync(
    path.join(ROOT, dir, 'vercel.json'),
    JSON.stringify({
      headers: cacheRules
        .filter((r) => r.maxAge > 0)
        .map((r) => ({
          source: r.pattern.replace('/assets/*', '/assets/(.*)'),
          headers: [{ key: 'Cache-Control', value: cacheValue(r.maxAge) }]
        }))
    }, null, 2) + '\n'
  );

  // 根地址没有 payload 时显示这一页。给卖家留一条去制作台的入口。
  fs.writeFileSync(
    path.join(ROOT, dir, '404.html'),
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>没有找到</title>
<body style="margin:0;height:100vh;display:grid;place-items:center;background:#faf6ee;
font-family:-apple-system,'PingFang SC',sans-serif;color:#2b2119">
<div style="text-align:center;padding:24px">
<p style="font-family:serif;font-size:22px;letter-spacing:.1em">这里没有信</p>
<p style="font-size:13px;color:#2b2119a8;line-height:1.9">链接可能不完整。让寄信的人重新发一次吧。</p>
<p style="font-size:13px;line-height:1.9"><a href="/maker.html" style="color:#8f6b2f">或者，自己做一张 →</a></p>
</div></body>`
  );
}

/* 制作台有两份产物，同一份界面代码：
 *   offline —— dist/maker.html，发给买家双击打开的单文件（播放器整份内嵌、图像走 data URI）
 *   web     —— dist/site/maker.html，站点上那份。不再内嵌播放器，预览 iframe 直接 src 到
 *              /index.html（同源、能吃缓存），缩略图也换成外链。
 * 为什么分两份：单文件那一份 6MB，本地读盘无所谓；手机上要先把 6MB 下载下来再解析一遍，
 * 预览 iframe 还要把内嵌的播放器再解析一遍，首屏七八秒。线上这份拆开后只有一百多 KB。
 */
function writeMaker({ mode }) {
  const web = mode === 'web';
  const playerSrc = web ? '' : playerHtml({ mode: 'maker' });
  if (!web && /<\/script/i.test(playerSrc.replace(/<\/script>/g, ''))) {
    throw new Error('player source still contains a closing script tag');
  }

  const art = {};
  for (const t of themes) {
    // 主题按钮只有八十来像素宽，用 192px 的缩略图够了，别拿 art-preview 当缩略图（每张 40-80KB）
    art[t.id] = web
      ? `assets/art-thumb/${t.art}`
      : `data:image/webp;base64,${b64(`assets/art-thumb/${t.art}`)}`;
  }

  const data =
    `window.CARD_THEMES=${JSON.stringify(themes)};\n` +
    `window.MAKER_ART=${JSON.stringify(art)};\n` +
    `window.MAKER_ICONS=${JSON.stringify(makerIcons)};\n` +
    `window.MAKER_BASE=${JSON.stringify(BASE)};\n` +
    (web
      ? `window.MAKER_EMBED_URL=${JSON.stringify('index.html')};\n`
      : `window.PLAYER_SRC=${JSON.stringify(playerSrc).replace(/<\//g, '<\\/')};\n`);

  const html = makerTpl
    .replace('/*@@STYLE@@*/', () => makerCss)
    .replace('/*@@DATA@@*/', () => data)
    .replace('/*@@SHARED@@*/', () => qrcode + '\n' + qrPaint + '\n' + codec)
    .replace('/*@@PREVIEW@@*/', () => previewJs)
    .replace('/*@@MAKER@@*/', () => makerJs);

  const out = web ? 'dist/site/maker.html' : 'dist/maker.html';
  fs.mkdirSync(path.dirname(path.join(ROOT, out)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, out), html);
  return html;
}

writeSite();
writeMaker({ mode: 'web' });
writeMaker({ mode: 'offline' });

const kb = (p) => Math.round(fs.statSync(path.join(ROOT, p)).size / 1024) + 'KB';
console.log('site/index.html  ' + kb('dist/site/index.html'));
console.log('site/engine.js   ' + kb('dist/site/engine.js'));
console.log('site/maker.html  ' + kb('dist/site/maker.html') + '  （线上：预览外链播放器）');
console.log('dist/maker.html  ' + kb('dist/maker.html') + '  （离线单文件）');
console.log('底座地址         ' + BASE);

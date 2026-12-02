/* 构建：把源码拼成两份产物
 *   dist/site/   部署到静态托管的播放器
 *   dist/maker.html  买家本地双击打开的生成器（单文件、离线可用）
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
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
// 引擎文件名带内容哈希：老访客的浏览器按旧 URL 缓存 engine.js 时，新页面一定会拿到新引擎。
// 曾经踩过：index.html 更新了、engine.js 还在缓存里，两边的预览握手协议对不上，
// 制作台就一直停在启动页（HANDOFF §6.22）。
const ENGINE_HASH = crypto.createHash('sha256').update(engine).digest('hex').slice(0, 10);
const ENGINE_FILE = `engine-${ENGINE_HASH}.js`;
const playerTpl = read('src/player/index.html');
const playerCss = read('src/player/player.css');
const playerJs = read('src/player/player.js');
const codec = read('src/shared/codec.js');
const cardData = read('src/shared/card-data.js');
const music = read('src/shared/music.js');
const qrcode = read('src/shared/qrcode.js');
const qrPaint = read('src/shared/qr-paint.js');
const makerTpl = read('src/maker/maker.html');
const makerCss = read('src/maker/maker.css');
const stageCss = read('src/maker/stage.css');
const stageJs = read('src/maker/stage.js');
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
  const artPreview = {};
  const insideArt = {};
  for (const t of themes) {
    art[t.id] = isSite
      ? `assets/art/${t.art}`
      : `data:image/webp;base64,${b64(`assets/art-preview/${t.art}`)}`;
    artPreview[t.id] = isSite ? `assets/art-preview/${t.art}` : null;
    const inside = `assets/inside-art/${t.id}-spread.webp`;
    if (exists(inside)) insideArt[t.id] = isSite ? `assets/inside-art/${t.id}-spread.webp` : `data:image/webp;base64,${b64(inside)}`;
  }

  const shared =
    `window.CARD_THEMES=${JSON.stringify(themes)};\n` +
    `window.CARD_ART=${JSON.stringify(art)};\n` +
    (isSite
      ? `window.CARD_ART_PREVIEW=${JSON.stringify(artPreview)};\n`
      : `window.CARD_ART_PREVIEW=window.CARD_ART;\n`) +
    `window.CARD_INSIDE_ART=${JSON.stringify(insideArt)};\n` +
    qrcode + '\n' + qrPaint + '\n' +
    codec +
    '\n' + cardData +
    '\n' + music;

  let html = playerTpl
    .replace('/*@@STYLE@@*/', () => css)
    .replace('/*@@SHARED@@*/', () => shared)
    .replace('/*@@PLAYER@@*/', () => playerJs);

  if (isSite) {
    // 带哈希的主文件 + 同名 engine.js 兜底：极老的 HTML 缓存里仍写着 engine.js 也能跑。
    html = html.replace(
      '<script>/*@@ENGINE@@*/</script>',
      `<script src="${ENGINE_FILE}" defer onerror="(function(){var s=document.createElement('script');s.src='engine.js';s.defer=true;document.head.appendChild(s);})()"></script>`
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
  fs.mkdirSync(path.join(ROOT, dir, 'assets/art-preview'), { recursive: true });
  fs.mkdirSync(path.join(ROOT, dir, 'assets/art-thumb'), { recursive: true });
  fs.mkdirSync(path.join(ROOT, dir, 'assets/inside-art'), { recursive: true });
  fs.mkdirSync(path.join(ROOT, dir, 'assets/fonts'), { recursive: true });

  fs.writeFileSync(path.join(ROOT, dir, 'index.html'), playerHtml({ mode: 'site' }));
  fs.writeFileSync(path.join(ROOT, dir, 'engine.js'), engine);
  fs.writeFileSync(path.join(ROOT, dir, ENGINE_FILE), engine);
  for (const t of themes) {
    fs.copyFileSync(path.join(ROOT, 'assets/art', t.art), path.join(ROOT, dir, 'assets/art', t.art));
    // 制作台 3D 舞台用 540px 中图，比 art（880px）小一半，清晰度也够
    fs.copyFileSync(
      path.join(ROOT, 'assets/art-preview', t.art),
      path.join(ROOT, dir, 'assets/art-preview', t.art)
    );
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
      // 引擎文件名带内容哈希，可以放心一年 immutable
      '/engine-*.js',
      '  Cache-Control: public, max-age=31536000, immutable',
      // 兼容老 HTML 缓存里写的 engine.js：不缓存，永远拿最新
      '/engine.js',
      '  Cache-Control: public, max-age=0, must-revalidate',
      // 字体与插画文件名不带哈希，30 天是折中
      '/assets/*',
      '  Cache-Control: public, max-age=2592000',
      '/*',
      '  Cache-Control: public, max-age=0, must-revalidate',
      ''
    ].join('\n')
  );

  // 缓存策略只写一份，按平台语法各出一份配置。
  // engine-<hash>.js 是唯一可以长期 immutable 的资源；文件名不带哈希的字体内 30 天。
  const cacheRules = [
    { pattern: '/engine-*.js', edgeone: '/engine-**.js', vercel: '/engine-(.*)\\.js', maxAge: 31536000, immutable: true },
    { pattern: '/assets/*', edgeone: '/assets/**', vercel: '/assets/(.*)', maxAge: 2592000 },
    { pattern: '/*', maxAge: 0 }
  ];
  const cacheValue = (maxAge, immutable) =>
    maxAge
      ? `public, max-age=${maxAge}${immutable ? ', immutable' : ''}`
      : 'public, max-age=0, must-revalidate';

  // EdgeOne Pages（`_headers` 是 Cloudflare 语法，EdgeOne 不认）
  fs.writeFileSync(
    path.join(ROOT, dir, 'edgeone.json'),
    JSON.stringify({
      headers: cacheRules.map((r) => ({
        source: r.edgeone || r.pattern,
        headers: [{ key: 'Cache-Control', value: cacheValue(r.maxAge, r.immutable) }]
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
          source: r.vercel || r.pattern,
          headers: [{ key: 'Cache-Control', value: cacheValue(r.maxAge, r.immutable) }]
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
 *   offline —— dist/maker.html，发给买家双击打开的单文件（引擎/字体/插画全内嵌）
 *   web     —— dist/site/maker.html，站点上那份（引擎、字体、插画走外链与缓存）
 *
 * 预览不再套 iframe：3D 引擎直接挂在制作台文档里。
 * 这样首屏只有「本页 + 引擎 + 一张封面」三件事，没有第二个文档、没有 postMessage 握手，
 * 也不会在 iframe 里再建一个 WebGL 上下文。首屏加载页只等这一份舞台的首帧。
 */
function writeMaker({ mode }) {
  const web = mode === 'web';

  // 舞台用的字体：手写体按 unicode-range 分片，浏览器只下正文用到的几片
  const fontsCss = web
    ? fontFaces((f) => `'assets/fonts/${f}'`)
    : fontFaces((f) => `data:font/woff2;base64,${b64(`assets/fonts/${f}`)}`);

  const art = {};
  const thumbs = {};
  const insideArt = {};
  for (const t of themes) {
    // 3D 舞台只用得到卡片，预览里 540px 中图足够；扫码打开的收件人页面才用 880px 印刷图。
    art[t.id] = web
      ? `assets/art-preview/${t.art}`
      : `data:image/webp;base64,${b64(`assets/art-preview/${t.art}`)}`;
    thumbs[t.id] = web
      ? `assets/art-thumb/${t.art}`
      : `data:image/webp;base64,${b64(`assets/art-thumb/${t.art}`)}`;
    const inside = `assets/inside-art/${t.id}-spread.webp`;
    if (exists(inside)) {
      insideArt[t.id] = web
        ? inside
        : `data:image/webp;base64,${b64(inside)}`;
    }
  }

  const data =
    `window.CARD_THEMES=${JSON.stringify(themes)};\n` +
    `window.CARD_ART=${JSON.stringify(art)};\n` +
    `window.CARD_ART_PREVIEW=window.CARD_ART;\n` +
    `window.CARD_INSIDE_ART=${JSON.stringify(insideArt)};\n` +
    `window.MAKER_ART=${JSON.stringify(thumbs)};\n` +
    `window.MAKER_ICONS=${JSON.stringify(makerIcons)};\n` +
    `window.MAKER_BASE=${JSON.stringify(BASE)};\n`;

  const preload = web
    ? `<link rel="preload" as="image" href="${art[themes[0].id]}" fetchpriority="high">` +
      `<link rel="preload" as="script" href="${ENGINE_FILE}">`
    : '';

  let html = makerTpl
    .replace('<!--@@PRELOAD@@-->', () => preload)
    .replace('/*@@FONTS@@*/', () => fontsCss)
    .replace('/*@@STYLE@@*/', () => makerCss)
    .replace('/*@@STAGE_STYLE@@*/', () => stageCss)
    .replace('/*@@DATA@@*/', () => data)
    .replace('/*@@SHARED@@*/', () => qrcode + '\n' + qrPaint + '\n' + codec + '\n' + music)
    .replace('/*@@CARD_DATA@@*/', () => cardData)
    .replace('/*@@STAGE@@*/', () => stageJs)
    .replace('/*@@MAKER@@*/', () => makerJs);

  if (web) {
    html = html.replace(
      '<script>/*@@ENGINE@@*/</script>',
      `<script src="${ENGINE_FILE}" defer onerror="(function(){var s=document.createElement('script');s.src='engine.js';s.defer=true;document.head.appendChild(s);})()"></script>`
    );
  } else {
    html = html.replace('/*@@ENGINE@@*/', () => engine.replace(/<\/script/gi, '<\\/script'));
  }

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
console.log('site/' + ENGINE_FILE + '  ' + kb('dist/site/' + ENGINE_FILE));
console.log('site/maker.html  ' + kb('dist/site/maker.html') + '  （线上：预览外链播放器）');
console.log('dist/maker.html  ' + kb('dist/maker.html') + '  （离线单文件）');
console.log('底座地址         ' + BASE);

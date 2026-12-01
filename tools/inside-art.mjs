/* 内页跨页图：去掉生成图右下角的「AI生成」水印，压成 WEBP，并画上信纸金框。
 *
 *   node inside-art.mjs <主题id> <原图.png> [--quality=74] [--no-patch]
 *
 * 为什么不裁切：引擎按图的中线把左右两半分别铺到左页和信纸上，中缝必须落在 50%。
 * 裁底边会切掉左页插画，裁左右会让中缝偏移，所以构图不动，只把水印那块补掉。
 *
 * 补法：以右下角为锚点取一个固定区块，用同一行左侧的干净纸面盖回来。
 * 不做图像检测——水印是半透明白字，不同纸色下对比度差别很大，阈值很容易
 * 把整块浅色信纸误判成水印（生日那套踩过）。既然生成时就要求右页右下角
 * 必须是空白纸，固定区块就够用，而且结果稳定可复现。
 *
 * 金框由代码画：正文最宽占信纸 80%（faces.js 的 fitLetter），框只能 7% 内缩，
 * 否则长句会压线；模型画不准，也会被水印补块破坏。
 *
 * 输出固定 1536×1024，落点 assets/inside-art/{id}-spread.webp。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const argv = process.argv.slice(2);
const positional = argv.filter((a) => !a.startsWith('--'));
const flag = (name, dflt) => {
  const hit = argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? Number(hit.split('=')[1]) : dflt;
};

const [id, src] = positional;
if (!id || !src) {
  console.error('用法：node inside-art.mjs <主题id> <原图.png> [--quality=74] [--no-patch]');
  process.exit(2);
}

const QUALITY = flag('quality', 74);
const PATCH = !argv.includes('--no-patch');
const OUT_W = 1536;
const OUT_H = 1024;

// 水印在 1536 宽的图上实测约 130×70，贴在右下角；留足余量取 20%×13%
const WM_W = Math.round(OUT_W * 0.2);
const WM_H = Math.round(OUT_H * 0.13);

const absSrc = path.resolve(src);
if (!fs.existsSync(absSrc)) {
  console.error('找不到原图：' + absSrc);
  process.exit(2);
}

/* ------------------------------------------------------------ 裁到纸面 */
// 模型有时不老老实实出血到边，会在四周留白底和投影；而且这些「照片」常有零点几度的倾斜，
// 一个固定内收量总会残留一条白边或阴影。所以先找纸面外接框，再逐级内收，
// 每级都实测四条边是否真的是纸（不白、不暗），第一个通过的就用。
async function contentBox(file) {
  const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
  const W = info.width;
  const H = info.height;
  const C = info.channels;
  const lum = (x, y) => {
    const i = (y * W + x) * C;
    return data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
  };
  const isWhite = (x, y) => {
    const i = (y * W + x) * C;
    return data[i] > 244 && data[i + 1] > 244 && data[i + 2] > 241;
  };

  const NEAR = 40;

  const lineStats = (fixed, horizontal) => {
    const len = horizontal ? W : H;
    const vals = [];
    let white = 0;
    for (let i = 0; i < len; i++) {
      const x = horizontal ? i : fixed;
      const y = horizontal ? fixed : i;
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      vals.push(lum(x, y));
      if (isWhite(x, y)) white++;
    }
    vals.sort((a, b) => a - b);
    return { whiteFrac: white / len, median: vals[vals.length >> 1] };
  };
  const edgeLine = (fixed, horizontal) => lineStats(fixed, horizontal);

  // 判定一条边是否真的是纸：不能还是白边、不能比紧邻的内侧明显暗（暗=投影）。
  // 注意纸面自带约 9% 的高光像素，所以「白」的阈值不能取 0——留白边时是接近 100%，
  // 纸面内部只有个位数，用 0.2 就能把两者分开。
  const edgeIsPaper = (fixed, horizontal) => {
    const e = edgeLine(fixed, horizontal);
    if (e.whiteFrac > 0.2) return false;
    const dim = horizontal ? H : W;
    const inner = lineStats(fixed + (fixed > dim / 2 ? -NEAR : NEAR), horizontal);
    return e.median >= inner.median - 15;
  };

  const clean = (l, r, t, b) =>
    edgeIsPaper(l, false) && edgeIsPaper(r, false) &&
    edgeIsPaper(t, true) && edgeIsPaper(b, true);

  let left = 0;
  let right = W - 1;
  let top = 0;
  let bottom = H - 1;
  while (left < W && edgeLine(left, false).whiteFrac > 0.5) left++;
  while (right > left && edgeLine(right, false).whiteFrac > 0.5) right--;
  while (top < H && edgeLine(top, true).whiteFrac > 0.5) top++;
  while (bottom > top && edgeLine(bottom, true).whiteFrac > 0.5) bottom--;

  if (right - left < W * 0.5 || bottom - top < H * 0.5) return null;

  // 逐级内收，直到四边都干净
  const minSide = Math.min(W, H);
  let box = null;
  for (const pct of [0, 0.012, 0.025, 0.04, 0.055, 0.07, 0.085]) {
    const k = Math.round(minSide * pct);
    const l = left + k;
    const t = top + k;
    const r = right - k;
    const b = bottom - k;
    if (r - l < W * 0.5 || b - t < H * 0.5) break;
    box = { left: l, top: t, width: r - l + 1, height: b - t + 1 };
    if (clean(l, r, t, b)) break;
  }
  if (!box) return null;

  // 居中裁成 3:2，多出来的那一维裁掉，不拉伸
  const { width: w0, height: h0 } = box;
  const target = OUT_W / OUT_H;
  let { left: bl, top: bt, width: bw, height: bh } = box;
  if (w0 / h0 > target) {
    bw = Math.round(h0 * target);
    bl += Math.round((w0 - bw) / 2);
  } else {
    bh = Math.round(w0 / target);
    bt += Math.round((h0 - bh) / 2);
  }
  return { left: bl, top: bt, width: bw, height: bh };
}

/* ------------------------------------------------------------ 补纸 */
async function eraseWatermark(file, W, H) {
  const w = Math.round(W * 0.2);
  const h = Math.round(H * 0.13);
  const left = W - w;
  const top = H - h;
  // 同一行左侧取同一块：横向平移不会破坏上面的横向金线，也碰不到纵向结构
  const srcLeft = Math.max(0, left - w - Math.round(W * 0.01));

  const patch = await sharp(file)
    .extract({ left: srcLeft, top, width: w, height: h })
    .toBuffer();

  // 羽化只做内侧两条边：用 alpha 数组直接算，不靠 SVG 模糊。
  // 用 SVG 模糊时渲染器会先把形状裁到画布，贴边的最后一圈 alpha 被削到 0.17，
  // 贴边的那截水印就会半透地透出来。
  const feather = Math.max(8, Math.round(Math.min(w, h) * 0.45));
  const rgb = await sharp(patch).removeAlpha().raw().toBuffer();

  const rgba = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) {
    const fy = Math.min(1, y / feather);
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const fx = Math.min(1, x / feather);
      const a = (fx * fx * (3 - 2 * fx)) * (fy * fy * (3 - 2 * fy));
      rgba[i] = rgb[(y * w + x) * 3];
      rgba[i + 1] = rgb[(y * w + x) * 3 + 1];
      rgba[i + 2] = rgb[(y * w + x) * 3 + 2];
      rgba[i + 3] = Math.round(a * 255);
    }
  }

  return sharp(file)
    .composite([{ input: rgba, raw: { width: w, height: h, channels: 4 }, left, top }])
    .png()
    .toBuffer();
}

/* ------------------------------------------------------------ 信纸归一化 */
// 引擎画信纸时先铺一层 IVORY（faces.js），再用图片右半张整个盖住，所以图片右半张
// 就是收件人看到的那张纸。模型有时把左右两页画成同一个颜色（玫瑰那套偏灰罩），
// 和象牙色差得明显。这里按通道算增益，把右半张的中位色拉回 IVORY：
// 纸纹保留，只是整体色温统一。
const IVORY = [251, 248, 240];

async function normalizeInsert(file, W, H) {
  const half = W >> 1;
  const { data, info } = await sharp(file)
    .extract({ left: half, top: 0, width: W - half, height: H })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const C = info.channels;

  // 取中位数，避开插图边缘之类的极端值
  const chans = [[], [], []];
  for (let i = 0; i < data.length; i += C * 7) {
    for (let c = 0; c < 3; c++) chans[c].push(data[i + c]);
  }
  const med = chans.map((a) => {
    a.sort((x, y) => x - y);
    return a[a.length >> 1];
  });

  const gain = med.map((m, c) => Math.min(1.45, Math.max(0.75, IVORY[c] / Math.max(1, m))));
  if (gain.every((g) => Math.abs(g - 1) < 0.03)) return file; // 已经很接近，别动

  const tuned = await sharp(file)
    .extract({ left: half, top: 0, width: W - half, height: H })
    .recomb([
      [gain[0], 0, 0],
      [0, gain[1], 0],
      [0, 0, gain[2]]
    ])
    .png()
    .toBuffer();

  return sharp(file)
    .composite([{ input: tuned, left: half, top: 0 }])
    .png()
    .toBuffer();
}

/* ------------------------------------------------------------ 信纸金框 */
const RULE_INSET = 0.07;
const RULE_GOLD = 'rgba(178,140,80,0.55)';

async function goldRule(width, height) {
  const x = Math.round(width * RULE_INSET);
  const y = Math.round(height * RULE_INSET);
  const svg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">` +
    `<rect x="${x}" y="${y}" width="${width - x * 2}" height="${height - y * 2}" ` +
    `fill="none" stroke="${RULE_GOLD}" stroke-width="2"/></svg>`
  );
  return sharp(svg).png().toBuffer();
}

/* ------------------------------------------------------------ 主流程 */
const meta = await sharp(absSrc).metadata();

// 1) 有留白就先裁到纸面，裁成 3:2
const box = await contentBox(absSrc);
let work = absSrc;
if (box) {
  work = await sharp(absSrc).extract(box).png().toBuffer();
  console.log(`裁到纸面 ${box.width}×${box.height}（原图 ${meta.width}×${meta.height}）`);
} else {
  console.log('没有留白，整幅使用');
}

const wm = await sharp(work).metadata();

// 2) 补掉右下角水印
if (PATCH) {
  work = await eraseWatermark(work, wm.width, wm.height);
  console.log('右下角已用左侧纸面补掉');
}

// 3) 信纸色温拉回象牙色
work = await normalizeInsert(work, wm.width, wm.height);

const outDir = path.join(ROOT, 'assets/inside-art');
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, `${id}-spread.webp`);

// 3) 压到标准尺寸，右半张画金框，输出 WEBP
const info = await sharp(work)
  .resize(OUT_W, OUT_H, { fit: 'fill', kernel: 'lanczos3' })
  .composite([{ input: await goldRule(OUT_W / 2, OUT_H), left: OUT_W / 2, top: 0 }])
  .webp({ quality: QUALITY, effort: 6 })
  .toFile(out);

const kb = (n) => (n / 1024).toFixed(0) + 'KB';
console.log(`${id}: → ${OUT_W}×${OUT_H}，${kb(info.size)} → ${path.relative(ROOT, out)}`);

/* 生成制作台的主题缩略图：assets/art-thumb/<主题>.webp。
 *
 *   cd tools && node thumbs.mjs
 *
 * 为什么要单独一套：主题按钮只有八十来像素宽（`maker.css` 的 `.theme img`），原来直接拿
 * `assets/art-preview`（每张 40-80KB）当缩略图，七张就是 380KB——占了线上制作台首屏传输的七成。
 * 缩到 192px 宽、q78 之后七张合计约 40KB，肉眼看不出差别。
 *
 * 产物已提交在仓库里，换封面图之后重跑一次即可。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'assets', 'art-preview');
const OUT = path.join(ROOT, 'assets', 'art-thumb');
const WIDTH = 192; // 54px 的按钮 × DPR3 还有余量

fs.mkdirSync(OUT, { recursive: true });

let total = 0;
for (const file of fs.readdirSync(SRC).filter((f) => f.endsWith('.webp'))) {
  const out = path.join(OUT, file);
  const info = await sharp(path.join(SRC, file))
    .resize({ width: WIDTH, withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(out);
  total += info.size;
  console.log(`${file.padEnd(16)} ${Math.round(info.size / 1024)}KB  ${info.width}×${info.height}`);
}
console.log(`合计 ${Math.round(total / 1024)}KB`);

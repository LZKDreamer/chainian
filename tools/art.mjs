/* 玩法：把 assets/art-src 里的原图裁成卡片封面，输出两档 webp。
 *
 *   node art.mjs
 *
 * 为什么是底部裁 102px：
 *   生成的原图是 1024×1536（2:3），右下角有"AI生成"水印；卡片要的是 5:7。
 *   从顶部对齐、裁掉底部 102px 正好既到 5:7，又把水印裁掉。
 *
 * 输出：
 *   assets/art/<id>.webp          880×1232 q78  —— 线上用，单张 30–220KB
 *   assets/art-preview/<id>.webp  540×756  q74  —— 生成器预览内嵌用，单张 8–75KB
 *
 * 加一套新封面：原图丢进 assets/art-src，在 manifest.json 里加一行，跑这个脚本，
 * 再去 src/shared/themes.json 加一条主题（art 字段写 "<id>.webp"）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'assets/art-src');
const OUT = path.join(ROOT, 'assets/art');
const OUT_PREVIEW = path.join(ROOT, 'assets/art-preview');

const manifest = JSON.parse(fs.readFileSync(path.join(SRC, 'manifest.json'), 'utf8'));

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(OUT_PREVIEW, { recursive: true });

for (const [id, file] of Object.entries(manifest)) {
  if (id.startsWith('_')) continue;
  const src = path.join(SRC, file);
  if (!fs.existsSync(src)) {
    console.error('缺文件：' + id + ' -> ' + file);
    continue;
  }
  const meta = await sharp(src).metadata();
  const w = meta.width;
  const h = Math.round((w * 7) / 5);

  const pipeline = sharp(src).extract({ left: 0, top: 0, width: w, height: Math.min(h, meta.height) });

  await pipeline.clone().resize(880, 1232, { fit: 'cover' }).webp({ quality: 78, effort: 6 }).toFile(path.join(OUT, id + '.webp'));
  await pipeline.clone().resize(540, 756, { fit: 'cover' }).webp({ quality: 74, effort: 6 }).toFile(path.join(OUT_PREVIEW, id + '.webp'));

  const a = fs.statSync(path.join(OUT, id + '.webp')).size;
  const b = fs.statSync(path.join(OUT_PREVIEW, id + '.webp')).size;
  console.log(`${id.padEnd(10)} ${meta.width}×${meta.height} → ${Math.round(a / 1024)}KB / 预览 ${Math.round(b / 1024)}KB`);
}

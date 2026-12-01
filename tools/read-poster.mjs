/* 反查一张已生成的分享图：二维码指向哪、里面是哪张卡。
 *
 *   node read-poster.mjs <图片路径>
 *
 * 为什么需要它：分享图的二维码里已经烧死了域名。发出去之前必须确认
 * 这个域名是你真部署过的那个——之前就出现过二维码指向 *.pages.dev 的情况。
 *
 * 顺带把内容解出来，可以核对收件人、落款、主题有没有搞错（代做款尤其需要）。
 */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import jsQR from 'jsqr';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = process.argv[2];

if (!file) {
  console.error('用法：node read-poster.mjs <分享图.png>');
  process.exit(2);
}
if (!fs.existsSync(file)) {
  console.error('找不到文件：' + file);
  process.exit(2);
}

const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const found = jsQR(new Uint8ClampedArray(data), info.width, info.height);

if (!found) {
  console.error('✗ 这张图里没找到二维码（或太模糊）。');
  process.exit(1);
}

const url = found.data;
const hashAt = url.indexOf('#');

console.log('图      ' + info.width + '×' + info.height);
console.log('二维码  ' + url.length + ' 字符');

if (hashAt < 0) {
  console.error('✗ 链接里没有 #，不是本项目的贺卡链接。');
  console.log('  ' + url);
  process.exit(1);
}

const base = url.slice(0, hashAt);
const payload = url.slice(hashAt + 1);

console.log('底座    ' + (base || '（空）'));
console.log('payload ' + payload.length + ' 字符');

// 用真实 codec 解，别自己写解析——两边格式必须一致
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/shared/codec.js'), 'utf8'), ctx);
const card = ctx.window.CardCodec.decode(payload);

if (!card) {
  console.error('✗ payload 解不出来，可能链接被截断或版本不认识。');
  process.exit(1);
}

const themes = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/shared/themes.json'), 'utf8'));
const theme = themes.find((t) => t.id === card.theme);
const label = { to: '收件人', from: '落款', seal: '火漆字', paper: '纸', foil: '烫金', fx: '特效', music: '音乐' };

console.log('');
console.log('主题    ' + (theme ? theme.name + '（' + theme.id + '）' : '✗ 未知主题 ' + card.theme));

for (const [k, name] of Object.entries(label)) {
  if (card[k]) console.log(name.padEnd(4) + '  ' + String(card[k]).replace(/\n/g, ' / '));
}

if (card.msg) {
  console.log('');
  console.log('正文');
  for (const line of String(card.msg).split('\n')) console.log('  ' + line);
}

// 一眼看出这张图会不会扫开是 404
const risky = /pages\.dev|vercel\.app|netlify\.app|html2\.link|localhost|127\.0\.0\.1/.test(base);
console.log('');
if (risky) {
  console.log('⚠ 底座地址看着不是你能长期控制的域名，发出去之前先确认它真能打开。');
} else if (!/^https:\/\//i.test(base)) {
  console.log('⚠ 底座不是 https，微信里可能打不开。');
} else {
  console.log('✓ 底座是 https 自有域名，格式没问题（可达性仍需真机验）。');
}

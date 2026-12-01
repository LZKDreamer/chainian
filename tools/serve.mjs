/* 本地起一个静态服务，让手机在同一个 Wi-Fi 下打开制作台 / 贺卡。
 *
 *   node serve.mjs                 # 默认 8123 端口，打印局域网地址 + 二维码
 *   node serve.mjs --port 9000
 *   node serve.mjs --host 127.0.0.1  # 只本机（不打印二维码）
 *
 * 服务的目录是 dist/site（先跑 `node build/build.mjs`）。手机打开的是**线上那份**：
 * 制作台 iframe 指向 /index.html，和部署后一模一样。dist/maker.html 那个单文件是另一条路
 * （拷到手机上双击打开），测不到这条拆分后的链路。
 */
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'dist/site');

const arg = (name, fallback) => {
  const i = process.argv.indexOf('--' + name);
  return i > 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};
const port = Number(arg('port', 8123));
const host = arg('host', '0.0.0.0');
const local = host === '127.0.0.1' || host === 'localhost';

const MIME = {
  '.html': 'text/html;charset=utf-8',
  '.js': 'text/javascript;charset=utf-8',
  '.css': 'text/css;charset=utf-8',
  '.json': 'application/json;charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain;charset=utf-8',
};

if (!fs.existsSync(path.join(SITE, 'index.html'))) {
  console.error('dist/site 不存在，先跑：node build/build.mjs');
  process.exit(1);
}

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
  if (p === '/') p = '/index.html';
  const file = path.join(SITE, p);
  if (!file.startsWith(SITE)) {
    res.writeHead(403);
    res.end('forbidden');
    return;
  }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain;charset=utf-8' });
      res.end('没有这个文件：' + p);
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
      // 本地测试别让手机缓存旧产物，改完刷新就是新的
      'Cache-Control': 'no-store',
    });
    fs.createReadStream(file).pipe(res);
  });
});

// 局域网 IPv4（跳过回环和常见虚拟网卡）
function addresses() {
  const out = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) {
    for (const net of list || []) {
      if (net.family !== 'IPv4' || net.internal) continue;
      if (/^(vEthernet|VMware|VirtualBox|Loopback|WSL)/i.test(name)) continue;
      out.push(net.address);
    }
  }
  return out;
}

// 终端里直接画出二维码，手机扫一下就不用敲 IP
function qrLines(text) {
  const src = fs.readFileSync(path.join(ROOT, 'src/shared/qrcode.js'), 'utf8');
  const mod = { exports: {} };
  new Function('module', 'exports', src)(mod, mod.exports);
  const qr = mod.exports(0, 'M');
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  const pad = 2;
  const rows = [];
  for (let r = -pad; r < n + pad; r++) {
    let line = '';
    for (let c = -pad; c < n + pad; c++) {
      const dark = r >= 0 && c >= 0 && r < n && c < n && qr.isDark(r, c);
      line += dark ? '██' : '  ';
    }
    rows.push(line);
  }
  return rows;
}

const payload = fs.readFileSync(path.join(ROOT, 'tools/sample-payload.txt'), 'utf8').trim();
const hosts = local ? ['127.0.0.1'] : addresses();

await new Promise((resolve, reject) => {
  server.once('error', reject);
  server.listen(port, host, resolve);
});

console.log('本地服务已起：' + path.relative(ROOT, SITE) + '  端口 ' + port);
console.log('（Ctrl+C 结束；手机要和电脑连同一个 Wi-Fi）\n');

for (const ip of hosts) {
  const base = 'http://' + ip + ':' + port;
  console.log('  制作台   ' + base + '/maker.html');
  console.log('  收件人   ' + base + '/#' + payload.slice(0, 24) + '…（完整链接见下）');
  console.log('');
}

if (!local && hosts.length) {
  const makerUrl = 'http://' + hosts[0] + ':' + port + '/maker.html';
  console.log('用手机相机扫这个码直接打开制作台：\n');
  for (const line of qrLines(makerUrl)) console.log(line);
  console.log('\n' + makerUrl + '\n');
}

console.log('收件人视角的完整链接（复制到手机浏览器）：');
for (const ip of hosts) console.log('  http://' + ip + ':' + port + '/#' + payload);
console.log('\n如果手机打不开：Windows 防火墙第一次会弹窗，选「允许访问」；');
console.log('或者确认路由器的「AP 隔离 / 客户端隔离」没开。');

/* 音乐验收：
 *   1. 生成器「音乐」面板点试听 -> AudioContext 真的在跑、有音符；
 *   2. 收件人页面点火漆 -> 音乐盒启动，不是静音；
 *   3. 挂起后的 resume 兜底。
 *
 *   node music-check.mjs
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'dist/site');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const outDir = path.join(ROOT, 'tools/out-music');
fs.mkdirSync(outDir, { recursive: true });
const MIME = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
  const f = p === '/' ? path.join(SITE, 'index.html') : path.join(SITE, p);
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(b); });
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = 'http://127.0.0.1:' + server.address().port;

const problems = [];
function check(ok, msg) { console.log((ok ? '  ✓ ' : '  ✗ ') + msg); if (!ok) problems.push(msg); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 手机视口下底部工具条是 fixed 的，puppeteer 的 click 会被它挡住；滚到屏幕中间再点
async function tap(page, sel) {
  const box = await page.$eval(sel, (el) => {
    el.scrollIntoView({ block: 'center' });
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  });
  await sleep(150);
  await page.mouse.click(box.x, box.y);
}

function instrument(page) {
  return page.evaluateOnNewDocument(() => {
    window.__audio = { created: 0, osc: 0, states: [], ctxs: [] };
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const orig = AC.prototype.createOscillator;
    AC.prototype.createOscillator = function () { window.__audio.osc++; return orig.call(this); };
    function Wrapped() {
      const c = new AC(...arguments);
      window.__audio.created++;
      window.__audio.ctxs.push(c);
      window.__audio.states.push(c.state);
      c.addEventListener('statechange', () => window.__audio.states.push(c.state));
      return c;
    }
    Wrapped.prototype = AC.prototype;
    window.AudioContext = Wrapped;
    window.webkitAudioContext = Wrapped;
    try { localStorage.removeItem('card_sound'); } catch (e) {}
  });
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'],
});

// ---------------------------------------------------------------- 生成器试听
{
  console.log('\n[1] 生成器：音乐面板试听');
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1');
  await instrument(page);
  page.on('pageerror', (e) => problems.push('maker JS: ' + e.message));
  await page.goto(base + '/maker.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.documentElement.dataset.coverReady === '1', { timeout: 60000 });
  await page.waitForFunction(() => document.getElementById('boot').hidden === true, { timeout: 60000 });
  await sleep(1000);
  const auto = await page.evaluate(() => ({
    pressed: document.getElementById('musicPlay').getAttribute('aria-pressed'),
    hint: document.getElementById('gcMusic').hasAttribute('data-hint'),
    osc: window.__audio.osc,
  }));
  if (auto.pressed === 'true') {
    check(auto.osc > 0, '封面就绪后自动播放成功（osc=' + auto.osc + '）');
    check(!auto.hint, '自动播放成功时不显示「开启声音」');
    await tap(page, '[data-tool="music"]');
    await sleep(300);
    await tap(page, '#musicPlay'); // 停下来，继续测手动试听
  } else {
    check(auto.hint, '自动播放被拦时出现「开启声音」');
    await page.click('#gcMusic');
    await sleep(900);
    const kicked = await page.evaluate(() => ({
      pressed: document.getElementById('musicPlay').getAttribute('aria-pressed'),
      osc: window.__audio.osc,
      hint: document.getElementById('gcMusic').hasAttribute('data-hint'),
    }));
    check(kicked.pressed === 'true' && kicked.osc > auto.osc, '点「开启声音」后音乐真的响起');
    check(!kicked.hint, '响起来后「开启声音」自动收起');
    await tap(page, '[data-tool="music"]');
    await sleep(300);
    await tap(page, '#musicPlay');
  }
  await sleep(300);
  const before = await page.evaluate(() => ({ disabled: document.getElementById('musicPlay').disabled, label: document.getElementById('musicPlayText').textContent }));
  check(!before.disabled, '背景音乐开着时「试听」可用');
  check(before.label.includes('试听'), '按钮文案是试听（' + before.label + '）');

  await tap(page, '#musicPlay');
  await sleep(1200);
  const playing = await page.evaluate(() => ({
    pressed: document.getElementById('musicPlay').getAttribute('aria-pressed'),
    label: document.getElementById('musicPlayText').textContent,
    created: window.__audio.created,
    osc: window.__audio.osc,
    states: window.__audio.states,
  }));
  check(playing.pressed === 'true', '点击后进入试听态');
  check(playing.created > 0 && playing.osc > 0, '真的建了 AudioContext 并排了音符（osc=' + playing.osc + '）');
  check(playing.states.includes('running'), 'AudioContext 状态 running');
  await page.screenshot({ path: path.join(outDir, 'maker-music.png') });

  // 换一首：试听中切旋律，应该继续播新的
  await tap(page, '[data-music-track="starlight"]');
  await sleep(500);
  const switched = await page.evaluate(() => ({
    pressed: document.getElementById('musicPlay').getAttribute('aria-pressed'),
    osc: window.__audio.osc,
    trackPressed: document.querySelector('[data-music-track="starlight"]').getAttribute('aria-pressed'),
  }));
  check(switched.pressed === 'true' && switched.osc > playing.osc, '试听中换旋律会接着播新曲');
  check(switched.trackPressed === 'true', '旋律选中态跟着切换');

  // 切工具 / 进分享页都不该把音乐掐掉
  await tap(page, '[data-tool="cover"]');
  await sleep(600);
  const kept = await page.evaluate(() => ({
    pressed: document.getElementById('musicPlay').getAttribute('aria-pressed'),
    osc: window.__audio.osc,
  }));
  check(kept.pressed === 'true' && kept.osc > switched.osc, '切到封面工具音乐继续播');

  await tap(page, '#stagePack');
  await sleep(600);
  const packed = await page.evaluate(() => document.getElementById('musicPlay').getAttribute('aria-pressed'));
  check(packed === 'true', '进入分享页音乐继续播');
  await tap(page, '#stageEdit');
  await tap(page, '[data-tool="music"]');
  await sleep(300);

  // 关掉背景音乐：试听要停
  await tap(page, '#music');
  await sleep(200);
  const stopped = await page.evaluate(() => ({
    pressed: document.getElementById('musicPlay').getAttribute('aria-pressed'),
    disabled: document.getElementById('musicPlay').disabled,
    enabled: document.getElementById('music').getAttribute('aria-pressed'),
  }));
  check(stopped.pressed === 'false', '关闭背景音乐后停止试听');
  check(stopped.disabled, '关闭后试听按钮不可用');
  check(stopped.enabled === 'false', '开关状态已写回卡片');
  await page.close();
}

// ---------------------------------------------------------------- 收件人页面
{
  console.log('\n[2] 收件人：点火漆后播放');
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await instrument(page);
  page.on('pageerror', (e) => problems.push('player JS: ' + e.message));

  await page.goto(base + '/maker.html', { waitUntil: 'domcontentloaded' });
  const payload = await page.evaluate(() => window.CardCodec.encode({
    v: '1', theme: 'christmas', to: '小房', msg: '愿你今年所有的期待都慢慢开花。',
    from: '', seal: '', paper: '', foil: '', fx: 's', music: '1', musicTrack: 'musicbox',
  }));
  await page.goto(base + '/index.html#' + payload, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#seal', { visible: true, timeout: 20000 });
  await page.click('#seal');
  await sleep(1800);
  const s = await page.evaluate(() => ({
    created: window.__audio.created,
    osc: window.__audio.osc,
    states: window.__audio.states,
    stage: document.body.className,
  }));
  check(s.stage.includes('stage-card'), '卡片已打开');
  check(s.created === 1, '一次手势只建一个 AudioContext（避免 iOS 第二个被挂起）');
  check(s.created >= 1 && s.osc > 0, '打开后音乐盒在排音符（osc=' + s.osc + '）');
  check(s.states.includes('running'), 'AudioContext 状态 running');
  await page.screenshot({ path: path.join(outDir, 'player-music.png') });
  await page.close();
}

await browser.close();
server.close();
console.log('\n' + (problems.length ? '失败 ' + problems.length + ' 项' : '全部通过'));
process.exit(problems.length ? 1 : 0);

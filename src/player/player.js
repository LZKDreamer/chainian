/* 播放器：解出链接里的贺卡，喂给渲染引擎，负责火漆开场和背景音乐 */
(function () {
  'use strict';

  var themes = window.CARD_THEMES || [];
  var art = window.CARD_ART || {};
  var byId = {};
  for (var i = 0; i < themes.length; i++) byId[themes[i].id] = themes[i];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var body = document.body;
  var veil = $('#veil');
  var seal = $('#seal');
  var env = $('#env');
  var chips = $('#chips');
  var soundBtn = $('#sound');
  var notice = $('#notice');

  function prepare(input) {
    return window.CardData.prepare(input, { embedded: embedded, preview: embedded });
  }

  var cardHash = window.__CARD_PAYLOAD_HASH || location.hash || '';
  // 生成器预览有两种装载方式：离线单文件走 srcdoc（启动变量由 preview.js 注入），
  // 线上走 iframe src（变量只能走查询串）。两种都读，谁在就认谁。
  var query = {};
  location.search.replace(/^\?/, '').split('&').forEach(function (kv) {
    if (!kv) return;
    var eq = kv.indexOf('=');
    var k = eq < 0 ? kv : kv.slice(0, eq);
    try {
      query[decodeURIComponent(k)] = eq < 0 ? '' : decodeURIComponent(kv.slice(eq + 1));
    } catch (e) {}
  });
  var embedded = !!window.__EMBED || query.embed === '1';
  if (embedded) window.__MAKER_PREVIEW_ID = query.previewId || window.__MAKER_PREVIEW_ID || '';
  var embeddedCompact = !!window.__EMBED_COMPACT || query.compact === '1';
  // 制作台里的预览默认**不演开场**，一进来就是那张卡：编辑时看的是封面，不是信封。
  // 想看拆封就点「重播开场」，那条路带 ritual=1，走完整仪式。
  var ritual = !!window.__EMBED_RITUAL || query.ritual === '1';
  var direct = embedded && !ritual && !embeddedCompact;
  var card = window.CardCodec.decode(cardHash.replace(/^#/, '').replace(/!.*$/, ''));

  if (!card || !byId[card.theme]) {
    notice.hidden = false;
    veil.hidden = true;
    // 给引擎一份最小但**合法**的数据：cards 不能为空数组。
    // 否则 stage 里 items[st.cur] 是 undefined，渲染循环每帧都会抛
    // 「Cannot read properties of undefined」，页面被提示层盖住看不出来，
    // 但控制台会刷满、而且白白空转。
    var cover = themes[0] || {};
    var coverArt = (embedded ? (window.CARD_ART_PREVIEW || art) : art)[cover.id] || '';
    $('#card-data').textContent = JSON.stringify({
      title: '一封信',
      description: '这里没有信。',
      lang: 'zh-CN',
      page: { heading: '', hintText: '', turnOver: true },
      cards: [{
        image: coverArt,
        alt: '一封信',
        name: '一封信',
        shape: 'portrait',
        finish: 'print',
        paper: 'cream',
        message: '',
        messageAt: 0.51,
        back: [],
        effects: {}
      }]
    });
    return;
  }

  var prepared = prepare(card);
  var t = prepared.theme;
  var to = prepared.to;
  var msg = prepared.msg;
  var from = prepared.from;
  var sealChar = prepared.sealChar;
  var data = prepared.data;
  var hashFlags = (cardHash.match(/!(\w+)$/) || [])[1] || '';
  var skipSeal = hashFlags.indexOf('q') >= 0;
  $('#card-data').textContent = JSON.stringify(data).replace(/<\/script/gi, '<\\/script');
  document.querySelector('.gc-hint').textContent = '轻触卡片，打开它';
  $('#veilTo').textContent = to || '';
  $('#sealText').textContent = sealChar;
  if (!to) $('.veil__to').style.display = 'none';

  function updateCard(nextCard) {
    var next = prepare(nextCard);
    if (!next) return;
    card = nextCard;
    t = next.theme;
    to = next.to;
    msg = next.msg;
    from = next.from;
    sealChar = next.sealChar;
    data = next.data;
    Music.setTrack(nextCard.musicTrack || 'musicbox', nextCard.music !== '0');
    cardHash = '#' + window.CardCodec.encode(card);

    document.title = data.title;
    var heading = $('.gc-head');
    heading.hidden = !(data.page.heading || data.page.subheading);
    $('.gc-heading').textContent = data.page.heading || '';
    $('.gc-sub').textContent = data.page.subheading || '';
    $('#veilTo').textContent = to;
    $('.veil__to').style.display = to ? '' : 'none';
    $('#sealText').textContent = sealChar;
    $('#card-data').textContent = JSON.stringify(data).replace(/<\/script/gi, '<\\/script');

    if (window.__GC_STAGE && window.__GC_STAGE.updateCard) {
      window.__GC_STAGE.updateCard(data);
    } else {
      window.__GC_PENDING_UPDATE = data;
    }
  }

  window.addEventListener('message', function (event) {
    if (event.source !== window.parent || !event.data) return;
    if (event.data.type === 'zhijian:card-update') updateCard(event.data.card || {});
    if (event.data.type === 'zhijian:preview-view') {
      var inside = event.data.mode === 'inside';
      // 生成器分享页那条窄预览：直接亮卡片，工具栏和提示都收起来（见 player.css 的 is-compact）
      var compact = !!event.data.compact;
      document.body.classList.toggle('is-compact', compact);
      if (compact) reveal();
      // 生成器切到「纸张 / 文字」时，只把 3D 卡摊开是不够的：火漆遮罩还盖在上面，
      // 眼睛里看到的仍然是封口。所以同时走一遍拆信（open 本身是幂等的）。
      else if (inside && !skipSeal) open(true);
      if (window.__GC_STAGE && window.__GC_STAGE.setOpen) window.__GC_STAGE.setOpen(inside);
    }
  });

  // 背景音乐：与生成器试听共用一份合成器（src/shared/music.js）
  var Music = window.CardMusic.create();

  function syncSound() {
    if (Music.muted) soundBtn.setAttribute('data-muted', '');
    else soundBtn.removeAttribute('data-muted');
  }

  syncSound();

  soundBtn.addEventListener('click', function () {
    Music.toggle();
    syncSound();
  });

  // ---------------------------------------------------------------- 分享
  // 收件人收到后想发朋友圈 / 小红书：生成一张带二维码的分享图，
  // 也可以录 6 秒开卡视频。图片用 2D canvas 画，不依赖 WebGL 截图。
  var sc = $('#sc');
  var scImg = $('#scImg');
  var scState = $('#scState');
  var scHint = $('#scHint');
  var scSave = $('#scSave');
  var scVideo = $('#scVideo');
  var scLink = $('#scLink');
  var scClose = $('#scClose');
  var shareBlob = null;
  var shareName = '贺卡分享图.png';

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function stamp() {
    var d = new Date();
    return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + pad2(d.getHours()) + pad2(d.getMinutes());
  }

  function saveBlob(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1200);
  }

  function wrapLines(g, text, maxWidth, maxLines) {
    var lines = [], line = '';
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (ch === '\n') { lines.push(line); line = ''; continue; }
      var test = line + ch;
      if (g.measureText(test).width > maxWidth && line) { lines.push(line); line = ch; }
      else line = test;
    }
    if (line) lines.push(line);
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + '…';
    }
    return lines;
  }

  function makeSharePoster() {
    return new Promise(function (resolve) {
      var W = 1080, H = 720;
      var cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      var g = cv.getContext('2d');

      function paint() {
        g.fillStyle = '#fbf7ee';
        g.fillRect(0, 0, W, H);

        // 整张跨页插画：左页插画 + 右页空白信纸；字写在右页上，像真的摊开这张卡
        var src = (window.CARD_INSIDE_ART || {})[t.id] || art[t.id] || '';
        if (src) { try { g.drawImage(img, 0, 0, W, H); } catch (e) {} }

        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = '#241b14';
        var name = to || '你';
        if (name.length > 10) name = name.slice(0, 10) + '…';
        g.font = '400 42px "Kaiti SC","STKaiti","KaiTi",serif';
        g.fillText('致 ' + name, 800, 132);

        g.font = '400 25px "Kaiti SC","STKaiti","KaiTi",serif';
        g.fillStyle = 'rgba(36,27,20,.86)';
        var lines = wrapLines(g, msg || '', 380, 5);
        lines.forEach(function (line, i) { g.fillText(line, 800, 205 + i * 42); });

        if (from) {
          g.font = '400 21px "Kaiti SC","STKaiti","KaiTi",serif';
          g.fillStyle = 'rgba(36,27,20,.6)';
          g.fillText('—— ' + from, 800, 368);
        }

        // 二维码落在右页底部：扫一下就能打开这张卡
        try {
          window.CardQR.paint(g, location.href, 760, 405, 260, { ink: '#241b14', bg: '#fdfaf3', quiet: 2, ec: 'L' });
        } catch (e) {}
        g.font = '400 14px "PingFang SC","Microsoft YaHei",sans-serif';
        g.fillStyle = 'rgba(36,27,20,.5)';
        g.fillText('扫码打开这封信', 890, 690);

        cv.toBlob(function (blob) {
          resolve({ blob: blob, url: cv.toDataURL('image/png') });
        }, 'image/png');
      }

      var src = (window.CARD_INSIDE_ART || {})[t.id] || art[t.id] || '';
      if (!src) return paint();
      var img = new Image();
      img.onload = paint;
      img.onerror = paint;
      img.src = src;
    });
  }

  function openShare() {
    if (!sc) return;
    sc.hidden = false;
    document.body.classList.add('is-sharing');
    scImg.hidden = true;
    scState.hidden = false;
    scState.textContent = '正在生成分享图…';
    scSave.disabled = true;
    scHint.textContent = '手机上长按图片也能保存';
    shareBlob = null;
    makeSharePoster().then(function (res) {
      if (!res || !res.url) {
        scState.textContent = '分享图没有生成出来，换一张卡再试。';
        return;
      }
      shareBlob = res.blob;
      shareName = '贺卡分享图-' + (to || '你') + '-' + stamp() + '.png';
      scImg.src = res.url;
      scImg.hidden = false;
      scState.hidden = true;
      scSave.disabled = false;
    });
    scVideo.hidden = !(window.MediaRecorder && document.createElement('canvas').captureStream);
    scClose.focus();
  }

  function closeShare() {
    if (!sc || sc.hidden) return;
    sc.hidden = true;
    document.body.classList.remove('is-sharing');
    scImg.removeAttribute('src');
    shareBlob = null;
  }

  function copyLink() {
    var link = location.href;
    var done = function () { scHint.textContent = '链接已复制'; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = link;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { scHint.textContent = '链接没能复制，请重试'; }
      ta.remove();
    }
  }

  function recordVideo() {
    var canvas = document.querySelector('.gc-canvas');
    if (!canvas || !canvas.captureStream || !window.MediaRecorder) {
      scHint.textContent = '这个浏览器不支持录制，先保存图片吧';
      return;
    }
    var stream;
    try { stream = canvas.captureStream(30); } catch (e) { return; }
    var audio = Music.stream && Music.stream();
    if (audio && audio.getAudioTracks) {
      audio.getAudioTracks().forEach(function (track) { try { stream.addTrack(track); } catch (e) {} });
    }
    var types = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    var mime = '';
    for (var i = 0; i < types.length; i++) {
      if (MediaRecorder.isTypeSupported(types[i])) { mime = types[i]; break; }
    }
    var rec;
    try {
      rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 5000000 } : undefined);
    } catch (e) {
      scHint.textContent = '这个浏览器不支持录制，先保存图片吧';
      return;
    }
    var chunks = [];
    rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = function () {
      stream.getTracks().forEach(function (track) { try { track.stop(); } catch (e) {} });
      var type = rec.mimeType || mime || 'video/webm';
      var blob = new Blob(chunks, { type: type });
      var ext = type.indexOf('mp4') >= 0 ? 'mp4' : 'webm';
      saveBlob(blob, '贺卡-' + (to || '你') + '-' + stamp() + '.' + ext);
      sc.hidden = false;
      document.body.classList.add('is-sharing');
      scHint.textContent = '视频已保存；如果没开始下载，再点一次';
      scVideo.disabled = false;
    };

    sc.hidden = true;
    document.body.classList.remove('is-sharing');
    scVideo.disabled = true;
    if (window.__GC_STAGE) {
      window.__GC_STAGE.turnTo('front');
      window.__GC_STAGE.setOpen(false);
    }
    try { rec.start(); } catch (e) { scVideo.disabled = false; return; }
    setTimeout(function () { if (window.__GC_STAGE) window.__GC_STAGE.setOpen(true); }, 350);
    setTimeout(function () { try { rec.stop(); } catch (e) {} }, 5600);
  }

  if (sc) {
    $('#cardShare').addEventListener('click', openShare);
    scClose.addEventListener('click', closeShare);
    sc.addEventListener('click', function (e) { if (e.target === sc) closeShare(); });
    document.addEventListener('keydown', function (e) {
      if (!sc.hidden && e.key === 'Escape') { e.preventDefault(); closeShare(); }
    });
    scSave.addEventListener('click', function () {
      if (shareBlob) saveBlob(shareBlob, shareName);
    });
    scLink.addEventListener('click', copyLink);
    scVideo.addEventListener('click', recordVideo);
  }

  // ---------------------------------------------------------------- 拆火漆
  var broken = false;
  var tapTimer = null;

  function burst() {
    var n = 9;
    for (var i = 0; i < n; i++) {
      var c = document.createElement('span');
      c.className = 'chip';
      var a = Math.PI * (0.15 + Math.random() * 0.7);
      var r = 26 + Math.random() * 34;
      c.style.setProperty('--dx', Math.cos(a) * -r + (Math.random() * 16 - 8) + 'px');
      c.style.setProperty('--dy', Math.sin(a) * r + Math.random() * 12 + 'px');
      c.style.setProperty('--rot', (Math.random() * 300 - 150).toFixed(0) + 'deg');
      c.style.animationDelay = (Math.random() * 40).toFixed(0) + 'ms';
      var s = (2.5 + Math.random() * 3).toFixed(1) + 'px';
      c.style.width = s; c.style.height = s;
      chips.appendChild(c);
    }
  }

  // 不演开场，直接把卡片亮出来。生成器分享页那条预览只有两百来像素高，
  // 信封固定 258px 宽、按 5:6.6 排，装进去会被上下裁掉——与其裁，不如直接看卡。
  function reveal() {
    if (broken) return;
    broken = true;
    clearTimeout(tapTimer);
    veil.classList.add('is-going');
    veil.hidden = true;
    body.classList.remove('stage-seal');
    body.classList.add('stage-card');
    soundBtn.hidden = false;
    syncSound();
  }

  function open(quiet) {
    if (broken) return;
    broken = true;
    clearTimeout(tapTimer);
    seal.classList.add('is-broken');
    burst();
    // quiet：生成器切 tab 触发的那次不发声——用户只是换个面板，不该突然响起音乐
    if (!quiet) {
      Music.setTrack(card.musicTrack || 'musicbox', card.music !== '0');
      // 先起音乐 context，再放蜡裂声：iOS 一次手势里连续 new 两个 AudioContext，
      // 第二个经常被挂起，表现就是「点了火漆没音乐，点一下喇叭才有」。
      if (card.music !== '0') Music.start();
      Music.crack();
    }
    soundBtn.hidden = false;
    syncSound();
    setTimeout(function () { env.classList.add('is-open'); }, 80);
    // 封舌一掀起来就开始退场，不让画面停在“空白信封”上
    setTimeout(function () { veil.classList.add('is-going'); }, 600);
    setTimeout(function () {
      body.classList.remove('stage-seal');
      body.classList.add('stage-card');
    }, 700);
    setTimeout(function () { veil.hidden = true; }, 1900);
  }

  // 制作器里的预览（iframe 内嵌、画布很宽）：信封按视口高度放大，见 player.css 的 is-embed
  // 预览里卡片只有三四百像素宽，贴图长边 1280 是三四倍浪费；像素比和多重采样也降一档。
  // 这些只影响这一处内嵌预览，扫码打开的正是全画质那张卡。
  if (embedded) {
    window.__GC_PERF = { long: 560, dprCap: 1.5, samples: 2, cardScale: 1.12 };
    document.body.classList.add('is-embed');
  }
  // 分享页那条窄预览：一进来就亮卡片，别先闪一下被裁掉的信封
  if (embeddedCompact) {
    document.body.classList.add('is-compact');
    reveal();
  }

  if (skipSeal) {
    veil.hidden = true;
    body.classList.remove('stage-seal');
    body.classList.add('stage-card');
    soundBtn.hidden = false;
    syncSound();
  } else if (direct) {
    // 预览里首页就是卡：不再有「轻触火漆，拆开这封信」这一步（is-embed 也把提示收起来了）
    reveal();
  } else {
    // 包一层：直接把 open 挂上去的话，click 事件会被当成 quiet 参数传进去，真人点反而不响
    seal.addEventListener('click', function () { open(); });
    // 6 秒没动，提示跳一下
    tapTimer = setTimeout(function () { $('#veilHint').classList.add('is-pulse'); }, 6000);
    // 键盘也能开
    seal.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  }

  // 自动播放兜底：iOS / 省电模式下 context 可能被挂起；第一次触碰时再 resume 一次。
  // 如果点击火漆那一下被浏览器拦了，下一次点屏幕也会把音乐接上。
  document.addEventListener('pointerdown', function (e) {
    if (!broken || Music.muted) return;
    if (e.target && e.target.closest && e.target.closest('#sound')) return;
    if (Music.playing) Music.resume();
    else if (card.music !== '0') Music.start();
  }, { passive: true });

  // 从后台回来时，别让音频卡在静音
  document.addEventListener('visibilitychange', function () {
    if (document.hidden || !broken || Music.muted) return;
    if (!Music.playing) Music.start();
    else Music.resume();
  });
})();

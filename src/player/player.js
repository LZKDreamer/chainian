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
  var scVideoNote = $('#scVideoNote');
  var scLink = $('#scLink');
  var scClose = $('#scClose');
  var view = $('#view');
  var viewImg = $('#viewImg');
  var viewClose = $('#viewClose');
  var rec = $('#rec');
  var recLabel = $('#recLabel');
  var recTime = $('#recTime');
  var recFill = $('#recFill');
  var recTip = $('#recTip');
  var recCancel = $('#recCancel');
  var shareBlob = null;
  var shareUrl = null;
  var shareName = '贺卡分享图.jpg';

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function stamp() {
    var d = new Date();
    return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + pad2(d.getHours()) + pad2(d.getMinutes());
  }

  function saveBlob(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    // 夸克这类浏览器的下载器会排队，1.2s 就 revoke 会拿到 0KB。
    // 留一分钟再回收，足够下载器把 blob 读完。
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 60000);
  }

  // 图片直接走 data URL：不经过 blob:，夸克/部分第三方浏览器识别得更好。
  // 文件小（JPEG ~200KB），不会撞上 data URL 的长度限制。
  function saveDataUrl(url, name) {
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { a.remove(); }, 1500);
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
      // 4:5 竖版：上半是完整的贺卡（只放卡自己的内容），
      // 下半是独立页脚（品牌 + 二维码）。二维码和品牌不压在内页上。
      var W = 1080, H = 1350;
      var cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      var g = cv.getContext('2d');
      var cardBox = { x: 60, y: 110, w: 960, h: 640 };

      function roundRect(x, y, w, h, r) {
        r = Math.min(r, w / 2, h / 2);
        g.beginPath();
        g.moveTo(x + r, y);
        g.lineTo(x + w - r, y);
        g.quadraticCurveTo(x + w, y, x + w, y + r);
        g.lineTo(x + w, y + h - r);
        g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        g.lineTo(x + r, y + h);
        g.quadraticCurveTo(x, y + h, x, y + h - r);
        g.lineTo(x, y + r);
        g.quadraticCurveTo(x, y, x + r, y);
        g.closePath();
      }

      function paint() {
        // 纸面底色 + 轻微暗角，让卡片像摆在桌上的一张实物
        var bg = g.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#fbf6ea');
        bg.addColorStop(0.56, '#f4ebdc');
        bg.addColorStop(1, '#ebe0ce');
        g.fillStyle = bg;
        g.fillRect(0, 0, W, H);
        var glow = g.createRadialGradient(W / 2, H * 0.34, 60, W / 2, H * 0.34, H * 0.82);
        glow.addColorStop(0, 'rgba(255,255,255,.6)');
        glow.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = glow;
        g.fillRect(0, 0, W, H);

        // 卡片本体：阴影 + 圆角裁切，和页脚明确分开
        g.save();
        g.shadowColor = 'rgba(72,48,28,.32)';
        g.shadowBlur = 44;
        g.shadowOffsetY = 20;
        roundRect(cardBox.x, cardBox.y, cardBox.w, cardBox.h, 5);
        g.fillStyle = '#fbf7ee';
        g.fill();
        g.restore();

        g.save();
        roundRect(cardBox.x, cardBox.y, cardBox.w, cardBox.h, 5);
        g.clip();
        if (img && img.naturalWidth) {
          try { g.drawImage(img, cardBox.x, cardBox.y, cardBox.w, cardBox.h); } catch (e) {}
        }
        g.restore();
        g.save();
        roundRect(cardBox.x, cardBox.y, cardBox.w, cardBox.h, 5);
        g.strokeStyle = 'rgba(60,42,26,.16)';
        g.lineWidth = 1;
        g.stroke();
        g.restore();

        // 卡内文字只写「致 X / 正文 / 落款」，全部落在右页信纸上
        var cx = cardBox.x + cardBox.w * 0.75;
        var name = to || '你';
        if (name.length > 10) name = name.slice(0, 10) + '…';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = '#241b14';
        g.font = '400 38px "Kaiti SC","STKaiti","KaiTi",serif';
        g.fillText('致 ' + name, cx, cardBox.y + cardBox.h * 0.18);

        g.font = '400 22px "Kaiti SC","STKaiti","KaiTi",serif';
        g.fillStyle = 'rgba(36,27,20,.86)';
        var lines = wrapLines(g, msg || '', 350, 5);
        var startY = cardBox.y + cardBox.h * 0.3;
        lines.forEach(function (line, i) { g.fillText(line, cx, startY + i * 34); });

        if (from) {
          g.font = '400 20px "Kaiti SC","STKaiti","KaiTi",serif';
          g.fillStyle = 'rgba(36,27,20,.6)';
          var fromY = Math.min(cardBox.y + cardBox.h - 56, startY + (lines.length - 1) * 34 + 58);
          g.fillText('—— ' + from, cx, fromY);
        }

        // 页脚：一条细线把卡片和「寄出去的标记」分开
        g.strokeStyle = 'rgba(70,50,32,.18)';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(60, 846);
        g.lineTo(1020, 846);
        g.stroke();

        g.textAlign = 'left';
        g.textBaseline = 'alphabetic';
        g.fillStyle = '#241b14';
        g.font = '400 36px "Kaiti SC","STKaiti","KaiTi",serif';
        g.fillText('拆念', 60, 930);

        g.font = '400 16px "PingFang SC","Microsoft YaHei",sans-serif';
        g.fillStyle = 'rgba(36,27,20,.56)';
        g.fillText('一 封 会 拆 开 的 信', 60, 966);

        g.font = '400 18px "Kaiti SC","STKaiti","KaiTi",serif';
        g.fillStyle = 'rgba(36,27,20,.72)';
        g.fillText('把想念，寄给想念的人', 60, 1018);

        var d = new Date();
        g.font = '400 13px "PingFang SC","Microsoft YaHei",sans-serif';
        g.fillStyle = 'rgba(36,27,20,.44)';
        g.fillText('写于 ' + d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate()), 60, 1060);

        // 二维码放在页脚右侧，不碰贺卡
        var qr = 220, qx = 800, qy = 886;
        g.save();
        g.shadowColor = 'rgba(72,48,28,.16)';
        g.shadowBlur = 18;
        g.shadowOffsetY = 6;
        roundRect(qx - 12, qy - 12, qr + 24, qr + 24, 8);
        g.fillStyle = '#fffdf7';
        g.fill();
        g.restore();
        try {
          window.CardQR.paint(g, location.href, qx, qy, qr, {
            ink: '#241b14', bg: '#fffdf7', quiet: 2, ec: 'L'
          });
        } catch (e) {}

        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '400 14px "PingFang SC","Microsoft YaHei",sans-serif';
        g.fillStyle = 'rgba(36,27,20,.52)';
        g.fillText('扫码拆开这封信', qx + qr / 2, qy + qr + 40);

        cv.toBlob(function (blob) {
          resolve({ blob: blob, url: cv.toDataURL('image/jpeg', 0.92) });
        }, 'image/jpeg', 0.92);
      }

      var src = (window.CARD_INSIDE_ART || {})[t.id] || art[t.id] || '';
      if (!src) return paint();
      var img = new Image();
      img.onload = paint;
      img.onerror = paint;
      img.src = src;
    });
  }

  // 真的从这张 WebGL 画布拿一次流：夸克的广告过滤会让 captureStream 返回空流，
  // 只检查函数存在会把「录 6 秒视频」放出来，点下去才失败。
  function canRecord() {
    if (!window.MediaRecorder) return false;
    var canvas = document.querySelector('.gc-canvas');
    if (!canvas || typeof canvas.captureStream !== 'function') return false;
    try {
      var probe = canvas.captureStream(1);
      var ok = !!(probe.getVideoTracks && probe.getVideoTracks().length);
      probe.getTracks().forEach(function (track) { try { track.stop(); } catch (e) {} });
      return ok;
    } catch (e) {
      return false;
    }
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
    shareUrl = null;
    makeSharePoster().then(function (res) {
      if (!res || !res.url) {
        scState.textContent = '分享图没有生成出来，换一张卡再试。';
        return;
      }
      shareBlob = res.blob;
      shareUrl = res.url;
      shareName = '贺卡分享图-' + (to || '你') + '-' + stamp() + '.jpg';
      scImg.src = res.url;
      scImg.hidden = false;
      scState.hidden = true;
      scSave.disabled = false;
    });
    var recordable = canRecord();
    scVideo.hidden = !recordable;
    scVideoNote.hidden = recordable;
    scClose.focus();
  }

  function openView() {
    if (!shareUrl) return;
    viewImg.src = shareUrl;
    view.hidden = false;
    viewClose.focus();
  }

  function closeView() {
    if (!view || view.hidden) return;
    view.hidden = true;
    viewImg.removeAttribute('src');
    if (!sc.hidden) scImg.focus();
  }

  function closeShare() {
    if (!sc || sc.hidden) return;
    closeView();
    sc.hidden = true;
    document.body.classList.remove('is-sharing');
    scImg.removeAttribute('src');
    shareBlob = null;
    shareUrl = null;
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

  var recActive = false;

  function recClock(ms) {
    var s = Math.max(0, Math.min(6, ms / 1000));
    recTime.textContent = '0:0' + Math.floor(s);
    recFill.style.width = ((s / 6) * 100).toFixed(1) + '%';
  }

  function showRec(label, tip) {
    rec.hidden = false;
    rec.removeAttribute('data-done');
    recLabel.textContent = label;
    recTip.textContent = tip;
    recClock(0);
    document.body.classList.add('is-recording');
  }

  function hideRec() {
    rec.hidden = true;
    document.body.classList.remove('is-recording');
  }

  function reopenShare(hint) {
    sc.hidden = false;
    document.body.classList.add('is-sharing');
    scVideo.disabled = false;
    scHint.textContent = hint;
    scClose.focus();
  }

  function recordVideo() {
    if (recActive) return;
    var canvas = document.querySelector('.gc-canvas');
    if (!canvas || !canvas.captureStream || !window.MediaRecorder) {
      scHint.textContent = '这个浏览器不支持录制，先保存图片吧';
      return;
    }
    var stream;
    try { stream = canvas.captureStream(30); } catch (e) {
      scHint.textContent = '这个浏览器拦住了画面录制，先保存图片吧';
      return;
    }
    if (!stream.getVideoTracks || !stream.getVideoTracks().length) {
      stream.getTracks().forEach(function (track) { try { track.stop(); } catch (e) {} });
      scHint.textContent = '这个浏览器拦住了画面录制（常见于夸克的广告过滤），先保存图片吧';
      return;
    }
    var audio = Music.stream && Music.stream();
    if (audio && audio.getAudioTracks) {
      audio.getAudioTracks().forEach(function (track) { try { stream.addTrack(track); } catch (e) {} });
    }

    // 有些浏览器的 isTypeSupported 会说支持 mp4，但构造器直接抛错；
    // 所以这里逐个真构造，失败就换下一种，最后再试浏览器默认格式。
    var types = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    var recorder = null;
    for (var i = 0; i < types.length; i++) {
      var supported = false;
      try { supported = MediaRecorder.isTypeSupported(types[i]); } catch (e) {}
      if (!supported) continue;
      try {
        recorder = new MediaRecorder(stream, { mimeType: types[i], videoBitsPerSecond: 5000000 });
        break;
      } catch (e) {}
    }
    if (!recorder) {
      try { recorder = new MediaRecorder(stream); } catch (e) {}
    }
    if (!recorder) {
      stream.getTracks().forEach(function (track) { try { track.stop(); } catch (e) {} });
      scHint.textContent = '这个浏览器不支持录制，先保存图片吧';
      return;
    }

    var chunks = [];
    var tick = null;
    var stopTimer = null;
    var startAt = 0;
    var cancelled = false;
    var finished = false;
    recActive = true;

    sc.hidden = true;
    document.body.classList.remove('is-sharing');
    scVideo.disabled = true;
    if (window.__GC_STAGE) {
      window.__GC_STAGE.turnTo('front');
      window.__GC_STAGE.setOpen(false);
    }
    showRec('准备录制', '正在准备画面，请稍候');

    function cleanup() {
      clearInterval(tick);
      clearTimeout(stopTimer);
      stream.getTracks().forEach(function (track) { try { track.stop(); } catch (e) {} });
    }

    function finish(saved) {
      if (finished) return;
      finished = true;
      cleanup();
      recActive = false;
      if (saved) {
        recClock(6000);
        rec.setAttribute('data-done', '');
        recLabel.textContent = '已保存';
        recTip.textContent = '视频已保存，正在回到分享页';
        setTimeout(function () {
          hideRec();
          reopenShare('视频已保存；如果没有开始下载，再点一次');
        }, 850);
      } else {
        hideRec();
        reopenShare('已取消录制');
      }
    }

    function fail(message) {
      if (finished) return;
      finished = true;
      cleanup();
      recActive = false;
      hideRec();
      reopenShare(message);
    }

    recorder.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
    recorder.onstop = function () {
      if (cancelled) return finish(false);
      var type = recorder.mimeType || 'video/webm';
      var blob = new Blob(chunks, { type: type });
      if (!blob.size) return fail('录制没有产生视频，再试一次');
      var ext = type.indexOf('mp4') >= 0 ? 'mp4' : 'webm';
      saveBlob(blob, '贺卡-' + (to || '你') + '-' + stamp() + '.' + ext);
      finish(true);
    };

    // 取消：还没开始就立即收尾；已经开始就停录，onstop 里不会保存
    recCancel.onclick = function () {
      if (!recActive || finished) return;
      cancelled = true;
      recLabel.textContent = '正在取消';
      recTip.textContent = '这段不会保存';
      if (recorder.state && recorder.state !== 'inactive') {
        try { recorder.stop(); } catch (e) { finish(false); }
      } else {
        finish(false);
      }
    };

    // 先让用户看清「准备录制」，再开录；0.32s 后卡片才打开，开头不会只剩半张
    setTimeout(function () {
      if (finished || !recActive) return;
      try { recorder.start(); } catch (e) {
        fail('这个浏览器没能开始录制，先保存图片吧');
        return;
      }
      startAt = performance.now();
      recClock(0);
      recLabel.textContent = '正在录制';
      recTip.textContent = '正在录下卡片打开的过程，请保持页面打开';
      tick = setInterval(function () {
        if (!finished) recClock(performance.now() - startAt);
      }, 100);
      stopTimer = setTimeout(function () {
        if (!finished) {
          try { recorder.stop(); } catch (e) { finish(false); }
        }
      }, 5600);
      setTimeout(function () {
        if (!finished && window.__GC_STAGE) window.__GC_STAGE.setOpen(true);
      }, 350);
    }, 320);
  }

  if (sc) {
    $('#cardShare').addEventListener('click', openShare);
    scClose.addEventListener('click', closeShare);
    sc.addEventListener('click', function (e) { if (e.target === sc) closeShare(); });
    scImg.addEventListener('click', openView);
    viewClose.addEventListener('click', closeView);
    view.addEventListener('click', function (e) { if (e.target === view) closeView(); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!view.hidden) { e.preventDefault(); closeView(); return; }
      if (!sc.hidden) { e.preventDefault(); closeShare(); }
    });
    scSave.addEventListener('click', function () {
      if (shareUrl) saveDataUrl(shareUrl, shareName);
      else if (shareBlob) saveBlob(shareBlob, shareName);
      scHint.textContent = '已开始保存；如果没有出现，长按上方图片保存';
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

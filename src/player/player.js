/* 播放器：解出链接里的贺卡，喂给渲染引擎，负责火漆开场和背景音乐 */
(function () {
  'use strict';

  var themes = window.CARD_THEMES || [];
  var art = window.CARD_ART || {};
  // 制作台里的预览只有三四百像素宽，用 540px 中图就够；扫开的贺卡仍用整张印刷图。
  var previewArt = window.CARD_ART_PREVIEW || art;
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

  var FX = { s: 'snow', h: 'hearts', f: 'fireflies', t: 'shootingStars', k: 'sparkle' };

  function effectsOf(flags) {
    var out = {};
    String(flags || '').split('').forEach(function (c) {
      if (FX[c]) out[FX[c]] = true;
    });
    return out;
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
    var coverArt = (embedded ? previewArt : art)[cover.id] || '';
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

  function prepare(input) {
    var theme = byId[input.theme];
    if (!theme) return null;
    var recipient = (input.to || '').trim();
    var message = (input.msg || '').replace(/\r/g, '').trim() || theme.sample;
    var sender = (input.from || '').trim();
    var page = {
      heading: '',
      hintText: '轻触卡片，打开它',
      turnOver: true,
      // 预览里卡片放大了一档、下面又压着工具栏，抬起来一点才不打架
      // 预览框比整屏矮得多，底部还压着工具栏：抬一点，卡片才不被压住
      lift: embedded ? 0.12 : undefined
    };
    return {
      theme: theme,
      to: recipient,
      msg: message,
      from: sender,
      sealChar: (input.seal || theme.seal || '启').slice(0, 2),
      data: {
        title: recipient ? '给 ' + recipient + ' 的一封信' : '一封信',
        description: '轻触火漆，拆开这封信。',
        lang: 'zh-CN',
        page: page,
        cards: [{
          image: (embedded ? previewArt : art)[theme.id] || art[theme.id],
          alt: theme.name + '封面',
          name: theme.name,
          shape: 'portrait',
          finish: input.foil ? 'foil' : (theme.finish || 'foil'),
          foil: Object.assign({}, theme.foil, input.foil ? { colour: input.foil } : null),
          paper: input.paper || theme.paper,
          // 只有买家自己选过纸才让内页跟着换色；用主题默认纸时保留插画原本的纸底
          paperTint: !!input.paper,
          message: message,
          messageAt: message.split('\n').length > 4 ? 0.52 : 0.51,
          inside: {},
          motifTheme: theme.id,
          insideArt: (window.CARD_INSIDE_ART || {})[theme.id] || '',
          recipient: recipient,
          sender: sender,
          back: [],
          music: input.music !== '0',
          musicTrack: input.musicTrack || 'musicbox',
          effects: effectsOf(input.fx || theme.fx)
        }]
      }
    };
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

  // ---------------------------------------------------------------- 声音
  var Music = (function () {
    var ctx, master, verb, on = false, timer = null, next = 0, step = 0, started = false;
    var muted = false;
    try { muted = localStorage.getItem('card_sound') === '0'; } catch (e) {}

    var TRACKS = {
      musicbox: { chords: [[60,64,67,72],[59,62,67,71],[57,60,64,69],[57,60,65,69]], pattern: [0,2,3,1,2,0,1,3], melody: [79,76,81,84,79,76,74,76], beat: 0.82, gain: 0.16 },
      starlight: { chords: [[57,60,64,69],[53,57,60,65],[55,59,62,67],[52,55,59,64]], pattern: [0,2,1,3,2,1,0,2], melody: [76,72,79,81,76,74,72,69], beat: 1.02, gain: 0.12 },
      celebrate: { chords: [[60,64,67,72],[55,59,62,67],[57,60,64,69],[53,57,60,65]], pattern: [0,1,2,3,2,1,3,2], melody: [84,81,79,76,79,81,84,86], beat: 0.64, gain: 0.13 }
    };
    var trackId = 'musicbox';
    var trackEnabled = true;

    function freq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

    function impulse(seconds) {
      var rate = ctx.sampleRate, len = Math.floor(rate * seconds);
      var buf = ctx.createBuffer(2, len, rate);
      for (var c = 0; c < 2; c++) {
        var d = buf.getChannelData(c);
        for (var i = 0; i < len; i++) {
          var k = i / len;
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, 2.6) * (1 - k * 0.2);
        }
      }
      return buf;
    }

    function bell(at, midi, gain, dur) {
      var g = ctx.createGain();
      var f = freq(midi);
      [[1, 1], [2.001, 0.34], [3.01, 0.12], [4.02, 0.05]].forEach(function (p) {
        var o = ctx.createOscillator();
        var og = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = f * p[0];
        og.gain.value = p[1];
        o.connect(og); og.connect(g);
        o.start(at); o.stop(at + dur + 0.1);
      });
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(gain, at + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      var out = ctx.createGain();
      out.gain.value = 1;
      g.connect(out); out.connect(master); out.connect(verb);
      return out;
    }

    function schedule() {
      var look = 0.45;
      while (next < ctx.currentTime + look) {
        var track = TRACKS[trackId] || TRACKS.musicbox;
        var bar = Math.floor(step / 8) % 4;
        var idx = step % 8;
        var chord = track.chords[bar];
        var note = chord[track.pattern[idx]];
        bell(next, note, track.gain, 1.9);
        if (idx === 0 || idx === 4) bell(next, chord[0] - 12, 0.1, 2.6);
        if (idx === 2 || idx === 6) bell(next + track.beat * 0.02, track.melody[(Math.floor(step / 8) + idx) % track.melody.length], 0.075, 2.4);
        next += track.beat / 2;
        step++;
      }
    }

    function up() {
      if (started || muted || !trackEnabled) return;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      verb = ctx.createConvolver();
      verb.buffer = impulse(2.6);
      var wet = ctx.createGain();
      wet.gain.value = 0.5;
      verb.connect(wet); wet.connect(ctx.destination);
      started = true;
      next = ctx.currentTime + 0.15;
      step = 0;
      schedule();
      timer = setInterval(schedule, 120);
      master.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 3.2);
      on = true;
    }

    function down() {
      if (!started) return;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
      on = false;
      var c = ctx;
      setTimeout(function () { clearInterval(timer); try { c.close(); } catch (e) {} }, 900);
      started = false;
    }

    function crack() {
      if (muted) return;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var c = ctx || new AC();
      var t0 = c.currentTime;
      // 蜡裂：一小段带通噪声
      var len = Math.floor(c.sampleRate * 0.28);
      var buf = c.createBuffer(1, len, c.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) {
        var k = i / len;
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, 6) * (k < 0.02 ? k / 0.02 : 1);
      }
      var src = c.createBufferSource();
      src.buffer = buf;
      var bp = c.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = 1650; bp.Q.value = 1.1;
      var g = c.createGain(); g.gain.value = 0.5;
      src.connect(bp); bp.connect(g); g.connect(c.destination);
      src.start(t0);
      // 一声很轻的木头闷响
      var o = c.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(120, t0); o.frequency.exponentialRampToValueAtTime(58, t0 + 0.18);
      var og = c.createGain();
      og.gain.setValueAtTime(0.0001, t0);
      og.gain.exponentialRampToValueAtTime(0.22, t0 + 0.01);
      og.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.3);
      o.connect(og); og.connect(c.destination);
      o.start(t0); o.stop(t0 + 0.34);
      if (!ctx) setTimeout(function () { try { c.close(); } catch (e) {} }, 800);
    }

    return {
      start: function () { if (muted || !trackEnabled) return; try { up(); } catch (e) {} },
      setTrack: function (id, enabled) {
        var nextId = TRACKS[id] ? id : 'musicbox';
        var changed = nextId !== trackId || trackEnabled !== !!enabled;
        trackId = nextId;
        trackEnabled = !!enabled;
        if (changed && started) { down(); if (trackEnabled && !muted) setTimeout(up, 80); }
      },
      stop: function () { try { down(); } catch (e) {} },
      toggle: function () {
        muted = !muted;
        try { localStorage.setItem('card_sound', muted ? '0' : '1'); } catch (e) {}
        if (muted) { this.stop(); } else { this.start(); }
        return muted;
      },
      get muted() { return muted; },
      get playing() { return on; },
      crack: crack
    };
  })();

  if (Music.muted) soundBtn.setAttribute('data-muted', '');

  soundBtn.addEventListener('click', function () {
    var m = Music.toggle();
    if (m) soundBtn.setAttribute('data-muted', ''); else soundBtn.removeAttribute('data-muted');
  });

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
    soundBtn.setAttribute('data-muted', '');
  }

  function open(quiet) {
    if (broken) return;
    broken = true;
    clearTimeout(tapTimer);
    seal.classList.add('is-broken');
    burst();
    // quiet：生成器切 tab 触发的那次不发声——用户只是换个面板，不该突然响起音乐
    if (!quiet) {
      Music.crack();
      Music.setTrack(card.musicTrack || 'musicbox', card.music !== '0');
      if (card.music !== '0') Music.start();
    }
    soundBtn.hidden = false;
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
    soundBtn.setAttribute('data-muted', '');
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

  // 从后台回来时，别让音频卡在静音
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) return;
    if (broken && !Music.muted && !Music.playing) Music.start();
  });
})();

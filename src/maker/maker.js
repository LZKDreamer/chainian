/* 生成器：表单 -> 链接 -> 二维码 / 分享图 */
(function () {
  'use strict';

  var themes = window.CARD_THEMES;
  var ART = window.MAKER_ART || {};
  var ICONS = window.MAKER_ICONS || {};
  var BASE = window.MAKER_BASE || '';
  var $ = function (s) { return document.querySelector(s); };

  Array.prototype.forEach.call(document.querySelectorAll('[data-icon]'), function (el) {
    var svg = ICONS[el.getAttribute('data-icon')];
    if (svg) el.innerHTML = svg;
  });

  var FOILS = [
    ['gold', '#d6aa5c'], ['silver', '#c8cbd2'], ['rose', '#e2a28e'],
    ['copper', '#c87a50'], ['pink', '#e480a8'], ['holo', '#ced2dc']
  ];
  var PAPERS = [
    ['white', '#f5f4f1'], ['cream', '#f1e9d9'], ['blush', '#eccac6'],
    ['sage', '#c8d4c0'], ['sky', '#c8d6e6'], ['midnight', '#2a2e40']
  ];
  var FX = [['s', '飘雪'], ['h', '爱心'], ['f', '萤火'], ['t', '流星'], ['k', '金光']];

  var LS = 'zhijian_v1';
  function load() {
    try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; }
  }
  function save(s) {
    try { localStorage.setItem(LS, JSON.stringify(s)); } catch (e) {}
  }

  var saved = load();
  var first = themes[0];
  // 底座地址由构建写进产物（build/base.txt），买家不用再填，也不再给填的地方
  var base = (BASE || saved.base || '').trim();
  var state = {
    theme: saved.theme || first.id,
    to: saved.to || '',
    msg: saved.msg || first.sample,
    from: saved.from || '',
    foil: saved.foil || '',
    paper: saved.paper || '',
    fx: saved.fx == null ? first.fx : saved.fx,
    seal: saved.seal || '',
    music: saved.music == null ? true : !!saved.music,
    musicTrack: saved.musicTrack || 'musicbox',
    base: base
  };

  var themeOf = function (id) {
    for (var i = 0; i < themes.length; i++) if (themes[i].id === id) return themes[i];
    return themes[0];
  };

  // ---------------------------------------------------------------- 渲染控件
  var elThemes = $('#themes');
  themes.forEach(function (t) {
    var b = document.createElement('button');
    b.className = 'theme';
    b.type = 'button';
    b.setAttribute('aria-pressed', t.id === state.theme ? 'true' : 'false');
    b.dataset.id = t.id;
    b.innerHTML = '<img alt="" decoding="async" src="' + (ART[t.id] || '') + '"><span>' + t.name + '</span>';
    b.addEventListener('click', function () {
      var prev = themeOf(state.theme);
      var keep = !state.msg.trim() || state.msg === prev.sample;
      state.theme = t.id;
      state.fx = t.fx;
      if (keep) state.msg = t.sample;
      if (!state.from.trim()) state.from = '';
      sync();
    });
    elThemes.appendChild(b);
  });

  var elFoils = $('#foils');
  function paintSwatches(box, list, key) {
    list.forEach(function (p) {
      var b = document.createElement('button');
      b.className = 'sw';
      b.type = 'button';
      b.style.background = 'linear-gradient(140deg, ' + p[1] + ', ' + shade(p[1]) + ')';
      b.title = p[0];
      b.setAttribute('aria-label', p[0]);
      b.dataset.v = p[0];
      b.addEventListener('click', function () {
        state[key] = state[key] === p[0] ? '' : p[0];
        sync();
      });
      box.appendChild(b);
    });
  }
  function shade(hex) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.round(((n >> 16) & 255) * 0.78), g = Math.round(((n >> 8) & 255) * 0.78), b = Math.round((n & 255) * 0.78);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  paintSwatches(elFoils, FOILS, 'foil');

  // 浅色纸会一路染到内页（左页插画的纸底 + 右手信纸），深色纸只当卡纸用，
  // 名字上就把这件事说清楚，免得买家以为"选了没反应"
  var paperNames = {
    white: '冷压水彩纸', cream: '暖米色纸', blush: '樱粉纸',
    sage: '鼠尾草绿', sky: '雾蓝纸', midnight: '深夜蓝卡纸'
  };
  var elPapers = $('#papers');
  PAPERS.forEach(function (p) {
    var b = document.createElement('button');
    var sw = document.createElement('span');
    var label = document.createElement('span');
    b.className = 'paper-choice';
    b.type = 'button';
    b.dataset.v = p[0];
    b.setAttribute('aria-pressed', 'false');
    sw.className = 'paper-choice__swatch';
    sw.style.background = 'linear-gradient(145deg, #ffffff66, transparent 58%), ' + p[1];
    label.textContent = paperNames[p[0]];
    b.appendChild(sw);
    b.appendChild(label);
    b.addEventListener('click', function () {
      state.paper = state.paper === p[0] ? '' : p[0];
      sync();
    });
    elPapers.appendChild(b);
  });

  var elFx = $('#fx');
  FX.forEach(function (f) {
    var b = document.createElement('button');
    b.className = 'chip';
    b.type = 'button';
    b.dataset.f = f[0];
    b.textContent = f[1];
    b.addEventListener('click', function () {
      var s = state.fx.split('');
      var i = s.indexOf(f[0]);
      if (i >= 0) s.splice(i, 1); else s.push(f[0]);
      state.fx = s.join('');
      sync();
    });
    elFx.appendChild(b);
  });

  var toolCopy = {
    cover: ['封面', '挑选一张画面，卡片内容会保留。'],
    paper: ['纸张', '浅色纸会一路印到内页；深夜蓝只作卡纸，内页仍是浅纸。'],
    finish: ['工艺', '设置烫金、画面氛围和火漆印。'],
    text: ['文字', '称呼、正文、落款，都会印在内页上。'],
    music: ['音乐', '选择打开信时是否播放音乐盒。']
  };
  var currentTool = 'cover';
  function setTool(name) {
    if (!toolCopy[name]) return;
    currentTool = name;
    Array.prototype.forEach.call(document.querySelectorAll('.tool'), function (b) {
      var active = b.dataset.tool === name;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
      b.setAttribute('aria-controls', 'panel-' + b.dataset.tool);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.settings-panel[data-panel]'), function (panel) {
      var active = panel.dataset.panel === name;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
    $('#panelTitle').textContent = toolCopy[name][0];
    $('#panelHint').textContent = toolCopy[name][1];
    // 标题跟着预览里的东西走：封面/工艺/音乐看的是外壳，纸张/文字看的是内页
    var coverView = name === 'cover' || name === 'finish' || name === 'music';
    $('#previewTitle').textContent = coverView ? '封面预览' : '内页预览';
    if (previewController) previewController.setMode(coverView ? 'cover' : 'inside');
  }

  Array.prototype.forEach.call(document.querySelectorAll('.tool'), function (b, index, list) {
    b.addEventListener('click', function () { setTool(b.dataset.tool); });
    b.addEventListener('keydown', function (e) {
      var next = index;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (index + 1) % list.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (index + list.length - 1) % list.length;
      else return;
      e.preventDefault();
      list[next].focus();
      setTool(list[next].dataset.tool);
    });
  });

  var stage = 'edit';
  function setStage(next) {
    stage = next === 'package' ? 'package' : 'edit';
    document.body.classList.toggle('is-packaging', stage === 'package');
    // 分享页的预览条又窄又矮（手机上只有两百来像素），收起多余浮件，
    // 统一停在合着的封面，看的是"对方收到的那张卡"。
    if (previewController) {
      if (stage === 'package') {
        previewController.setMode('cover');
        previewController.setCompact(true);
      } else {
        previewController.setCompact(false);
      }
      $('#previewStatus').textContent = stage === 'package' ? '对方收到的样子' : '实时同步';
    }
    $('#stageEdit').classList.toggle('is-current', stage === 'edit');
    $('#stagePack').classList.toggle('is-current', stage === 'package');
    if (stage === 'edit') {
      $('#stageEdit').setAttribute('aria-current', 'step');
      $('#stagePack').removeAttribute('aria-current');
      $('#nextStep').innerHTML = '去分享 <span aria-hidden="true">›</span>';
      setTool(currentTool);
    } else {
      $('#stagePack').setAttribute('aria-current', 'step');
      $('#stageEdit').removeAttribute('aria-current');
      $('#nextStep').textContent = '继续编辑';
      Array.prototype.forEach.call(document.querySelectorAll('.settings-panel[data-panel]'), function (panel) {
        var active = panel.dataset.panel === 'package';
        panel.classList.toggle('is-active', active);
        panel.hidden = !active;
      });
      $('#previewTitle').textContent = '贺卡预览';
      $('#panelTitle').textContent = '分享';
      $('#panelHint').textContent = '选一种方式，把贺卡送给对方。';
      renderDeliver();
    }
  }
  $('#stageEdit').addEventListener('click', function () { setStage('edit'); });
  $('#stagePack').addEventListener('click', function () { setStage('package'); });
  $('#nextStep').addEventListener('click', function () { setStage(stage === 'edit' ? 'package' : 'edit'); });

  // 试听：生成器里点一下就能听到旋律，写进链接的仍是收件人打开信时的音乐。
  // 不 autoplay：浏览器只允许在用户手势里启动 AudioContext。
  var audition = window.CardMusic ? window.CardMusic.create({ persist: false }) : null;
  var musicPlay = $('#musicPlay');
  var musicPlayText = $('#musicPlayText');
  var dockMusic = $('#gcMusic');

  function setMusicPlaying(on) {
    setMusicPlayButton(on);
    if (dockMusic) {
      dockMusic.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) dockMusic.removeAttribute('data-muted');
      else dockMusic.setAttribute('data-muted', '');
    }
  }

  function setMusicPlayButton(on) {
    if (!musicPlay) return;
    musicPlay.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (musicPlayText) musicPlayText.textContent = on ? '停止试听' : '试听这段旋律';
    var icon = musicPlay.querySelector('.music-play__icon');
    if (icon) icon.textContent = on ? '■' : '▶';
  }

  function stopMusicPreview() {
    if (audition) audition.stop();
    setMusicPlaying(false);
    hideSoundHint();
  }

  function startMusicPreview() {
    if (!audition) return false;
    audition.setTrack(state.musicTrack, true);
    if (!audition.start()) return false;
    setMusicPlaying(true);
    return true;
  }

  function showSoundHint() {
    if (dockMusic && state.music) dockMusic.setAttribute('data-hint', '');
  }

  function hideSoundHint() {
    if (dockMusic) dockMusic.removeAttribute('data-hint');
  }

  // 封面就绪后先试一次自动播放：浏览器允许就直接响；被拦就亮出「开启声音」，
  // 让用户补一次点击（autoplay 策略只认用户手势，不认“加载完成”）。
  function tryAutoMusic() {
    if (!audition || !state.music) return;
    audition.setTrack(state.musicTrack, true);
    audition.start();
    setTimeout(function () {
      if (audition.playing) { setMusicPlaying(true); hideSoundHint(); }
      else showSoundHint();
    }, 500);
  }

  if (audition) audition.setTrack(state.musicTrack, state.music);

  $('#music').addEventListener('click', function () {
    state.music = !state.music;
    if (!state.music) {
      stopMusicPreview();
      hideSoundHint();
    } else if (!startMusicPreview()) {
      showSoundHint();
    }
    sync();
  });

  document.querySelectorAll('[data-music-track]').forEach(function (button) {
    button.addEventListener('click', function () {
      state.musicTrack = button.dataset.musicTrack;
      if (audition && audition.playing) audition.setTrack(state.musicTrack, true);
      sync();
    });
  });

  if (musicPlay) {
    musicPlay.addEventListener('click', function () {
      if (!state.music) { toast('先打开「背景音乐」再试听'); return; }
      if (musicPlay.getAttribute('aria-pressed') === 'true') { stopMusicPreview(); return; }
      if (!startMusicPreview()) toast('这个浏览器暂时放不出声音');
      else hideSoundHint();
    });
  }

  if (dockMusic) {
    dockMusic.addEventListener('click', function () {
      if (!state.music) { state.music = true; sync(); }
      if (audition.playing) { stopMusicPreview(); return; }
      if (!startMusicPreview()) toast('这个浏览器暂时放不出声音');
      else hideSoundHint();
    });
  }

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden || !audition) return;
    // 切到后台时浏览器会挂起音频；回到前台再 resume，不主动停
    if (audition.playing) audition.resume();
  });

  ['to', 'msg', 'from', 'seal'].forEach(function (k) {
    var el = $('#' + k);
    el.value = state[k];
    el.addEventListener('input', function () {
      state[k] = el.value;
      sync();
    });
  });

  $('#sampleLink').addEventListener('click', function (e) {
    e.preventDefault();
    state.msg = themeOf(state.theme).sample;
    $('#msg').value = state.msg;
    sync();
  });

  // -------------------------------------------------------- 互动预览（引擎直接挂在本页，由 stage.js 管理）
  var previewController = null;

  // ---------------------------------------------------------------- 状态同步
  function sync() {
    var t = themeOf(state.theme);
    var defaultFoil = t.foil && t.foil.colour ? t.foil.colour : '';
    $('#themeTag').textContent = t.tag;

    document.querySelectorAll('.theme').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.id === state.theme ? 'true' : 'false');
    });
    document.querySelectorAll('#foils .sw').forEach(function (b) {
      b.setAttribute('aria-pressed', (state.foil || defaultFoil) === b.dataset.v ? 'true' : 'false');
    });
    document.querySelectorAll('#papers .paper-choice').forEach(function (b) {
      b.setAttribute('aria-pressed', (state.paper || t.paper) === b.dataset.v ? 'true' : 'false');
    });
    document.querySelectorAll('#fx .chip').forEach(function (b) {
      b.setAttribute('aria-pressed', state.fx.indexOf(b.dataset.f) >= 0 ? 'true' : 'false');
    });
    $('#music').setAttribute('aria-pressed', state.music ? 'true' : 'false');
    if (musicPlay) {
      musicPlay.disabled = !state.music;
      if (!state.music) setMusicPlaying(false);
    }
    document.querySelectorAll('[data-music-track]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.musicTrack === state.musicTrack ? 'true' : 'false');
    });
    $('#seal').placeholder = t.seal;
    $('#sealPreview').textContent = (state.seal || '').trim() || t.seal;
    var chars = state.msg.replace(/\s/g, '').length;
    $('#count').textContent = chars;

    save(state);

    if (previewController) previewController.update(card());

    renderDeliver();
  }

  // ---------------------------------------------------------------- 交付
  function card() {
    var t = themeOf(state.theme);
    return {
      theme: state.theme,
      to: state.to.trim(),
      msg: state.msg.replace(/\r/g, ''),
      from: state.from.trim(),
      seal: (state.seal || '').trim() || t.seal,
      paper: state.paper || t.paper,
      foil: state.foil || '',
      fx: state.fx,
      music: state.music ? '1' : '0',
      musicTrack: state.musicTrack
    };
  }

  function payload() { return window.CardCodec.encode(card()); }

  function url() {
    var base = (state.base || '').trim().split('#')[0];
    if (!base) return '';
    if (!/\/$/.test(base)) base += '/';
    return base + '#' + payload();
  }

  // 给验收脚本留一个只读入口：二维码那条链接就是扫出来的东西，
  // 从界面上抠不出来（链接在闭包里），所以显式暴露。
  window.__MAKER_TEST = { payload: payload, url: url, card: card };

  // ---------------------------------------------------------------- 首屏加载页
  // 3D 封面真正画出第一帧之前，制作台整体藏在加载页后面。
  // 这里只负责两件事：让等待体面，以及失败时把人留在加载页重试——
  // 绝不把「加载中 / 加载失败」放进封面预览页。
  var boot = $('#boot');
  var bootLine = $('#bootLine');
  var bootFail = $('#bootFail');
  var bootFailTitle = $('#bootFailTitle');
  var bootFailLine = $('#bootFailLine');
  var bootStart = Date.now();
  var booted = false;
  var bootTimers = [];
  var bootRetryTried = false;
  try { bootRetryTried = sessionStorage.getItem('maker_boot_retry') === '1'; } catch (e) {}

  function clearBootTimers() {
    bootTimers.forEach(function (t) { clearTimeout(t); });
    bootTimers = [];
  }

  function bootLater(fn, ms) {
    bootTimers.push(setTimeout(fn, ms));
  }

  function bootStatus(text) {
    if (!booted && bootLine && !bootLine.hidden) bootLine.textContent = text;
  }

  function bootReady() {
    if (booted) return;
    booted = true;
    clearBootTimers();
    try { sessionStorage.removeItem('maker_boot_retry'); } catch (e) {}
    bootLine.hidden = false;
    bootLine.textContent = '封面准备好了';
    // stage 的 onReady 只在首张卡入场动画落位后才会来（stage.js 等 data-intro），
    // 这里只保留加载页最短停留，避免快设备上闪一下。
    var wait = Math.max(0, 900 - (Date.now() - bootStart));
    bootLater(function () {
      boot.classList.add('is-going');
      document.body.classList.remove('is-booting');
      document.documentElement.dataset.coverReady = '1';
      var s = $('#previewStatus');
      if (s) s.textContent = stage === 'package' ? '对方收到的样子' : '实时同步';
      if (previewController) {
        previewController.setMode(currentTool === 'paper' || currentTool === 'text' ? 'inside' : 'cover');
        previewController.setCompact(stage === 'package');
        previewController.update(card());
      }
      // 封面已经就绪，再试一次自动播放；被浏览器拦下就显示「开启声音」
      setTimeout(tryAutoMusic, 320);
      // 启动页退场后再从 DOM 里拿掉，避免它继续吃合成层
      setTimeout(function () { boot.hidden = true; }, 560);
    }, wait);
  }

  function bootFailed(reason) {
    if (booted) return;
    clearBootTimers();
    document.documentElement.dataset.coverReady = 'failed';

    // 引擎脚本异常先自动换一次；超时、WebGL、图片这类原因重载要么没意义、要么会把等待翻倍，
    // 直接给「重新点亮」。
    var transient = reason === 'engine' || reason === 'exception';
    if (transient && !bootRetryTried) {
      try {
        sessionStorage.setItem('maker_boot_retry', '1');
        bootStatus('重新把封面点亮');
        setTimeout(function () { location.reload(); }, 700);
        return;
      } catch (e) {}
    }

    var copy = {
      webgl2: ['这个浏览器没有开启 3D 加速', '换用 Chrome / Safari，或在浏览器设置里开启「硬件加速」后再试。'],
      webgl: ['3D 画布没有启动', '关掉其他占用显存的页面，或换一个浏览器再试。'],
      image: ['封面图没有载入', '检查网络后重新点亮一次。'],
      timeout: ['封面还在路上', '网络或设备有点慢，重新点亮一次试试。'],
      engine: ['封面没有画出来', '重新点亮一次；如果还不行，刷新页面。'],
      exception: ['封面没有画出来', '重新点亮一次；如果还不行，刷新页面。']
    }[reason] || ['封面没有画出来', '重新点亮一次试试。'];

    boot.classList.add('is-failed');
    bootLine.hidden = true;
    bootFail.hidden = false;
    bootFailTitle.textContent = copy[0];
    bootFailLine.textContent = copy[1];
    document.body.classList.add('is-booting');
  }

  $('#bootRetry').addEventListener('click', function () {
    try { sessionStorage.removeItem('maker_boot_retry'); } catch (e) {}
    location.reload();
  });

  // 首屏三句人话：不是假进度，只告诉人还在等什么
  bootLater(function () { bootStatus('正在铺开纸面'); }, 3200);
  bootLater(function () { bootStatus('正在调整光影'); }, 8000);
  bootLater(function () { bootStatus('网络有点慢，还在准备封面'); }, 15000);

  // ---------------------------------------------------------------- 3D 舞台
  // 引擎直接挂在当前文档里，不再用 iframe + postMessage。
  // mount 会先把第一版 card-data 写进 #card-data，随后页面底部的引擎脚本才开始跑。
  function mountStage() {
    if (previewController) return;
    if (!window.PreviewStage || !window.PreviewStage.mount) {
      bootFailed('engine');
      return;
    }
    try {
      previewController = window.PreviewStage.mount({
        stage: $('#gc'),
        dataEl: $('#card-data'),
        device: $('#previewDevice'),
        getCard: card,
        onReady: bootReady,
        onFail: bootFailed,
        onState: function (state) {
          document.documentElement.dataset.previewState = state;
        }
      });
      previewController.setMode(currentTool === 'paper' || currentTool === 'text' ? 'inside' : 'cover');
      previewController.setCompact(stage === 'package');
    } catch (err) {
      if (window.console) console.error(err);
      bootFailed('exception');
    }
  }

  $('#replayPreview').addEventListener('click', function () {
    if (previewController) previewController.replay();
  });
  $('#sealReplay').addEventListener('click', function () {
    if (previewController) previewController.replay();
  });

  // 二维码只画在分享图里。这里用一张离屏画布量一下真实边长，用来说"好不好扫"，
  // 不再单独给买家一张二维码图——分享图上已经有了。
  var qrCanvas = document.createElement('canvas');
  var qrCtx = qrCanvas.getContext('2d');

  function renderQR(link) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var px = 176;
    qrCanvas.width = px * dpr;
    qrCanvas.height = px * dpr;
    qrCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    qrCtx.clearRect(0, 0, px, px);
    if (!link) return 0;
    try {
      var r = window.CardQR.paint(qrCtx, link, 0, 0, px, { ink: '#241b14', bg: 'transparent', quiet: 2 });
      return r.modules;
    } catch (e) {
      qrCtx.fillStyle = '#241b14';
      qrCtx.font = '12px sans-serif';
      qrCtx.fillText('祝福太长了', 20, 64);
      return -1;
    }
  }

  // 用容易理解的话提示二维码是否容易识别
  function densityOf(n) {
    if (n <= 53) return { lv: 0, text: '二维码很好扫' };
    if (n <= 69) return { lv: 1, text: '二维码清晰好扫' };
    if (n <= 85) return { lv: 2, text: '二维码稍密' };
    if (n <= 101) return { lv: 3, text: '二维码偏密，建议缩短祝福' };
    return { lv: 4, text: '祝福有点长，建议缩短' };
  }

  var ready = false;
  function renderDeliver() {
    var link = url();
    var c = card();
    ready = !!(link && c.to && c.msg.trim());
    $('#copy').disabled = !ready;
    $('#dlposter').disabled = !ready;
    var modules = renderQR(ready ? link : '');

    var posterPreview = $('#posterPreview');
    var posterPlaceholder = $('#posterPlaceholder');
    var posterReady = ready && stage === 'package' ? poster(posterPreview) : null;
    posterPreview.hidden = !posterReady;
    posterPlaceholder.hidden = !!posterReady;
    if (!posterReady) {
      $('#posterPlaceholderTitle').textContent = ready ? '祝福有点长，二维码放不下' : '写好收件人和祝福，就能预览分享图';
      $('#posterPlaceholderHint').textContent = ready ? '稍微缩短一些文字，就能生成分享图。' : '图里会附上打开贺卡的二维码';
    }

    var d = $('#density');
    if (!ready) {
      d.textContent = '填写祝福后预览';
      d.removeAttribute('data-lv');
    } else if (modules <= 0) {
      d.textContent = '祝福有点长，建议缩短';
      d.setAttribute('data-lv', '4');
    } else {
      var dz = densityOf(modules);
      d.textContent = dz.text;
      d.setAttribute('data-lv', String(dz.lv));
    }
  }

  // ---------------------------------------------------------------- 分享图
  function spaced(g, text, x, y, gap) {
    var total = 0, i;
    for (i = 0; i < text.length; i++) total += g.measureText(text[i]).width + gap;
    total -= gap;
    var cx = x - total / 2;
    for (i = 0; i < text.length; i++) {
      g.fillText(text[i], cx, y);
      cx += g.measureText(text[i]).width + gap;
    }
  }

  function poster(target) {
    var c = card();
    var link = url();
    if (!link) return null;
    var W = 1080, H = 1440;
    var cv = target || document.createElement('canvas');
    cv.width = W; cv.height = H;
    var g = cv.getContext('2d');

    // 纸
    var bg = g.createLinearGradient(0, 0, W * 0.4, H);
    bg.addColorStop(0, '#fbf7ee');
    bg.addColorStop(0.55, '#f7f1e4');
    bg.addColorStop(1, '#f1e8d6');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // 边线
    g.strokeStyle = 'rgba(168,133,63,.42)';
    g.lineWidth = 1.4;
    g.strokeRect(54, 54, W - 108, H - 108);
    g.strokeStyle = 'rgba(168,133,63,.18)';
    g.lineWidth = 1;
    g.strokeRect(66, 66, W - 132, H - 132);

    g.textAlign = 'center';
    g.textBaseline = 'middle';

    // 标题
    g.fillStyle = 'rgba(36,27,20,.5)';
    g.font = '400 26px "Kaiti SC","STKaiti","KaiTi",serif';
    spaced(g, '有 人 给 你 写 了 一 封 信', W / 2, 176, 2);

    g.fillStyle = '#241b14';
    var name = c.to || '你';
    var size = name.length > 4 ? 78 : 96;
    g.font = '400 ' + size + 'px "Kaiti SC","STKaiti","KaiTi",serif';
    g.fillText('致 ' + name, W / 2, 268);

    // 火漆样式的小圆点
    g.beginPath();
    g.arc(W / 2, 352, 13, 0, Math.PI * 2);
    g.fillStyle = '#8f2f24';
    g.fill();

    // 二维码
    var qs = 520;
    var qx = (W - qs) / 2, qy = 424;
    g.fillStyle = '#fdfaf3';
    g.fillRect(qx - 34, qy - 34, qs + 68, qs + 68);
    g.strokeStyle = 'rgba(36,27,20,.07)';
    g.lineWidth = 2;
    g.strokeRect(qx - 34, qy - 34, qs + 68, qs + 68);
    try {
      window.CardQR.paint(g, link, qx, qy, qs, { ink: '#241b14', bg: '#fdfaf3', quiet: 2 });
    } catch (e) {
      return null;
    }

    // 说明
    g.fillStyle = 'rgba(36,27,20,.62)';
    g.font = '400 27px -apple-system,"PingFang SC","Microsoft YaHei",sans-serif';
    g.fillText('长按识别二维码，拆开这封信', W / 2, qy + qs + 118);

    g.fillStyle = 'rgba(36,27,20,.34)';
    g.font = '400 21px "Kaiti SC","STKaiti","KaiTi",serif';
    spaced(g, '拆 念 · 一 封 会 拆 开 的 信', W / 2, H - 108, 1);

    return cv;
  }

  // ---------------------------------------------------------------- 交互
  var toastEl = $('#toast');
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2000);
  }

  function download(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1200);
  }

  function stamp() {
    var d = new Date();
    var p = function (n) { return n < 10 ? '0' + n : '' + n; };
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
  }

  function safeName() {
    var n = card().to || card().from || 'card';
    return n.replace(/[\\/:*?"<>|\s]/g, '').slice(0, 8);
  }

  $('#copy').addEventListener('click', function () {
    var link = url();
    if (!link) return;
    var done = function () { toast('链接已复制，发给对方就好'); };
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
      try { document.execCommand('copy'); done(); } catch (e) { toast('链接没能复制成功，请重试'); }
      ta.remove();
    }
  });

  // ---------------------------------------------------------------- 分享图
  // 按钮只做「保存分享图」：先把成图给出来，再按设备给保存路径。
  // 桌面端永远不调 navigator.share —— 它只会弹出系统分享面板，存不了文件。
  var shareDialog = $('#share');
  var shareImg = $('#shareImg');
  var shareState = $('#shareState');
  var shareHint = $('#shareHint');
  var shareSave = $('#shareSave');
  var shareNative = $('#shareNative');
  var shareCopyImg = $('#shareCopyImg');
  var shareClose = $('#shareClose');
  var shareFile = null;
  var shareToken = 0;
  var shareReturnFocus = null;

  // 以主指针类型判断手机/平板；Windows 触屏本仍按桌面处理，
  // 避免再弹出 Windows 系统分享面板。系统分享只是手机上的增强入口。
  function isMobileUI() {
    var coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    return coarse && !/Windows NT/i.test(navigator.userAgent || '');
  }

  function buildShareImage(cv, done) {
    var token = ++shareToken;
    var name = '贺卡分享图-' + safeName() + '-' + stamp() + '.png';
    cv.toBlob(function (blob) {
      if (token !== shareToken) return;
      if (!blob) return done(null);
      var reader = new FileReader();
      reader.onload = function () {
        if (token !== shareToken) return;
        var file = null;
        try { file = new File([blob], name, { type: 'image/png' }); } catch (e) {}
        done({ blob: blob, file: file, name: name, src: reader.result });
      };
      reader.onerror = function () { done(null); };
      reader.readAsDataURL(blob);
    }, 'image/png');
  }

  function openShare() {
    var cv = poster();
    if (!cv) { toast('祝福有点长，暂时生成不了分享图'); return; }
    shareReturnFocus = document.activeElement;
    shareFile = null;
    shareImg.hidden = true;
    shareImg.removeAttribute('src');
    shareState.hidden = false;
    shareState.textContent = '正在生成分享图…';
    shareSave.disabled = true;
    shareNative.hidden = true;
    shareCopyImg.hidden = true;
    shareHint.textContent = isMobileUI() ? '长按图片 → 保存到相册' : '右键图片 → 图片另存为';
    shareDialog.hidden = false;
    document.body.classList.add('is-sharing');
    shareClose.focus();

    buildShareImage(cv, function (res) {
      if (!res) {
        shareState.textContent = '分享图没有生成出来';
        shareHint.textContent = '回到编辑页，把祝福缩短一点再试。';
        return;
      }
      if (shareDialog.hidden) return;
      shareFile = res;
      shareImg.src = res.src;
      shareImg.hidden = false;
      shareState.hidden = true;
      shareSave.disabled = false;

      var nativeOK = false;
      if (res.file && isMobileUI() && navigator.share && navigator.canShare) {
        try { nativeOK = navigator.canShare({ files: [res.file] }); } catch (e) {}
      }
      shareNative.hidden = !nativeOK;

      // 复制图片给桌面用：可以直接粘贴到聊天窗口或网页后台
      var copyOK = !isMobileUI() && !!(navigator.clipboard && navigator.clipboard.write && window.ClipboardItem);
      shareCopyImg.hidden = !copyOK;
    });
  }

  function closeShare() {
    if (shareDialog.hidden) return;
    shareDialog.hidden = true;
    shareToken += 1;
    shareFile = null;
    shareImg.removeAttribute('src');
    document.body.classList.remove('is-sharing');
    if (shareReturnFocus && shareReturnFocus.focus) shareReturnFocus.focus();
    shareReturnFocus = null;
  }

  $('#dlposter').addEventListener('click', openShare);
  shareClose.addEventListener('click', closeShare);
  shareDialog.addEventListener('click', function (e) {
    if (e.target === shareDialog) closeShare();
  });

  document.addEventListener('keydown', function (e) {
    if (shareDialog.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeShare(); return; }
    if (e.key !== 'Tab') return;
    var items = Array.prototype.filter.call(shareDialog.querySelectorAll('button'), function (b) {
      return !b.disabled && !b.hidden;
    });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  shareSave.addEventListener('click', function () {
    if (!shareFile) return;
    download(shareFile.blob, shareFile.name);
    toast(isMobileUI() ? '已下载；没找到的话，长按图片保存' : '已保存到下载文件夹');
  });

  // 系统分享只作为手机上的增强入口：File 已提前生成，点击时同步调用，
  // 不会像以前那样在 toBlob 回调里丢掉用户手势。
  shareNative.addEventListener('click', function () {
    if (!shareFile || !shareFile.file || !navigator.share) return;
    navigator.share({
      files: [shareFile.file],
      title: '给你的一封信',
      text: '长按图片里的二维码，打开贺卡。'
    }).then(function () {
      toast('已打开系统分享');
    }, function (e) {
      if (!e || e.name !== 'AbortError') toast('系统分享没打开，长按图片保存');
    });
  });

  shareCopyImg.addEventListener('click', function () {
    if (!shareFile || !navigator.clipboard) return;
    try {
      navigator.clipboard.write([new ClipboardItem({ 'image/png': shareFile.blob })]).then(function () {
        toast('图片已复制，去粘贴吧');
      }, function () {
        toast('没复制成功，请直接下载');
      });
    } catch (e) {
      toast('没复制成功，请直接下载');
    }
  });

  // ---------------------------------------------------------------- 启动
  setTool('cover');
  setStage('edit');
  sync();
  // 必须在页面底部的引擎脚本之前跑：mount 会把第一版 card-data 写进去
  mountStage();

})();

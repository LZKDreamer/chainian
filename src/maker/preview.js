/* 制作器的封面预览：独立装载真实播放器，并将编辑中的卡片同步进去。
 *
 * 这里最重要的原则：**预览失败不能拖垮制作台**。
 * 打开 maker.html 时先由 maker.js 画出静态封面（本地缩略图 / 预览图），
 * 3D 预览在后台接上；接不上就停在静态封面，编辑和分享照常可用。
 *
 * 3D 就绪有三种信号，任意一种成立都算：
 *   1. 播放器 postMessage 的 preview-status（新引擎带 previewId）
 *   2. 同源 iframe 里的 .gc[data-ready]（引擎的 onReady）
 *   3. iframe 里的 window.__GC_STAGE（兜底，防止消息丢/旧引擎）
 * 旧引擎不会带 previewId，所以不能只认消息——线上 engine.js 有缓存，
 * 新旧版本混跑时必须兼容（见 HANDOFF §6.22）。
 */
(function () {
  'use strict';

  var WATCHDOG_MS = 12000;   // 超过这个时间还没就绪，先亮静态封面（3D 之后好了还能接上）
  var PROBE_EVERY_MS = 300;  // 同源探针间隔
  var PROBE_GIVE_UP_MS = 60000;
  var EMPTY_LOAD_GRACE_MS = 1800; // iframe 载入了，但里面没有 .gc（404 / 旧页）——给一点缓冲再降级
  // 播放器里的卡片有一段 1.15s 的入场（0.62 → 1），太早淡入会看见「一张大静态图 + 一张小立体卡」。
  // 等它长到接近最终大小再交接，静态封面和 3D 的尺寸、位置才对得上。
  var LIVE_REVEAL_DELAY = 520;

  var REASON_TEXT = {
    unsupported: '立体预览不可用，已显示静态封面',
    slow: '立体预览较慢，已先显示静态封面',
    load: '立体预览未载入，已显示静态封面'
  };

  function mount(options) {
    var frame = options.frame;
    var device = options.device;
    var loading = options.loading;
    var loadingText = options.loadingText;
    var notice = options.notice;
    var noticeText = options.noticeText;
    var status = options.status;
    var getCard = options.getCard;
    var getPayload = options.getPayload;

    var version = 0;
    var activeId = '';
    var ready = false;
    var staticMode = false;
    var watchdog = null;
    var probeTimer = null;
    var probeStarted = 0;
    var emptyTimer = null;
    var updateTimer = null;
    var revealTimer = null;
    var currentRitual = false;
    var lastCard = getCard();
    var previewMode = 'cover';
    var compact = false;

    function setStatus(text) {
      if (status && status.textContent !== text) status.textContent = text;
    }

    function statusText() {
      return compact ? '对方收到的样子' : '实时同步';
    }

    function setState(state) {
      if (device) device.dataset.previewState = state;
      if (options.onState) options.onState(state);
    }

    function clearLoadTimers() {
      clearTimeout(watchdog);
      clearTimeout(emptyTimer);
      watchdog = null;
      emptyTimer = null;
    }

    function stopProbe() {
      clearInterval(probeTimer);
      probeTimer = null;
    }

    function sendState() {
      if (!ready) return;
      post({ type: 'zhijian:card-update', card: lastCard });
      post({ type: 'zhijian:preview-view', mode: previewMode, compact: compact });
    }

    function post(message) {
      if (!ready || !frame.contentWindow) return;
      try { frame.contentWindow.postMessage(message, '*'); } catch (e) {}
    }

    function revealLive() {
      clearTimeout(revealTimer);
      revealTimer = null;
      if (!ready) return;
      if (device) {
        device.classList.remove('is-static', 'is-loading');
        device.classList.add('is-live');
      }
      setState('live');
      setStatus(statusText());
      if (options.onLive) options.onLive();
    }

    function showLive() {
      if (ready) return;
      ready = true;
      staticMode = false;
      clearLoadTimers();
      stopProbe();
      clearTimeout(emptyTimer);
      emptyTimer = null;
      if (loading) loading.hidden = true;
      if (notice) notice.hidden = true;
      if (device) device.classList.remove('is-static', 'is-loading');
      sendState();
      // 开场仪式（重播拆信）要立刻看见信封；普通封面等到卡片入场快结束时再交接。
      if (currentRitual) {
        revealLive();
      } else {
        clearTimeout(revealTimer);
        revealTimer = setTimeout(revealLive, LIVE_REVEAL_DELAY);
      }
    }

    function showStatic(reason) {
      if (ready) return;
      staticMode = true;
      ready = false;
      clearTimeout(revealTimer);
      revealTimer = null;
      clearLoadTimers();
      stopProbe();
      if (loading) loading.hidden = true;
      if (device) {
        device.classList.remove('is-live', 'is-loading');
        device.classList.add('is-static');
      }
      if (notice) {
        notice.hidden = false;
        notice.dataset.reason = reason || 'load';
      }
      if (noticeText) noticeText.textContent = REASON_TEXT[reason] || REASON_TEXT.load;
      setState('static');
      setStatus('静态封面');
      if (options.onStatic) options.onStatic(reason);
    }

    // 同源 iframe 里现在这份文档，是不是这一轮 reload 装载的？
    // 过期的旧文档不能把新一轮启动状态改掉。
    function docInfo() {
      var win;
      var doc;
      try {
        win = frame.contentWindow;
        doc = frame.contentDocument;
      } catch (e) {
        return null;
      }
      if (!win || !doc) return null;
      var href = '';
      var id = '';
      try { href = win.location.href; } catch (e) {}
      try { id = String(win.__MAKER_PREVIEW_ID || ''); } catch (e) {}
      return { win: win, doc: doc, href: href, id: id };
    }

    function isCurrent(info) {
      if (!info) return false;
      if (info.id) return info.id === activeId;
      if (info.href === 'about:srcdoc') return false;
      // 旧播放器没有 __MAKER_PREVIEW_ID 时，用 URL 上的 v= 认这一轮
      try {
        return new RegExp('[?&]v=' + version + '(?:&|#|$)').test(info.href);
      } catch (e) {
        return false;
      }
    }

    function probe() {
      var info = docInfo();
      if (!info || !isCurrent(info)) return '';
      var root = info.doc.querySelector('.gc');
      if (!root) return '';
      if (root.hasAttribute('data-failed')) return 'failed';
      if (root.hasAttribute('data-ready')) return 'ready';
      try {
        if (info.win.__GC_STAGE) return 'ready';
      } catch (e) {}
      return '';
    }

    function evaluate() {
      var state = probe();
      if (state === 'ready') showLive();
      else if (state === 'failed') showStatic('unsupported');
      return state;
    }

    function scheduleEmptyCheck() {
      clearTimeout(emptyTimer);
      emptyTimer = setTimeout(function () {
        if (ready) return;
        var info = docInfo();
        if (!info || !isCurrent(info)) return;
        if (info.doc.readyState !== 'complete') return;
        if (!info.doc.querySelector('.gc')) showStatic('load');
      }, EMPTY_LOAD_GRACE_MS);
    }

    function startProbe() {
      stopProbe();
      probeStarted = Date.now();
      probeTimer = setInterval(function () {
        if (ready) { stopProbe(); return; }
        if (Date.now() - probeStarted > PROBE_GIVE_UP_MS) { stopProbe(); return; }
        evaluate();
      }, PROBE_EVERY_MS);
    }

    function reload(flags) {
      var ritual = !!(flags && flags.ritual);
      var v = ++version;
      activeId = String(v);
      currentRitual = ritual;
      ready = false;
      staticMode = false;
      clearTimeout(revealTimer);
      revealTimer = null;
      clearLoadTimers();
      stopProbe();
      if (loading) {
        loading.hidden = !ritual;
        if (loadingText) loadingText.textContent = ritual ? '正在重新装封' : '正在准备立体预览';
      }
      if (notice) notice.hidden = true;
      if (device) {
        device.classList.remove('is-live', 'is-static');
        device.classList.add('is-loading');
      }
      setState('loading');
      setStatus(ritual ? '正在重新装封' : '正在准备立体预览');
      // 12 秒还没好就先亮静态封面，但探针继续跑，3D 晚到还能接上。
      watchdog = setTimeout(function () {
        if (v !== version || ready) return;
        showStatic('slow');
        startProbe();
      }, WATCHDOG_MS);

      // 线上那份制作台不内嵌播放器：预览直接指向同源的真播放器页面，引擎、字体、封面都能
      // 走 HTTP 缓存（离线单文件没有这条件，只能走下面的 srcdoc）。
      if (window.MAKER_EMBED_URL) {
        frame.removeAttribute('srcdoc');
        frame.src = window.MAKER_EMBED_URL + '?embed=1' + (compact ? '&compact=1' : '') +
          (ritual ? '&ritual=1' : '') + '&v=' + version +
          '&previewId=' + encodeURIComponent(activeId) + '#' + getPayload();
      } else {
        var source = window.PLAYER_SRC;
        var head = source && /<head\b[^>]*>/i.exec(source);
        if (!head) {
          showStatic('load');
          return;
        }
        var cardHash = '#' + getPayload();
        var boot = 'window.__CARD_PAYLOAD_HASH=' + JSON.stringify(cardHash).replace(/<\//g, '<\\/') +
          ';window.__EMBED=1;window.__EMBED_COMPACT=' + (compact ? 1 : 0) +
          ';window.__EMBED_RITUAL=' + (ritual ? 1 : 0) +
          ';window.__MAKER_PREVIEW_ID=' + JSON.stringify(activeId) + ';';
        var bootstrap = '<script>' + boot + '<\/script>';
        var insertAt = head.index + head[0].length;
        source = source.slice(0, insertAt) + bootstrap + source.slice(insertAt);
        frame.removeAttribute('src');
        frame.srcdoc = source;
      }

      startProbe();
    }

    function update(card) {
      lastCard = card || getCard();
      clearTimeout(updateTimer);
      updateTimer = setTimeout(sendState, 120);
    }

    function setMode(mode) {
      previewMode = mode === 'inside' ? 'inside' : 'cover';
      if (ready) post({ type: 'zhijian:preview-view', mode: previewMode, compact: compact });
    }

    function setCompact(next) {
      compact = !!next;
      if (ready) {
        setStatus(statusText());
        post({ type: 'zhijian:preview-view', mode: previewMode, compact: compact });
      }
    }

    // 旧引擎只发 status、不带 previewId；靠同源探针确认它确实是当前这份文档再认。
    window.addEventListener('message', function (event) {
      if (event.source !== frame.contentWindow || !event.data || event.data.type !== 'zhijian:preview-status') return;
      var id = event.data.previewId == null ? '' : String(event.data.previewId);
      if (id && id !== activeId) return;
      if (!isCurrent(docInfo())) return;
      evaluate();
    });

    frame.addEventListener('load', function () {
      if (!version) return;
      // 引擎可能比 load 晚一点挂载，先探一次，再给一段空文档的缓冲
      setTimeout(function () {
        if (String(version) !== activeId) return;
        if (!evaluate()) scheduleEmptyCheck();
      }, 0);
    });

    document.querySelector('#replayPreview').addEventListener('click', function () { reload({ ritual: true }); });
    document.querySelector('#sealReplay').addEventListener('click', function () { reload({ ritual: true }); });
    document.querySelector('#retryPreview').addEventListener('click', function () {
      reload();
      if (options.onRetry) options.onRetry();
    });

    reload();
    return {
      update: update,
      reload: reload,
      setMode: setMode,
      setCompact: setCompact,
      isReady: function () { return ready; },
      isStatic: function () { return staticMode; }
    };
  }

  window.LivePreview = { mount: mount };
})();

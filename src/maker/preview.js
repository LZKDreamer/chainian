/* 制作器的封面预览：独立装载真实播放器，并将编辑中的卡片同步进去。 */
(function () {
  'use strict';

  function mount(options) {
    var frame = options.frame;
    var loading = options.loading;
    var error = options.error;
    var status = options.status;
    var deadline = null;
    var slowTimer = null;
    var updateTimer = null;
    var loadVersion = 0;
    var activePreviewId = '';
    var ready = false;
    var lastCard = options.getCard();

    var SLOW_AFTER_MS = 12000;
    var FAIL_AFTER_MS = 45000;

    function clearLoadTimers() {
      clearTimeout(slowTimer);
      clearTimeout(deadline);
      slowTimer = null;
      deadline = null;
    }

    function setStatus(text) {
      status.textContent = text;
    }

    // 分享页不是"正在同步编辑"，而是"对方会收到什么"，文案跟着场景换
    function statusText() {
      return compact ? '对方收到的样子' : '实时同步';
    }

    function showReady(previewId) {
      if (String(previewId || '') !== activePreviewId) return;
      ready = true;
      clearLoadTimers();
      loading.hidden = true;
      error.hidden = true;
      setStatus(statusText());
      sendState();
      if (options.onReady) options.onReady();
    }

    function showError(previewId) {
      if (String(previewId || '') !== activePreviewId || ready) return;
      ready = false;
      clearLoadTimers();
      loading.hidden = true;
      error.hidden = false;
      setStatus('等待重试');
      // 首屏失败由启动页收口（maker.js），这里只管重载按钮那条路
      if (options.onError) options.onError();
    }

    function post(message) {
      if (!ready || !frame.contentWindow) return;
      try {
        frame.contentWindow.postMessage(message, '*');
      } catch (e) {}
    }

    // 封面 / 内页：决定卡片是合着还是摊开
    var previewMode = 'cover';
    // 分享页底部的预览条只有两百来像素高，装不下火漆信封也放不下卡片操作栏。
    // 打开这个开关，播放器会直接亮出卡片，并收起底部工具栏与提示。
    var compact = false;

    function sendState() {
      post({ type: 'zhijian:card-update', card: lastCard });
      post({ type: 'zhijian:preview-view', mode: previewMode, compact: compact });
    }

    function setMode(mode) {
      previewMode = mode === 'inside' ? 'inside' : 'cover';
      post({ type: 'zhijian:preview-view', mode: previewMode, compact: compact });
    }

    function setCompact(next) {
      compact = !!next;
      if (ready) setStatus(statusText());
      post({ type: 'zhijian:preview-view', mode: previewMode, compact: compact });
    }

    // ritual：演一遍真实的拆火漆开场。平时（封面预览）不演——编辑时看的是卡，不是信封；
    // 想看仪式就点「重播开场」或工艺面板里那个「播放真实拆信效果」。
    function reload(flags) {
      var ritual = !!(flags && flags.ritual);
      var version = ++loadVersion;
      activePreviewId = String(version);
      ready = false;
      loading.hidden = false;
      error.hidden = true;
      setStatus(ritual ? '正在装封' : '正在准备');
      clearLoadTimers();
      slowTimer = setTimeout(function () {
        if (version !== loadVersion || ready) return;
        if (options.onSlow) options.onSlow();
      }, SLOW_AFTER_MS);
      deadline = setTimeout(function () {
        if (version === loadVersion && !ready) showError(activePreviewId);
      }, FAIL_AFTER_MS);

      frame.onload = function () {
        if (version !== loadVersion) return;
      };

      // 线上那份制作台不内嵌播放器：预览直接指向同源的真播放器页面，引擎、字体、封面都能
      // 走 HTTP 缓存（离线单文件没有这条件，只能走下面的 srcdoc）。
      if (window.MAKER_EMBED_URL) {
        frame.removeAttribute('srcdoc');
        frame.src = window.MAKER_EMBED_URL + '?embed=1' + (compact ? '&compact=1' : '') +
          (ritual ? '&ritual=1' : '') + '&v=' + version + '&previewId=' + encodeURIComponent(activePreviewId) + '#' + options.getPayload();
        return;
      }

      var source = window.PLAYER_SRC;
      if (!source) {
        showError();
        return;
      }

      var head = /<head\b[^>]*>/i.exec(source);
      if (!head) {
        showError();
        return;
      }
      var cardHash = '#' + options.getPayload();
      var boot = 'window.__CARD_PAYLOAD_HASH=' + JSON.stringify(cardHash).replace(/<\//g, '<\\/') +
        ';window.__EMBED=1;window.__EMBED_COMPACT=' + (compact ? 1 : 0) +
        ';window.__EMBED_RITUAL=' + (ritual ? 1 : 0) +
        ';window.__MAKER_PREVIEW_ID=' + JSON.stringify(activePreviewId) + ';';
      var bootstrap = '<script>' + boot + '<\/script>';
      var insertAt = head.index + head[0].length;
      source = source.slice(0, insertAt) + bootstrap + source.slice(insertAt);
      frame.removeAttribute('src');
      frame.srcdoc = source;
    }

    function update(card) {
      lastCard = card || options.getCard();
      clearTimeout(updateTimer);
      updateTimer = setTimeout(sendState, 140);
    }

    window.addEventListener('message', function (event) {
      if (event.source !== frame.contentWindow || !event.data || event.data.type !== 'zhijian:preview-status') return;
      if (String(event.data.previewId || '') !== activePreviewId) return;
      if (event.data.status === 'ready') showReady(activePreviewId);
      else if (event.data.status === 'failed') showError(activePreviewId);
    });

    var playRitual = function () { reload({ ritual: true }); };
    document.querySelector('#replayPreview').addEventListener('click', playRitual);
    document.querySelector('#sealReplay').addEventListener('click', playRitual);
    document.querySelector('#retryPreview').addEventListener('click', function () { reload(); });

    reload();
    return { update: update, reload: reload, setMode: setMode, setCompact: setCompact };
  }

  window.LivePreview = { mount: mount };
})();

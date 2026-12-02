/* 制作台的 3D 舞台控制器。
 *
 * 和旧版最大的区别：不再用 iframe 装一份播放器，而是把引擎直接挂在本页。
 * 这样就没有「第二个文档 + postMessage 握手 + iframe 内再建一个 WebGL 上下文」这些失败点，
 * 首屏只需要等这一份 3D 舞台的首帧。
 */
(function () {
  'use strict';

  var READY_TIMEOUT = 45000;
  var POLL_MS = 80;

  // 引擎（three r185）要 WebGL2。这里只做构造器探测，不提前建上下文：
  // 建了再丢会多一次 GPU 上下文创建/销毁，反而可能影响紧接着的引擎初始化。
  function supportsWebGL2() {
    return typeof window.WebGL2RenderingContext !== 'undefined';
  }

  function mount(options) {
    var stageRoot = options.stage;
    var dataEl = options.dataEl;
    var getCard = options.getCard;
    var onReady = options.onReady;
    var onFail = options.onFail;
    var onState = options.onState;

    var lastCard = getCard();
    var ready = false;
    var failed = false;
    var pending = null;
    var mode = 'cover';
    var compact = false;
    var pollTimer = null;
    var timeoutTimer = null;
    var updateTimer = null;
    var startedAt = 0;

    // 引擎在 mount 时读这个：预览里卡片长边 560 就够，像素比、MSAA 也降一档。
    window.__GC_PERF = Object.assign({}, window.__GC_PERF, {
      long: 560,
      dprCap: 1.5,
      samples: 2,
      cardScale: 1.26
    });

    function state(next) {
      if (options.device) options.device.dataset.previewState = next;
      if (onState) onState(next);
    }

    function dataOf(card) {
      var prepared = window.CardData && window.CardData.prepare(card, { embedded: true });
      return prepared ? prepared.data : null;
    }

    function writeData(data) {
      if (!dataEl || !data) return;
      dataEl.textContent = JSON.stringify(data).replace(/<\/script/gi, '<\\/script');
    }

    function publish() {
      var data = dataOf(lastCard);
      if (!data) return;
      if (ready && window.__GC_STAGE && window.__GC_STAGE.updateCard) {
        window.__GC_STAGE.updateCard(data);
      } else {
        // 引擎还没挂上：把最新数据写进 card-data，引擎起来时会读到
        pending = data;
        writeData(data);
      }
    }

    function applyPending() {
      if (pending && window.__GC_STAGE && window.__GC_STAGE.updateCard) {
        var data = pending;
        pending = null;
        window.__GC_STAGE.updateCard(data);
      }
      if (window.__GC_STAGE && window.__GC_STAGE.setOpen) {
        window.__GC_STAGE.setOpen(mode === 'inside');
      }
    }

    function fail(reason) {
      if (failed || ready) return;
      failed = true;
      clearTimers();
      document.documentElement.dataset.stageReady = 'failed';
      state('failed');
      if (onFail) onFail(reason || 'engine');
    }

    function succeed() {
      if (ready || failed) return;
      var root = stageRoot || document.querySelector('.gc');
      // data-ready 只代表纹理和舞台建好了；data-intro 才代表第一张卡的开场动画落位。
      // 慢设备上主线程被首帧编译堵住时，这两个时刻会差好几秒——必须等后者。
      if (root && !root.hasAttribute('data-intro')) return;
      ready = true;
      clearTimers();
      document.documentElement.dataset.stageReady = '1';
      state('ready');
      applyPending();
      // 再等两帧，确保最后一帧已经交给合成器
      var done = function () { if (onReady) onReady(); };
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(function () { window.requestAnimationFrame(done); });
      } else {
        setTimeout(done, 60);
      }
    }

    function probe() {
      var root = stageRoot || document.querySelector('.gc');
      if (!root) return null;
      if (root.hasAttribute('data-failed')) return 'failed';
      if (root.hasAttribute('data-ready') && window.__GC_STAGE) {
        return root.hasAttribute('data-intro') ? 'ready' : 'intro';
      }
      // 极少数情况下 onReady 先于 __GC_STAGE 赋值：有 stage 就够，但仍要等入场
      if (window.__GC_STAGE) return root.hasAttribute('data-intro') ? 'ready' : 'intro';
      return null;
    }

    function check() {
      var result = probe();
      if (result === 'ready') succeed();
      else if (result === 'failed') {
        var root = stageRoot || document.querySelector('.gc');
        fail((root && root.getAttribute('data-failed')) || 'webgl');
      }
    }

    function clearTimers() {
      clearInterval(pollTimer);
      clearTimeout(timeoutTimer);
      pollTimer = null;
      timeoutTimer = null;
    }

    function start() {
      startedAt = Date.now();
      state('loading');
      if (!supportsWebGL2()) {
        fail('webgl2');
        return;
      }

      var initial = dataOf(lastCard);
      if (initial) writeData(initial);

      window.addEventListener('zhijian:stage-ready', function () { succeed(); });
      window.addEventListener('zhijian:stage-failed', function (e) {
        fail((e && e.detail && e.detail.reason) || 'engine');
      });

      check();
      if (!ready && !failed) {
        pollTimer = setInterval(function () {
          check();
          // 兜底：页面级的引擎事件万一丢了，30 秒后仍然要收口
          if (!ready && !failed && Date.now() - startedAt > (window.__MAKER_STAGE_TIMEOUT_MS || READY_TIMEOUT)) fail('timeout');
        }, POLL_MS);
      }
    }

    function update(card) {
      lastCard = card || getCard();
      clearTimeout(updateTimer);
      updateTimer = setTimeout(publish, 90);
    }

    function setMode(next) {
      mode = next === 'inside' ? 'inside' : 'cover';
      if (ready && window.__GC_STAGE && window.__GC_STAGE.setOpen) {
        window.__GC_STAGE.setOpen(mode === 'inside');
      }
    }

    function setCompact(next) {
      compact = !!next;
      if (options.device) options.device.classList.toggle('is-compact', compact);
    }

    // 重播：把卡片合上再翻开，不重载引擎、不重跑 WebGL
    function replay() {
      if (!ready || !window.__GC_STAGE) return;
      window.__GC_STAGE.setOpen(false);
      setTimeout(function () {
        if (window.__GC_STAGE) window.__GC_STAGE.setOpen(true);
      }, 320);
    }

    start();

    return {
      update: update,
      setMode: setMode,
      setCompact: setCompact,
      replay: replay,
      isReady: function () { return ready; },
      isFailed: function () { return failed; }
    };
  }

  window.PreviewStage = { mount: mount, supportsWebGL2: supportsWebGL2 };
})();

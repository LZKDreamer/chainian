/* 音乐盒：播放器与生成器共用，浏览器即时合成，不加载音频文件。
 *
 *   var music = window.CardMusic.create();            // 收件人页面，记住静音偏好
 *   var music = window.CardMusic.create({ persist: false }); // 生成器试听，不写偏好
 *
 * 自动播放限制：AudioContext 只能在用户手势里启动。open() / 试听按钮都是点击触发的，
 * 这里再对 suspended 状态做一次 resume 兜底，避免 iOS 上「点了火漆却没有声音」。
 */
(function (root) {
  'use strict';

  var TRACKS = {
    musicbox: { chords: [[60,64,67,72],[59,62,67,71],[57,60,64,69],[57,60,65,69]], pattern: [0,2,3,1,2,0,1,3], melody: [79,76,81,84,79,76,74,76], beat: 0.82, gain: 0.16 },
    starlight: { chords: [[57,60,64,69],[53,57,60,65],[55,59,62,67],[52,55,59,64]], pattern: [0,2,1,3,2,1,0,2], melody: [76,72,79,81,76,74,72,69], beat: 1.02, gain: 0.12 },
    celebrate: { chords: [[60,64,67,72],[55,59,62,67],[57,60,64,69],[53,57,60,65]], pattern: [0,1,2,3,2,1,3,2], melody: [84,81,79,76,79,81,84,86], beat: 0.64, gain: 0.13 }
  };

  function create(opts) {
    opts = opts || {};
    var persist = opts.persist !== false;
    var ctx = null, master = null, verb = null, dest = null;
    var on = false, started = false, begun = false;
    var timer = null, next = 0, step = 0;
    var muted = false;
    if (persist) { try { muted = localStorage.getItem('card_sound') === '0'; } catch (e) {} }

    var trackId = opts.track && TRACKS[opts.track] ? opts.track : 'musicbox';
    var trackEnabled = opts.enabled !== false;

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
      if (!ctx || !started) return;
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

    // 真正开始排音符：放在 resume 之后，避免页面被 3D 编译卡住时把几十秒的音一次性补出来
    function go() {
      if (!started || begun || !ctx) return;
      if (ctx.state !== 'running') return;
      begun = true;
      next = ctx.currentTime + 0.15;
      step = 0;
      schedule();
      timer = setInterval(schedule, 120);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 3.2);
      on = true;
    }

    function up() {
      if (started || muted || !trackEnabled) return false;
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return false;
      try { ctx = new AC(); } catch (e) { return false; }
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      verb = ctx.createConvolver();
      verb.buffer = impulse(2.6);
      var wet = ctx.createGain();
      wet.gain.value = 0.5;
      verb.connect(wet); wet.connect(ctx.destination);
      started = true;
      begun = false;
      if (ctx.state === 'suspended' && ctx.resume) {
        var p = ctx.resume();
        if (p && p.then) p.then(function () { if (ctx && ctx.state === 'running') go(); }, function () {});
        else if (ctx.state === 'running') go();
      } else {
        go();
      }
      return true;
    }

    function down() {
      if (!started) return;
      on = false;
      var c = ctx;
      started = false;
      begun = false;
      ctx = null;
      try {
        master.gain.cancelScheduledValues(c.currentTime);
        master.gain.setTargetAtTime(0.0001, c.currentTime, 0.25);
      } catch (e) {}
      setTimeout(function () {
        clearInterval(timer);
        timer = null;
        try { c.close(); } catch (e) {}
      }, 900);
    }

    function crack() {
      if (muted) return;
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return;
      var c = ctx;
      var own = false;
      if (!c) { try { c = new AC(); own = true; } catch (e) { return; } }
      if (c.state === 'suspended' && c.resume) { try { c.resume(); } catch (e) {} }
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
      if (own) setTimeout(function () { try { c.close(); } catch (e) {} }, 800);
    }

    // 页面回到前台 / 从 iOS 后台回来时，浏览器可能把 context 挂起；
    // 被 autoplay 策略拦下时，用户手势里再调一次就能接上。
    function resume() {
      if (!ctx) return;
      if (ctx.state === 'suspended' && ctx.resume) {
        var p = ctx.resume();
        if (p && p.then) p.then(function () { if (ctx && ctx.state === 'running') go(); }, function () {});
        else if (ctx.state === 'running') go();
      } else if (ctx.state === 'running' && started && !begun) {
        go();
      }
    }

    return {
      start: function () {
        if (muted || !trackEnabled) return false;
        // 之前尝试过 autoplay 但被浏览器挂起：这次在用户手势里再 resume 一次
        if (started) { resume(); return true; }
        try { return up(); } catch (e) { return false; }
      },
      stop: function () { try { down(); } catch (e) {} },

      resume: resume,

      // 分享视频时把正在播的音乐一起录进去
      stream: function () {
        if (!ctx || !master) return null;
        if (!dest) {
          try {
            dest = ctx.createMediaStreamDestination();
            master.connect(dest);
          } catch (e) { return null; }
        }
        return dest.stream;
      },

      setTrack: function (id, enabled) {
        var nextId = TRACKS[id] ? id : 'musicbox';
        var changed = nextId !== trackId || trackEnabled !== !!enabled;
        trackId = nextId;
        trackEnabled = !!enabled;
        if (changed && started) {
          down();
          if (trackEnabled && !muted) setTimeout(function () { try { up(); } catch (e) {} }, 80);
        }
        return changed;
      },

      toggle: function () {
        muted = !muted;
        if (persist) { try { localStorage.setItem('card_sound', muted ? '0' : '1'); } catch (e) {} }
        if (muted) down(); else up();
        return muted;
      },

      crack: crack,
      get muted() { return muted; },
      get playing() { return on; },
      get track() { return trackId; },
      get enabled() { return trackEnabled; }
    };
  }

  root.CardMusic = { create: create, tracks: Object.keys(TRACKS) };
})(window);

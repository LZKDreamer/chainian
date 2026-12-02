/* 卡片数据：把生成器/播放器的输入变成引擎认识的 card-data。
 *
 * 播放器和制作台必须生成**完全一样**的卡片：以前这段逻辑只活在 player.js 里，
 * 制作台是靠 iframe 把整份播放器跑起来才复用的。现在制作台直接把 3D 舞台挂在自己页面里，
 * 所以把这段抽成共享模块，两边都调它，避免第二份实现慢慢跑偏。
 */
(function () {
  'use strict';

  var themes = window.CARD_THEMES || [];
  var art = window.CARD_ART || {};
  var artPreview = window.CARD_ART_PREVIEW || art;
  var insideArt = window.CARD_INSIDE_ART || {};
  var byId = {};
  for (var i = 0; i < themes.length; i++) byId[themes[i].id] = themes[i];

  var FX = { s: 'snow', h: 'hearts', f: 'fireflies', t: 'shootingStars', k: 'sparkle' };

  function effectsOf(flags) {
    var out = {};
    String(flags || '').split('').forEach(function (c) {
      if (FX[c]) out[FX[c]] = true;
    });
    return out;
  }

  function themeOf(id) {
    return byId[id] || themes[0] || null;
  }

  /* options:
   *   embedded  制作台预览里用（卡片抬高一点、图片用 540px 中图）
   *   photo     预留：照片卡
   */
  function prepare(input, options) {
    options = options || {};
    var theme = themeOf(input && input.theme);
    if (!theme) return null;

    var recipient = (input.to || '').trim();
    var message = (input.msg || '').replace(/\r/g, '').trim() || theme.sample;
    var sender = (input.from || '').trim();
    var embedded = !!options.embedded;
    var image = (embedded ? artPreview : art)[theme.id] || art[theme.id] || '';
    var page = {
      heading: '',
      hintText: '轻触卡片，打开它',
      turnOver: true,
      // 制作台预览里没有底部工具栏，抬高一点点就够了；抬太多会在画布里显得偏上
      lift: embedded ? 0.06 : undefined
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
          image: image,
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
          insideArt: insideArt[theme.id] || '',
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

  window.CardData = {
    prepare: prepare,
    themeOf: themeOf,
    hasTheme: function (id) { return !!byId[id]; },
    effectsOf: effectsOf
  };
})();

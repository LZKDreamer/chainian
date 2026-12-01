/* 把二维码矩阵画得好看一点：圆角模块 + 圆角定位点。
 * 依赖 qrcode-generator（MIT, Kazuhiko Arase）。
 */
(function (root) {
  'use strict';

  function matrix(text, ec) {
    var qr = root.qrcode(0, ec || 'M');
    qr.addData(text);
    qr.make();
    var n = qr.getModuleCount();
    var rows = [];
    for (var r = 0; r < n; r++) {
      var row = [];
      for (var c = 0; c < n; c++) row.push(qr.isDark(r, c) ? 1 : 0);
      rows.push(row);
    }
    return rows;
  }

  function isFinder(r, c, n) {
    return (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  }

  function roundRect(g, x, y, w, h, rad) {
    var r = Math.min(rad, w / 2, h / 2);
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

  /* 画到 2d 上下文。px 为代码区边长（不含静默区）。 */
  function paint(g, text, x0, y0, px, opt) {
    opt = opt || {};
    var ink = opt.ink || '#2b2118';
    var quiet = opt.quiet == null ? 3 : opt.quiet;
    var rows = matrix(text, opt.ec);
    var n = rows.length;
    var total = n + quiet * 2;
    var m = px / total;
    var off = quiet * m;

    g.save();
    g.fillStyle = opt.bg || 'transparent';
    if (opt.bg) g.fillRect(x0, y0, px, px);
    g.fillStyle = ink;
    var rad = opt.round === false ? 0 : m * 0.34;

    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (!rows[r][c]) continue;
        if (isFinder(r, c, n)) continue;
        roundRect(g, x0 + off + c * m + m * 0.02, y0 + off + r * m + m * 0.02, m * 0.96, m * 0.96, rad);
        g.fill();
      }
    }

    // 三个定位点：外框 + 内块，都用圆角，视觉上更软
    var spots = [[0, 0], [0, n - 7], [n - 7, 0]];
    for (var i = 0; i < spots.length; i++) {
      var R = spots[i][0], C = spots[i][1];
      var bx = x0 + off + C * m, by = y0 + off + R * m;
      g.lineWidth = m;
      g.strokeStyle = ink;
      roundRect(g, bx + m / 2, by + m / 2, 6 * m, 6 * m, m * 2.1);
      g.stroke();
      roundRect(g, bx + 2 * m, by + 2 * m, 3 * m, 3 * m, m * 1.1);
      g.fill();
    }
    g.restore();
    return { modules: n, pixel: px };
  }

  root.CardQR = { matrix: matrix, paint: paint };
})(window);

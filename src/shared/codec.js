/* 贺卡数据 <-> 链接片段
 * 格式：v|theme|to|msg|from|seal|paper|foil|fx|music|musicTrack
 * 位置固定、空的尾巴可以省略，尽量把字节留给文案本身。
 * 放在 URL 的 # 后面，所以内容不会发到服务器，也不会进访问日志。
 */
(function (root) {
  'use strict';

  var FIELDS = ['v', 'theme', 'to', 'msg', 'from', 'seal', 'paper', 'foil', 'fx', 'music', 'musicTrack'];
  var VERSION = '1';

  function esc(s) {
    return String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/\|/g, '\\|');
  }

  function unesc(s) {
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (c === '\\' && i + 1 < s.length) {
        out += s[++i];
      } else out += c;
    }
    return out;
  }

  function split(str) {
    var out = [], cur = '';
    for (var i = 0; i < str.length; i++) {
      var c = str[i];
      if (c === '\\' && i + 1 < str.length) { cur += c + str[++i]; continue; }
      if (c === '|') { out.push(cur); cur = ''; continue; }
      cur += c;
    }
    out.push(cur);
    return out;
  }

  // --- base64url over UTF-8 ---
  function toBytes(str) {
    if (root.TextEncoder) return new TextEncoder().encode(str);
    var utf8 = unescape(encodeURIComponent(str)), out = new Uint8Array(utf8.length);
    for (var i = 0; i < utf8.length; i++) out[i] = utf8.charCodeAt(i);
    return out;
  }

  function fromBytes(bytes) {
    if (root.TextDecoder) return new TextDecoder().decode(bytes);
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return decodeURIComponent(escape(s));
  }

  var B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

  function b64encode(bytes) {
    var out = '', i;
    for (i = 0; i + 2 < bytes.length; i += 3) {
      var n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
      out += B64[(n >> 18) & 63] + B64[(n >> 12) & 63] + B64[(n >> 6) & 63] + B64[n & 63];
    }
    var left = bytes.length - i;
    if (left === 1) {
      var a = bytes[i] << 16;
      out += B64[(a >> 18) & 63] + B64[(a >> 12) & 63];
    } else if (left === 2) {
      var b = (bytes[i] << 16) | (bytes[i + 1] << 8);
      out += B64[(b >> 18) & 63] + B64[(b >> 12) & 63] + B64[(b >> 6) & 63];
    }
    return out;
  }

  function b64decode(str) {
    var clean = String(str).replace(/[^A-Za-z0-9\-_]/g, '');
    var out = [], buf = 0, bits = 0;
    for (var i = 0; i < clean.length; i++) {
      var v = B64.indexOf(clean[i]);
      if (v < 0) continue;
      buf = (buf << 6) | v;
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out.push((buf >> bits) & 255);
      }
    }
    return new Uint8Array(out);
  }

  function encode(card) {
    var parts = [VERSION];
    for (var i = 1; i < FIELDS.length; i++) parts.push(esc(card[FIELDS[i]] == null ? '' : card[FIELDS[i]]));
    while (parts.length > 1 && parts[parts.length - 1] === '') parts.pop();
    return b64encode(toBytes(parts.join('|')));
  }

  function decode(payload) {
    if (!payload) return null;
    var raw;
    try {
      raw = fromBytes(b64decode(payload));
    } catch (e) {
      return null;
    }
    var parts = split(raw);
    if (!parts.length || parts[0] !== VERSION) return null;
    var card = {};
    for (var i = 0; i < FIELDS.length; i++) card[FIELDS[i]] = parts[i] == null ? '' : unesc(parts[i]);
    if (!card.theme) return null;
    return card;
  }

  root.CardCodec = { encode: encode, decode: decode, FIELDS: FIELDS };
})(window);

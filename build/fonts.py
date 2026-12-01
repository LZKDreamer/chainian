#!/usr/bin/env python3
"""把中文字体切成两片子集：常用字（GB2312 一级）与其余字。

一级字库覆盖日常 99% 以上用字，绝大多数贺卡只需要下载第一片；只有当收件人名字
里有生僻字时，浏览器才会按 unicode-range 去取第二片。
"""
import json
import os
import sys

from fontTools.ttLib import TTFont
from fontTools.subset import Options, Subsetter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'vendor', 'fonts', 'ma-shan-zheng-chinese-simplified-400-normal.woff2')
OUT = os.path.join(ROOT, 'assets', 'fonts')

# 标点、数字、拉丁字母、少量符号
EXTRA = (
    "　、。〃々〈〉《》「」『』【】〔〕〖〗！＂＃＄％＆＇（）＊＋，－．／"
    "０１２３４５６７８９：；＜＝＞？＠［＼］＾＿｀｛｜｝～"
    "·—…‘’“”※★☆♥♡♪♫✦✧❀✿‰′″℃￥"
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    "0123456789 !\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~"
)


def gb2312_split():
    l1, l2 = [], []
    for hi in range(0xB0, 0xF8):
        for lo in range(0xA1, 0xFF):
            try:
                ch = bytes([hi, lo]).decode('gb2312')
            except UnicodeDecodeError:
                continue
            if not ('\u4e00' <= ch <= '\u9fff'):
                continue
            (l1 if hi <= 0xD7 else l2).append(ch)
    return l1, l2


def build(chars, path):
    font = TTFont(SRC)
    opts = Options()
    opts.layout_features = ['*']
    opts.name_IDs = ['*']
    opts.notdef_outline = True
    sub = Subsetter(options=opts)
    sub.populate(text=''.join(sorted(set(chars))))
    sub.subset(font)
    font.flavor = 'woff2'
    font.save(path)
    return os.path.getsize(path)


def ranges(chars):
    """把字表压成 unicode-range 字符串。"""
    cps = sorted({ord(c) for c in chars})
    out, start, prev = [], cps[0], cps[0]
    for cp in cps[1:]:
        if cp == prev + 1:
            prev = cp
            continue
        out.append((start, prev))
        start = prev = cp
    out.append((start, prev))
    parts = []
    for a, b in out:
        parts.append('U+%X' % a if a == b else 'U+%X-%X' % (a, b))
    return ','.join(parts)


def main():
    os.makedirs(OUT, exist_ok=True)
    l1, l2 = gb2312_split()
    n1 = build(l1 + list(EXTRA), os.path.join(OUT, 'hand-l1.woff2'))
    n2 = build(l2, os.path.join(OUT, 'hand-l2.woff2'))
    meta = {
        'l1': {'range': ranges(l1 + list(EXTRA)), 'bytes': n1, 'chars': len(set(l1))},
        'l2': {'range': ranges(l2), 'bytes': n2, 'chars': len(set(l2))},
    }
    with open(os.path.join(ROOT, 'build', 'font-ranges.json'), 'w', encoding='utf-8') as f:
        json.dump(meta, f, ensure_ascii=False)
    print('hand-l1.woff2 %d KB (%d chars)' % (n1 // 1024, meta['l1']['chars']))
    print('hand-l2.woff2 %d KB (%d chars)' % (n2 // 1024, meta['l2']['chars']))


if __name__ == '__main__':
    main()

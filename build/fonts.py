#!/usr/bin/env python3
"""把中文字体切成 17 片子集：按字频等分 16 片（一级字库）+ 1 片（二级字库）。

为什么要这么多片：2.7MB 的整字体是手机首屏最大的一笔下载。切成十来片之后，`unicode-range`
让浏览器**只下载正文真正用到的那几片**——一张 60 字的贺卡通常只碰三四片，约 400–700KB。

为什么按字频排而不是按笔画／拼音：按笔画切，几十个常用字会散落到十几片里，等于全量下载；
按字频切，常用字集中在前几片，命中率最高。频率表在 `build/char-rank.txt`，由 `build/rank.py`
生成，已提交在仓库里。

一级字库（GB2312 一级，3755 字）覆盖日常用字；生僻字（二级）单独一片，只有名字里出现
生僻字时才会被下载。
"""
import io
import json
import math
import os
import sys

from fontTools.ttLib import TTFont
from fontTools.subset import Options, Subsetter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'vendor', 'fonts', 'ma-shan-zheng-chinese-simplified-400-normal.woff2')
RANK = os.path.join(ROOT, 'build', 'char-rank.txt')
OUT = os.path.join(ROOT, 'assets', 'fonts')

SHARDS = 16

# 标点、数字、拉丁字母、少量符号：跟着第一片走，任何正文都需要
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


def ranked(l1):
    """一级字库按字频排序；表里没有的字排在最后（不丢字）。"""
    if not os.path.exists(RANK):
        print('缺少 build/char-rank.txt，先跑 python build/rank.py；这次按码位切', file=sys.stderr)
        return sorted(set(l1))
    with io.open(RANK, encoding='utf-8') as f:
        order = [line.strip() for line in f if line.strip() and not line.startswith('#')]
    known = set(order)
    kept = [c for c in order if c in set(l1)]
    rest = [c for c in sorted(set(l1)) if c not in known]
    return kept + rest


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
    order = ranked(l1)
    size = math.ceil(len(order) / SHARDS)
    shards = [order[i:i + size] for i in range(0, len(order), size)]

    meta = {'shards': []}
    for i, chunk in enumerate(shards):
        chars = list(chunk) + (list(EXTRA) if i == 0 else [])
        name = 'hand-%02d.woff2' % (i + 1)
        n = build(chars, os.path.join(OUT, name))
        meta['shards'].append({'file': name, 'range': ranges(chars), 'bytes': n, 'chars': len(chunk)})
        print('%s %4dKB  %4d 字  %s…' % (name, n // 1024, len(chunk), ''.join(chunk[:8])))

    n2 = build(l2, os.path.join(OUT, 'hand-l2.woff2'))
    meta['l2'] = {'file': 'hand-l2.woff2', 'range': ranges(l2), 'bytes': n2, 'chars': len(l2)}
    print('hand-l2.woff2 %4dKB  %4d 字（生僻字）' % (n2 // 1024, len(l2)))

    total = sum(s['bytes'] for s in meta['shards'])
    biggest = max(s['bytes'] for s in meta['shards'])
    print('一级字库合计 %dKB = %d 片，单片最大 %dKB' % (total // 1024, SHARDS, biggest // 1024))
    with io.open(os.path.join(ROOT, 'build', 'font-ranges.json'), 'w', encoding='utf-8') as f:
        json.dump(meta, f, ensure_ascii=False)


if __name__ == '__main__':
    main()

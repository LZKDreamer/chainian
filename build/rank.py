#!/usr/bin/env python3
"""生成 build/char-rank.txt：GB2312 一级字库（3755 字）按使用频率从高到低。

为什么需要它：中文字体要给「正文里真正用到的字」分片，分片才可能被浏览器按 unicode-range
挑着下载。按笔画或按拼音切，一张贺卡的几十个字会散落到十几片里，等于全量下载；按频率切，
常用字集中在前几片，一张卡通常只触发三四片。

    pip install wordfreq
    python build/rank.py

产物已经提交在仓库里，改字体分片方案时才需要重跑。
"""
import io
import os

from wordfreq import zipf_frequency

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'build', 'char-rank.txt')

HEAD = """# GB2312 一级字库（3755 字）按使用频率从高到低排列，供 build/fonts.py 分片用。
# 生成：2026-12-01，取自 wordfreq（语料含中文维基、字幕、新闻、网页等多来源）。
# 分片按这个顺序等分成 16 段，一段一个 unicode-range：浏览器只下载正文真正用到的那几段。
# 重新生成（需要 pip install wordfreq）：python build/rank.py
"""


def level1():
    chars = []
    for hi in range(0xB0, 0xD8):
        for lo in range(0xA1, 0xFF):
            try:
                ch = bytes([hi, lo]).decode('gb2312')
            except UnicodeDecodeError:
                continue
            if '\u4e00' <= ch <= '\u9fff':
                chars.append(ch)
    return sorted(set(chars))


def main():
    chars = level1()
    order = sorted(chars, key=lambda c: (-zipf_frequency(c, 'zh'), c))
    with io.open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write(HEAD + '\n'.join(order) + '\n')
    print('char-rank.txt %d 字：%s…' % (len(order), ''.join(order[:20])))


if __name__ == '__main__':
    main()

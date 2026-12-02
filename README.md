# 拆念 · 会拆开的电子贺卡

一个可以在小红书上卖的电子贺卡产品：**买家在本地填内容 → 生成一张二维码 → 对方扫码拆火漆、翻卡片、看手写祝福。**

没有后端、没有数据库、不用登录、不用上传。贺卡的全部内容都压缩在链接的 `#` 后面，
所以一张卡的成本是 0，你想生成多少张都行。

---

## 一分钟看懂它怎么工作

```
┌─────────────────────────┐          ┌──────────────────────────┐
│  maker.html（买家用）    │          │  index.html（你部署一次） │
│  本地双击打开、离线可用   │          │  静态托管，全球可访问      │
│                          │          │                          │
│  选封面 / 填名字 / 写话   │          │  读链接里的 # 内容        │
│  实时预览 3D 卡片         │          │  火漆开场 → 3D 翻页贺卡    │
│  → 生成二维码 + 分享图    │          │  手写祝福 + 音乐盒 + 粒子  │
└─────────────────────────┘          └──────────────────────────┘
              │                                     ▲
              └──── 二维码里就是这串链接 ────────────┘
                    https://你的域名/#<压缩后的内容>
```

关键点：**所有贺卡共用同一个网页**，内容在链接里。所以部署一次，卖一万张也不用再动服务器。

---

## 交付什么给买家

`dist/maker.html` —— 一个约 6MB 的单文件网页，双击就能用：

- 7 套内置封面插画（圣诞 / 生日 / 新年 / 玫瑰 / 花园 / 月夜 / 金线），**每套都配一张打开后的内页跨页插画**
- 收件人、祝福语、落款，实时预览真实的 3D 贺卡
- 烫金 6 色、纸张 6 色、5 种画面特效、火漆印上的字、背景音乐开关
- 输出：**1080×1440 分享图**、可复制的链接；收件人打开后还能存 **1080×1350 JPEG 卡片图（二维码和「拆念」品牌在卡片下方页脚）** 或 **带录制状态的 6 秒视频**；浏览器拦截画面录制时自动收起录制键并给替代方案；分享图可点开放大、长按保存
- 「保存卡片文件」把这张卡存成 `.card`，以后能重新打开继续改
- 全程离线，内容不出本机

---

## 你（卖家）要做的两件事

### 1. 把 `dist/site/` 部署到静态托管

推荐 **Cloudflare Pages**（免费、无限流量、国内可访问、支持自定义域名）：

1. 登录 <https://dash.cloudflare.com> → Workers & Pages → Create → Pages → Upload assets
2. 把 `dist/site/` 整个文件夹拖进去，Deploy
3. 拿到形如 `https://xxx.pages.dev` 的地址

也可以放 Vercel / Netlify / GitHub Pages / 腾讯云 EdgeOne Pages / 自己的服务器，只要能把一个文件夹当静态站托管就行。

> `dist/site/_headers` 是给 Cloudflare Pages 用的缓存规则：引擎和字体缓存一年，HTML 每次校验。
> html2.link 不支持 `_headers`，上传 ZIP 时需排除此文件；现成压缩包 `dist/html2-link-site.zip` 已经排除。

直接打开网站根地址还没有贺卡内容，会显示"这封信没有找到"。请在生成器中填好网址，再分享生成的二维码或完整链接。

### 2. 把地址写进生成器

当前生成器默认使用 `https://s-vqp6xgb5.html2.link/`。

打开 `dist/maker.html`，展开「自定义贺卡网址（高级）」，如需使用其他域名，再把 **贺卡网址** 改成你的地址。生成器会自动检查网址能否打开。

如果要批量重新打包（比如换域名后重新发给老客户）：

```bash
CARD_BASE="https://你的域名/" node build/build.mjs
```

---

## 本地开发

```bash
# 1. 生成中文字体子集（只需要跑一次；改了 vendor/fonts 里的字体才需要重跑）
python -m pip install fonttools brotli
python build/fonts.py

# 1.5 换了封面图之后，重做主题缩略图（制作台按钮用，192×269）
cd tools && node thumbs.mjs && cd ..

# 2. 构建渲染引擎（改了 vendor/renderer 里的源码才需要）
cd vendor/renderer && npm install && OUT=../../build/engine.bundle.js node build.mjs && cd ../..

# 3. 打包产物：dist/site/（线上）+ dist/maker.html（离线单文件）
node build/build.mjs
```

产物：

| 路径 | 说明 |
| --- | --- |
| `dist/site/` | 部署用（index.html 播放器 + maker.html 制作台 + engine-&lt;hash&gt;.js + 17 片字体 + 封面 / 内页 / 缩略图） |
| `dist/maker.html` | 卖给买家双击打开的单文件生成器（播放器和字体全内嵌，约 6MB） |

线上那份 `dist/site/maker.html` 约 193KB：3D 舞台直接挂在制作台本页，和播放器共用同一个
`engine-<hash>.js`，引擎、字体、封面都走 HTTP 缓存。打开先看到一张加载页，等 3D 封面画出
第一帧、卡片入场落位后才揭开制作台；封面预览里没有加载中 / 加载失败 / 静态封面提示。

目录结构：

```
src/
  player/        播放器：火漆开场、音乐盒、卡片舞台
  maker/         生成器：表单、预览、二维码、分享图
  shared/        两边共用的东西（数据编解码、二维码绘制、主题表）
vendor/
  renderer/      3D 卡片渲染引擎（MIT，来自 interactive-greeting-card-skill，已打中文补丁）
  fonts/         马善政毛笔楷（OFL）
assets/
  art/           封面插画（原图）
  art-preview/   预览用中图（540×756）
  art-thumb/     制作台主题按钮缩略图（192×269）
  inside-art/    每套一张内页跨页图（打开后左页插画 + 右页信纸）
  inside-art-src/ 内页图原图（带平台水印，处理后生成 inside-art/）
  fonts/         字体子集（常用字 / 生僻字两片）
build/           构建脚本 + 引擎打包产物
tools/           验收脚本（截图 / 二维码自检 / 封面与内页图处理），不进产物
docs/产品方案.md  需求评估、架构取舍、风险与定价
HANDOFF.md       给接手的人：数据契约、坑、验收、常见迭代任务
```

---

## 中文这块做了什么

原版引擎只有拉丁手写体 Caveat，中文会掉到系统字体上，很难看。改动：

1. **嵌入马善政毛笔楷（OFL 可商用）**，按字频切成 17 片：
   - `hand-01…16.woff2`：GB2312 一级字 3755 个按使用频率等分，每片约 100KB。每片一条 `@font-face` 带 `unicode-range`，**浏览器只下载正文真正用到的那几片**，一张贺卡通常 3–6 片（300–700KB）
   - `hand-l2.woff2`：其余 3008 个生僻字（0.95MB），只有名字里真的用到生僻字时才下载
   - 字频表在 `build/char-rank.txt`，由 `build/rank.py` 生成（`pip install wordfreq`），已提交；换分片方案才需要重跑
2. **改了断行**：中文没有空格，原来会从词中间硬切（"期/待"分两行）。现在遇到放不下的一行会先整体缩一点字号，并且标点不会跑到行首。
3. **行距** 1.18 → 1.34，中文需要更松一点才像手写。
4. **字体加载带样本文本**：`document.fonts.load(font, 卡片文案)`，确保按 unicode-range 只下载真正需要的字片，并且在画字之前就绪。

---

## 许可与合规

| 部分 | 许可 |
| --- | --- |
| 3D 渲染引擎 `vendor/renderer` | MIT（原作者 annnguyentt，见 `vendor/LICENSE-greeting-card.txt`） |
| 二维码生成 `src/shared/qrcode.js` | MIT（Kazuhiko Arase） |
| 中文字体 马善政毛笔楷 | SIL Open Font License 1.1（`vendor/fonts/LICENSE-MaShanZheng.txt`） |
| 拉丁手写体 Caveat | SIL OFL（`vendor/Caveat-OFL.txt`） |
| 封面插画 `assets/art` | AI 生成，本项目内可商用；如需替换请自行确认来源 |
| 音乐 | 浏览器实时合成，无版权素材 |

MIT / OFL 都允许商用和修改，**保留版权声明即可**（`vendor/` 里都放着）。
封面的 AI 生成图请按你所用工具的商用条款自行确认——目前主流工具（即梦、豆包、Midjourney 付费版）都允许商用。

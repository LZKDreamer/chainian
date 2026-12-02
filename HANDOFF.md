# HANDOFF · 拆念（会拆开的电子贺卡）

> 品牌名 2026-12-01 由「纸间」改为「拆念」：纸间与「指尖」同音、无动作感；拆念延续「寄念」的动宾结构，且「拆」是本产品独有的动作。

> 给接手这个仓库的 agent / 工程师。读完这一份，你应该能在半小时内改出一个新封面、跑通验收、并且不会踩我们已经踩过的坑。
> 产品与商业判断在 `docs/产品方案.md`，这里只讲**系统怎么运转、边界在哪、别动什么**。

---

## 0. 当前状态（2026-12-01）

| 项 | 状态 |
| --- | --- |
| 7 套封面 + 烫金参数 | ✅ 逐张调过，视觉验收过 |
| 播放器（火漆 → 3D 卡片 → 翻页 → 内页落款） | ✅ 可用，内页文字与落款逐套截图验过 |
| 中文字体 / 断行 / 行距 | ✅ 已修（引擎 fork） |
| 生成器（表单 / 实时预览 / 分享图 / 复制链接） | ✅ 可用；预览不再套手机壳，分享面板精简到两个动作 |
| 二维码正确性 | ✅ 三种配色反向解码 100% 命中（`tools/qr-check.mjs`） |
| 背景音乐（3 首 Web Audio 旋律，可随卡片分享） | ✅ 已接入，待播放器手工试听 |
| 编辑 tab 与预览开合联动 | ✅ 切到纸张/文字会拆掉火漆遮罩并摊开卡片 |
| 内页称呼、正文、落款同页 | ✅ 已接入，截图验过 |
| 七款高画质内页跨页插画 | ✅ 七套齐，`assets/inside-art/*-spread.webp`（合计约 710KB） |
| 换纸时内页跟着变色 | ✅ 浅色纸染内页纸底；深夜蓝只作卡纸（§6.16） |
| 介绍 | 品牌名 2026-12-01 由「纸间」改为「拆念」 |
| 制作台上线形态 | ✅ 双形态：`dist/site/maker.html`（手机可用）+ `dist/maker.html`（离线单文件） |
| 手机端预览性能 | ✅ 制作台界面 193KB；3D 引擎/字体/插画按需加载；切封面阻塞约 0.3–1s（§6.18） |
| 首屏 / 封面直出 | ✅ 首屏加载页 → 等 3D 封面首帧 → 进封面预览；预览页里没有静态封面/加载/失败提示。引擎直接挂在本页，不再套 iframe（§6.19、§6.22） |
| 文字面板：称呼 / 正文 / 落款 | ✅ 已修：回切缓存的键改成整张卡，填了立刻印到内页（§6.20） |
| 代码仓库 / 分支 | ✅ `https://github.com/LZKDreamer/chainian.git`；`main = 828a696`（初始提交），本轮全部改动在 `perf/preview-speed = 2f83797`（**已推送、未合并**）。接手先切到这个分支；推不动见 §6.21 |
| 域名 / HTTPS | ✅ 2026-12-01 19:40 实测：CNAME → `bad58ce84d7b8143.vercel-dns-017.com`，首页 / maker / engine / 字体全部 200，证书正常 |
| 线上版本 | 🟡 2026-12-02 的首屏修复只在本地 `dist/site`，重新部署后才会生效（§10.7） |
| 照片模式 | ⛔ 未做，且**纯前端做不了**（见 §5） |
| 访问统计 / 已读回执 | ⛔ 未做，需要后端 |

**接手第一件事**：确认 `node build/build.mjs` 能跑通，然后看 §8 的验收命令（首屏改动先跑 `node tools/accept.mjs`）。

> **底座地址存在 `build/base.txt`**，构建时读它。裸跑不会再丢域名（以前会冲回 html2.link 占位地址，产物看起来正常但扫码打不开）。要换域名：`CARD_BASE="https://新域名/" node build/build.mjs`，带一次就会被记住。日志最后一行永远打印当前底座地址，扫一眼即可。

> 直接打开站点根地址没有贺卡内容，会显示"这封信没有找到"，并给一条「自己做一张 ›」的入口；这是预期行为。播放器从链接 `#` 后读取贺卡内容，必须通过生成器创建并分享完整链接或二维码。

### 本轮另一处改动：预览与分享页收口（同日）

三件事，都在「少一层壳、少几行字」上：

1. **去掉「手机 / 舞台」切换**：预览不再是套着手机壳，直接铺满舞台。原因是手机壳只在 355×770 时才成立，一旦窗口变宽，壳里壳外都是空的；铺满之后卡片和内页能长到 400px 以上，比套壳更有说服力。`preview.js` 里那套 `setView` / `data-view` 已删干净（§6.17）。
2. **分享面板砍到只剩两件事**：「其他分享方式」「自定义贺卡网址（高级）」整块删掉，连带 `#qr / #dlqr / #save / #load / #file / #warn / #reach` 全部下线。二维码只出现在分享图里，不再单独给一张；`.card` 存档的导入导出随之取消（草稿仍存 localStorage，链接本身就是存档）。底座地址改由 `build/base.txt` 一手决定，买家没有填的地方。
3. **手机分享页的底部预览**从「一条被裁掉的信封」变成「完整的卡片」：分享态给播放器发 `compact`，播放器直接亮卡片、收起底部工具栏，手机上的预览条也给了固定高度。细节见 §6.17。

### 已完成的交接任务：七套内页配图（2026-12-01）

七套内页跨页图已经全部生成、处理并接进产物，视觉在舞台截图和手机预览里都过了一遍。

- 素材：`assets/inside-art/{themeId}-spread.webp`，1536×1024，3:2，合计约 710KB。
- 生成：用平台内置的图像生成（`gpt-image` 系），**每套一条独立 prompt**，统一「复古水彩 + 剪纸嵌片 + 手工纸」的画风；参考过两组冬日卡片照片，只学语言不照搬。
- 后处理：`tools/inside-art.mjs`（新增），一条命令完成 去水印 → 裁到纸面 → 信纸色温归一化 → 画信纸金框 → 压 WEBP。为什么每一步都不能省，见 §6.11–6.14。
- 右页**永远留空**，称呼 / 正文 / 落款全部由引擎排（`faces.js` 的 `fitLetter` + `writeSmall`），所以图里绝不能出现文字，否则用户输入盖不住。
- 素材接线未改动：`build/build.mjs` 读同名文件，maker 内嵌 data URL，site 用外部路径并复制到 `dist/site/assets/inside-art/`。

**已知遗留**：christmas 的花环左侧贴到了页面边缘（生成时构图偏大），目前当作满版处理，可接受；若要重做，见 §11.6。rose 的右下角补块在 4 倍放大下能看出一块极淡的色差，产品显示尺度（信纸约 400px 宽）不可见。

### 本轮另一处改动：换纸要能看见（同日）

内页图上线后暴露出「选了雾蓝纸，只有信纸外那圈衬边变蓝」。根因是 `paper` 只作用于引擎自己填色的面，而两页都被位图盖住了。现在 `faces.js` 的 `tintPaper()` 会把纸底一起染过去，只在买家显式选纸时生效，默认视觉逐像素不变。完整规则和两个明度闸见 §6.16，调参数见 §11.7。

---

## 1. 三十秒上手

> 代码在 `https://github.com/LZKDreamer/chainian.git`。`main` 只是初始提交，**本轮全部改动在 `perf/preview-speed` 分支**（已推送、未合并）；clone 后先 `git checkout perf/preview-speed`。`dist/` 被 `.gitignore` 忽略、不进仓库，但 `build/engine.bundle.js` 是提交进去的构建输入，所以 clone 完直接跑下面的 build 就能还原产物。推 GitHub 报 502 时看 §6.21。

```bash
# 依赖（只有工具脚本需要，产物本身零依赖）
cd tools && npm install && cd ..

# 构建（读 build/engine.bundle.js + assets/ + src/，写 dist/）
node build/build.mjs

# 看播放器：把 dist/site 起成静态服务，用浏览器打开
python -m http.server 8123 --bind 127.0.0.1 --directory dist/site
# 然后访问 http://127.0.0.1:8123/#<payload>
# payload 怎么来：开 http://127.0.0.1:8123/maker.html 填内容，从二维码后面的链接里复制 # 之后那串
```

只有改了下面这两样，才需要在 `node build/build.mjs` **之前**多跑一步：

```bash
python build/fonts.py                                        # 改了中文字体源文件
cd vendor/renderer && npm install && \
  OUT=../../build/engine.bundle.js node build.mjs && cd ../..  # 改了引擎源码
```

---

## 2. 架构：只有两条数据流

```
【买家侧】 maker.html
  表单 ──► card 对象 ──► CardCodec.encode ──► payload
                              │                  │
                              │                  ├─► URL = 底座地址 + '#' + payload
                              │                  ├─► 二维码（CardQR 自绘）
                              │                  └─► 分享图（canvas 1080×1440）
                              └─► CardData.prepare ──► #card-data ──► 本页 .gc 舞台
                                                                     ▲
                                          engine-<hash>.js（线上外链 / 离线内嵌）
                                          首屏加载页等 .gc[data-ready] 首帧 → 揭开工作室

【收件人侧】 index.html（部署一次）
  location.hash ──► CardCodec.decode ──► card ──► CardData.prepare ──► #card-data
                                                                        │
  .gc 舞台（引擎挂载） ◄── engine-<hash>.js ◄──────────────────────────┘
  火漆遮罩 .veil（自己的 CSS/JS），揭幕后把 body 从 stage-seal 切到 stage-card
```

**只有一份卡片数据 / 一份引擎**：`src/shared/card-data.js` 把 card 对象拼成引擎认识的 card-data，播放器和制作台共用；`vendor/renderer` 打出来的 `engine-<hash>.js` 两边共用。制作台不再用 iframe 套播放器，3D 舞台直接挂在当前文档里——没有第二个文档、没有 postMessage 握手，也不会在 iframe 里再建一个 WebGL 上下文。首屏加载页只等这一份舞台的首帧。

生成器布局按制作流程组织：顶部“做卡 / 封装”步骤、左侧封面/纸张/工艺/文字/音乐工具、中央实时预览、右侧当前工具设置；进入封装后，设置区只留分享图、两个按钮和一句说明。中央预览**就是舞台本身**（没有手机壳，也没有「手机 / 舞台」切换），分享态发 `compact` 让播放器直接亮卡片（§6.17）。

**生成器有两份产物，界面代码同一份**（`writeMaker()` 的 `web` / `offline` 两个分支）：

| | `dist/site/maker.html`（线上） | `dist/maker.html`（离线） |
| --- | --- | --- |
| 体积 | ~193KB | ~5.9MB |
| 3D 舞台 | 本页挂载，引擎/字体/插画走外链与缓存 | 本页挂载，引擎/字体/插画全内嵌 |
| 主题缩略图 | 外链 `assets/art-thumb/*.webp`（合计 51KB） | base64 内嵌 |
| 字体 | 外链 17 片，按正文用字挑着下 | base64 内嵌全 17 片 |
| 给谁用 | 买家手机（浏览器打不开本地 html） | 买家双击打开、断网可用 |

为什么不合成一份：离线单文件 6MB 本地读盘无所谓；线上那份拆开后只有一百多 KB 的界面代码，
引擎和插画按需走缓存。两份共用同一份 `maker.js` / `stage.js` / `card-data.js`。

### 不可轻易推翻的三个决策

1. **没有后端，内容在链接里。** 一旦引入服务器，边际成本、隐私承诺、部署复杂度全变。要做照片/统计再单独加（§9），别改主链路。
2. **所有卡共用一个 URL，只换 `#`。** 这是"第二次打开秒开"的原因（HTML/引擎/字体全在缓存里）。改成 `/c/<id>` 这种路径方案会丢掉这个优势，并且要服务端重写。
3. **引擎是 fork 不是依赖。** `vendor/renderer` 已经改了中文排版，不要 `npm update` 覆盖，也不要改成从 CDN 加载。

---

## 3. 文件职责

| 路径 | 职责 | 改动频率 |
| --- | --- | --- |
| `src/shared/codec.js` | payload 编解码（两端必须一致） | 极低，改了要兼容老链接 |
| `src/shared/qrcode.js` | 二维码矩阵（vendored，MIT，勿改） | 不动 |
| `src/shared/qr-paint.js` | 把矩阵画成圆角码 | 低 |
| `src/shared/card-data.js` | card 对象 → 引擎 card-data；播放器和制作台共用（图片、内页图、lift、特效） | 中 |
| `src/shared/music.js` | 音乐盒合成器；播放器与生成器试听共用（静音偏好、suspended 兜底、换曲、分享视频的音频轨） | 中 |
| `src/shared/themes.json` | **7 套封面的全部参数**（纸张/工艺/烫金/特效/示例文案） | 高 |
| `src/player/index.html` | 播放器骨架 + 火漆遮罩 DOM + 四个注入点 | 中 |
| `src/player/player.css` | 播放器样式（`.gc-*` 是引擎要的类名，别改名） | 中 |
| `src/player/player.js` | 解码 → 调 `CardData.prepare` → 火漆交互 → 调 `CardMusic` → 分享图 / 6 秒视频 | 中 |
| `src/maker/maker.html` | 生成器骨架 + 四个注入点 | 中 |
| `src/maker/maker.js` | 表单状态、首屏加载页、二维码、分享图、音乐试听、存档 | 高 |
| `src/maker/stage.js` | 3D 舞台控制器：写首版 card-data、等 `.gc[data-ready]`/引擎事件、更新/切模式/重播；失败原因收口（§6.22） | 高 |
| `src/maker/stage.css` | 嵌在预览框里的 `.gc` 舞台样式（从 player.css 抽出，只留卡片） | 中 |
| `src/maker/maker.css` | 生成器样式 + 首屏加载页 | 中 |
| `vendor/renderer/` | 3D 引擎 fork（`src/*.js` 才是源码） | 低，改动见 §7 |
| `build/build.mjs` | 打包两份产物 | 低 |
| `build/base.txt` | **底座地址（二维码指向的域名）**，构建时读取；换域名带一次 `CARD_BASE` 即可改写 | 换域名时 |
| `build/fonts.py` | 中文字体按字频切 16 片（一级）+ 1 片（二级）+ 生成 unicode-range | 低 |
| `build/rank.py` | 生成 `build/char-rank.txt`（3755 字按字频排序，需要 `pip install wordfreq`）；分片方案的依据，产物已提交 | 几乎不动 |
| `build/char-rank.txt` | 一级字库字频表，`fonts.py` 的输入 | 几乎不动 |
| `build/engine.bundle.js` | 引擎打包产物（**构建输入，别手改**） | 由 build 生成 |
| `assets/art-src/` | 封面原图（1024×1536，带水印）+ manifest | 加封面时 |
| `assets/art/` `assets/art-preview/` | 由 `tools/art.mjs` 生成（880×1232 印刷用 / 540×756 预览用） | 自动 |
| `assets/art-thumb/` | 制作台主题按钮的缩略图（192×269，七张合计 51KB），由 `tools/thumbs.mjs` 生成 | 加封面时 |
| `assets/inside-art/` | 每套卡片一张横向内页跨页图（1536×1024 WEBP，产物素材） | 换设计时 |
| `assets/inside-art-src/` | 内页图**原图**（1536×1024 PNG，带平台水印，`inside-art.mjs` 的输入） | 换设计时 |
| `dist/site/` | **部署这个目录**。`index.html` 是播放器，`maker.html` 是制作台（约 193KB，3D 引擎外链、和播放器共用 `engine-<hash>.js`），`assets/fonts/` 是 17 片字体切分 | 自动 |
| `dist/maker.html` | 离线单文件制作台（约 5.9MB），引擎、字体、插画全内嵌 | 自动 |
| `reference/` | 两个上游开源项目，只读参考 | 不动 |
| `tools/` | 验收与素材脚本，不进产物：`inside-art.mjs`（内页图后处理）、`art.mjs`（封面）、`thumbs.mjs`（缩略图）、`shot-card.mjs` / `shot-player.mjs` / `shot-maker.mjs` / `shot-web.mjs`（截图）、`qr-check.mjs`（二维码反向解码）、`legacy-check.mjs`（老浏览器 CSS 兜底）、`perf-check.mjs`（手机口径性能复测） | — |

### 注入点（改模板时别删）

`src/player/index.html`：
```
/*@@STYLE@@*/    → @font-face + player.css
/*@@SHARED@@*/   → window.CARD_THEMES / window.CARD_ART + codec.js
/*@@ENGINE@@*/   → 线上版被替换成 <script src="engine.js" defer>；内嵌版这里是引擎源码
/*@@PLAYER@@*/   → player.js
```

`src/maker/maker.html`：
```
/*@@STYLE@@*/    → maker.css
/*@@DATA@@*/     → window.CARD_THEMES / MAKER_ART / MAKER_BASE / PLAYER_SRC
/*@@SHARED@@*/   → qrcode.js + qr-paint.js + codec.js
/*@@MAKER@@*/    → maker.js
```

---

## 4. 数据契约

### 4.1 payload（链接里那串）

```
明文：1|theme|to|msg|from|seal|paper|foil|fx|music|musicTrack
       ↑版本 ↑主题id ↑收件人 ↑正文(可含\n) ↑落款 ↑火漆字 ↑纸色 ↑烫金色 ↑特效 ↑音乐 ↑曲目
编码：UTF-8 → base64url（无 padding）
```

- 位置固定，**空的尾部省略**（省字节）
- `\` 和 `|` 用 `\` 转义（正文里可能有）
- 链接后缀 `!q` = 跳过火漆开场（生成器预览用），播放器会先剥掉再解码
- `fx` 是字符集合：`s` 雪 / `h` 爱心 / `f` 萤火 / `t` 流星 / `k` 金光
- `musicTrack` 可省略；旧链接自动使用 `musicbox`
- 版本号目前恒为 `1`。**改协议必须升版本**，播放器遇到不认识的版本会显示"这封信没有找到"，老链接不会白屏

体积参考：`theme+to+msg+from` 全填、正文 60 汉字 ≈ 296 字符 payload ≈ 328 字符链接 ≈ 69×69 二维码。

### 4.2 themes.json

```jsonc
{
  "id": "moon",                  // 同时是 payload 里的 theme，和 assets/art/moon.webp 的文件名
  "name": "月夜远山",
  "tag": "中秋 / 思念 / 异地",
  "art": "moon.webp",
  "paper": "midnight",           // white|cream|blush|sage|sky|midnight
  "finish": "paint",             // paint（保留原色、整体起光泽）| foil（真的贴金箔）| print（平印）
  "foil": {
    "colour": "gold",            // gold|silver|rose|copper|pink|holo
    "on": "colour",              // paint 用 colour；foil 用 details|darks|colour
    "pick": [214, 170, 92],      // on=colour 时"什么颜色算金"
    "amount": 0.35               // 容差。越大抓到的颜色越多，0.3 左右最稳
  },
  "fx": "tf",                    // 默认特效
  "seal": "念",                  // 火漆印默认字
  "sample": "月亮很圆。\n可惜你不在旁边。",   // 切到这套时预填的文案
  "from": "想你的人"
}
```

`paper` 是这套卡的**默认**纸：买家不动它，这就是成品的样子，内页图按原样显示。买家在「纸张」里另选颜色时，`player.js` 会带上 `paperTint: true`，引擎才把内页纸底一起染过去（规则见 §6.16）。所以「加一套封面」时必须顺手挑一个和插画纸底接近的 `paper`，否则默认状态会有一圈异色衬边。

`finish` 怎么选（实测结论，别凭感觉）：

- 画面里有明确的**金色发光物**（月亮、灯、烛光）→ `paint` + `on:colour`，效果最好，像真金箔在反光
- 画面是**细线稿**（金线橄榄）→ `foil` + `on:details`，线条会变成实心烫金
- 画面**大量留白/浅色水彩**（玫瑰那套）→ `paint` 会把留白洗成银色，改用 `foil` + `on:details` + 小 `amount`(0.09)
- `paint` 主题**不要开 `border:true`**，会得到一圈脏边

### 4.3 喂给引擎的 card-data

由 `src/shared/card-data.js` 的 `CardData.prepare()` 组装（播放器 / 制作台共用），字段含义见 `reference/interactive-greeting-card-skill/interactive-greeting-card/references/options.md`。用到的：

```js
{
  title, description, lang: 'zh-CN',
  page: { heading: '', turnOver: true },
  cards: [{
    image, alt, name, shape: 'portrait',
    finish, foil, paper,
    paperTint: true,  // 买家自己选过纸才为 true；此时左页和信纸的纸底会染成 paper 色
    message,          // 字符串，\n 保留；引擎内部会再过一遍 fitLetter
    messageAt: 0.51,
    recipient: '小满', sender: '阿哲',
    motifTheme: 'birthday', insideArt: '本地配套跨页图片 data URL',
    back: [],
    effects: { snow: true, hearts: true, ... }
  }]
}
```

⚠️ `page.hintText` 引擎**不读**——`.gc-hint` 的文案是 HTML 里写死的，`player.js` 里手动 `textContent` 设的。

---

## 5. 硬约束与预算

| 约束 | 数值 | 说明 |
| --- | --- | --- |
| 单张卡首屏 | ≈ 0.9–1.3MB | 引擎 621KB（brotli 后约 180KB）+ 字体按需 3–6 片（实测 23 字示例触发 6 片、630KB）+ 一张封面 ≤220KB |
| 字体分片 | 17 片，单片 96–119KB | 一级字库按字频等分 16 片 + 生僻字 1 片；浏览器只下正文用到的那几片（§6.18） |
| 生僻字触发 | +0.95MB | 名字里出现 GB2312 二级字才会下 l2 那一片 |
| 内页图 | ≈ 70–160KB / 张 | 1536×1024 WEBP q74；七张合计约 710KB。现在建卡时就取，开卡不再等待 |
| 二维码上限 | 内容 ≈ 3KB | 大约 200 汉字就到底了，别指望塞图片 |
| `dist/site/maker.html`（线上） | 193KB | 3D 引擎/字体/插画都外链；引擎与播放器共用 `engine-<hash>.js`，字体 17 片按需 |
| `dist/maker.html`（离线） | 5.9MB | 字体+封面+七张内页+引擎全内嵌，故意这么大（双击打开、断网可用） |
| 制作台首屏 | 3D 首帧 ≈ 2s；4× CPU 降速 ≈ 4s | 首屏加载页等到 `.gc[data-ready]` + 卡片入场落位才揭开；不再在预览页放 loading/失败 |
| `dist/site` | 5.8MB / 53 文件 | 字体 2.8MB + 封面 976KB + 内页 704KB + 缩略图 72KB + 预览中图，都是按需下载 |
| 引擎单帧预算 | 手机 60fps 没问题 | 场景很简单（几张平面 + 一个 shader 光效） |

**照片做不了不是偷懒**：一张 200×280 的缩略图压到 4KB 都很难看，而二维码上限 3KB。要做照片必须上后端（§9）。

---

## 6. 坑（症状 → 原因 → 解法）

以下每一条都真实踩过，别重复。

### 6.1 预览更新要保留播放器和舞台状态

**原因**：在输入时重载整个内嵌播放器会重建 WebGL 舞台，造成明显白闪和开场重播。
**解法**：`src/maker/maker.js` 首次设置 `iframe.srcdoc` 后，把卡片状态经 `postMessage` 发给播放器；`src/player/player.js` 更新文案、火漆字和 `card-data`；`vendor/renderer/src/page.js` 通过 `stage.updateCard()` / `stage.replace()` 原位替换卡面，并保留当前开合状态。只有首次预览和主动点击“重看拆信开场”才重载播放器。首次启动数据仍通过 `window.__CARD_PAYLOAD_HASH` 注入；线上页面继续从 `location.hash` 解码。不要依赖 `hashchange` 更新播放器状态。

### 6.2 中文掉到系统宋体 / 生僻字变另一种字体

**症状**：卡片上"小满"两个字是宋体，或者"淼"字笔迹和旁边不一样。
**原因**：① 引擎字体栈里没有中文字体；② `document.fonts.load(font)` 不带样本文本时，按默认拉丁文本匹配 unicode-range，中文那两片根本不会下载。
**解法**：引擎 `HAND` 里加 `'GCHand'`；`document.fonts.load(font, 卡片文案)` 必须带第二个参数（`page.js` 和 `faces.js` 两处都改了）。生僻字落到系统楷体是预期行为，不是 bug。

### 6.3 中文被从词中间切断（"期/待"分两行）

**症状**：内页祝福语断得很怪，标点跑到行首。
**原因**：原引擎按空格分词，中文整段是一个"词"，只能逐字硬断；而且只在高度超限时才缩字号。
**解法**：`vendor/renderer/src/faces.js` 的 `fitLetter`——先按"用户输入的每一行"算最宽行，超宽就整体缩字号；`wrap()` 里加了"闭合标点不落行首"。改完记得重新打包引擎。

### 6.4 截图里卡片巨大且偏上（以为布局崩了）

**症状**：headless 截图里卡片被切掉大半，或者缩在中间很小一块。
**原因**：软件渲染（SwiftShader）只有约 5fps，而引擎按真实时间推进且 `dt` 被截到 1/20，1 秒真实时间只推进 0.25 秒动画，入场动画永远跑不完。
**解法**：验收用 `?record` + `window.__cards.frame(1/15)` 手动推帧（`tools/shot-card.mjs`）。真实浏览器无此问题。

### 6.5 火漆印/封舌"凭空消失"

**原因**：封舌开了 `backface-visibility:hidden`，转过 90° 就没了；火漆两半是 `clip-path` 切的，动画结束即透明。
**现状**：现在是「封舌旋到 -176° 并淡出 + 火漆两半带旋转飞散 + 碎屑粒子」，时间线在 `player.js` 的 `open()`：80ms 掀封舌 → 600ms 遮罩开始退 → 700ms 切 stage → 1900ms 移除遮罩。调这段保持"掀盖和退场重叠"，否则会露出一个空白信封。

### 6.6 构建时 `dist` 被清掉就再也构建不出来

**原因**：早期 `build.mjs` 从 `dist/engine.js` 读引擎，而 `dist` 又是输出目录。
**现状**：已修，引擎产物固定在 `build/engine.bundle.js`，`build.mjs` 找不到会打印正确的重新打包命令。

### 6.7 二维码好看但扫不出来

**原因**：圆角模块 + 低对比配色 + 静默区不足。
**解法**：`qr-paint.js` 里模块留 2% 缝、圆角 0.34m、静默区 2–3 模块；墨色用 `#241b14` 而不是纯黑（对比度仍然足够）。**任何配色改动都跑 `tools/qr-check.mjs`**，它会反向解码验证。

### 6.8 密度提示和时间/字数对不上

**原因**：早期按 payload 字符数估算，忽略了"中文 3 字节 → base64 后 4 字符"。
**现状**：直接从生成的矩阵读真实边长（`CardQR.paint` 返回 `{modules}`），不再估算。改文案上限时不用同步改阈值。

### 6.9 卡片数据没生效 / 引擎报 JSON 错

**顺序要求**：`#card-data` 的内容必须在引擎执行**之前**写好。
- 线上版：引擎是 `defer`，内联的 `player.js` 先跑，安全
- 内嵌版：引擎内联，但它要等 `DOMContentLoaded` 才 `nf()`，而 `player.js` 在它后面同步执行，也安全
- ⚠️ 如果你把 `player.js` 改成异步（`await`/`setTimeout`）再写 `#card-data`，线上版会先于它执行 → 白屏

### 6.10 `paint` 工艺把浅色画面洗成银色

**原因**：`paint` 对整幅画加高光，浅色水彩区域会变成"湿亮"的银灰。
**解法**：调低 `relief`（2 比 3 温和），或改用 `foil` + `on:details` + 小 `amount`。玫瑰那套就是这么救回来的。

### 6.11 内页图右下角带着「AI生成 / WORKBUDDY」水印

**症状**：生成的跨页图右下角有半透明白字，直接接进产物等于给买家看广告。
**原因**：平台图像生成会强制压水印，位置固定在右下角（但随图高度有轻微浮动）。
**解法**：不要裁——裁底边会切掉左页插画，裁左右会让中缝偏离 50%。`tools/inside-art.mjs` 以右下角为锚点取 20%×13% 的区块，用**同一行左侧**的干净纸面盖回来。
- 为什么是横向取而不是正上方：右页有横向金线，正上方那条会把横向线一起带下来，补完转角就断。
- 为什么不用图像检测定位：水印是半透明白字，浅色纸上对比极低，阈值很容易把整块象牙信纸误判成水印（生日那套踩过，补完整页发灰）。既然生成时就要求右下角空白，固定区块最稳。
- 羽化只做内侧两条边。用 SVG 模糊做遮罩时，渲染器会先把形状裁到画布，贴边那圈 alpha 只剩 0.17，贴边的一截水印会半透地透出来——所以 alpha 用代码直接算，右、下两侧必须实心。

### 6.12 生成的跨页图不是出血的，四周有白底和投影

**症状**：图铺到信纸上露出白边／灰边，或是卡片倾斜导致某一角永远有一条白缝。
**解法**：`tools/inside-art.mjs` 的 `contentBox()`：按四边扫描找出纸面外接框，然后**逐级内收**（0 → 1.2% → 2.5% → 4% → 5.5% → 7% → 8.5%），每级都实测四条边是不是真的纸，第一个通过的才用。
- 「白」的阈值不能取 0：纸面自带约 9% 的高光像素，判据取 `whiteFrac > 0.2` 才能区分「整条白边」和「纸内高光」。
- 亮度只和**同位内侧线**比、并且只拒绝变暗：这些图自带柔和渐晕，拿全图中心亮度当参考会把整条边判成脏的，最后把画面裁过头。

### 6.13 信纸金框压到正文

**症状**：长句（"愿你今年所有的期待"）横跨金框线。
**原因**：`faces.js` 的 `fitLetter` 允许正文用到信纸宽度的 **80%**，也就是左右各留 10%；模型画的框常在 12% 内缩，必然被压。
**解法**：金框不要交给模型画，`inside-art.mjs` 用 SVG 精确画在 7% 内侧（`RULE_INSET`）。几何固定、七套一致，也不会被水印补块破坏。**改这个值时先回去看 `maxW = sheet.w * 0.8`。**

### 6.14 右页信纸发灰、和左页不是一个色

**症状**：模型把两页画成同一个纸色，右半张接进信纸后整体偏灰（玫瑰那套最明显）。
**解法**：`normalizeInsert()` 按通道算增益，把右半张的**中位色**拉回 `IVORY (251,248,240)`，增益夹在 0.75–1.45。纸纹保留，只统一色温。另外 `themes.json` 里的 `paper` 决定信纸四周那圈衬边，玫瑰原来是 `blush`，和灰玫瑰插画打架，改成 `cream` 后就消失了。

### 6.15 切到「文字」tab，预览还停在封口

**症状**：生成器换到纸张/文字 tab，只看到信封和火漆，看不到内页。
**原因**：`preview-view` 消息只调了 `__GC_STAGE.setOpen()`，那是 3D 舞台内部的开合；盖在最上面的火漆遮罩是播放器自己的 DOM，没被拆掉。
**解法**：`src/player/player.js` 收到 `zhijian:preview-view` 且 `mode==='inside'` 时，同时调一次 `open(true)`（幂等，`skipSeal` 时跳过）。`true` 是 quiet，跳过蜡裂声和音乐——用户只是换个面板，不该突然响起背景音乐。注意 `open` 在真实点击时被包了一层 `function(){ open(); }`：直接把 `open` 挂到 `addEventListener` 上，click 事件会当成 quiet 传进去，真人点反而不响。

### 6.16 换纸张只有边上一圈变色

**症状**：选了雾蓝纸，只有信纸外那一圈衬边变蓝，左页插画和右手信纸还是原来的米色。看起来像控件坏了。
**原因**：内页插画是整张位图，纸底是画在图片里的。`paper` 只作用于引擎自己填色的地方（衬边、封底、卡身），而这两页被图片整个盖住。内页图上线后，纸张的选择面从 ~100% 掉到 ~5%。
**解法**：`faces.js` 的 `tintPaper()`——把纸面像素按目标纸色重映射、插画像素按颜色距离保留，左页染 0.9、信纸染 0.85。
- 只在**买家显式选过纸**时才染（`card.paperTint`，由 `player.js` 按 `!!input.paper` 传）。主题默认纸不染，否则七套调好的插画纸底会被改掉。
- 两道明度闸：目标纸太深（<120）不染，原页纸本来就很深（<90）也不染。深色卡纸配浅色内页是真实印刷的做法，硬把圣诞花环染成深蓝只会糊成一团。
- 染色发生在写字之前，正文和落款不会被染。
- 文案也改了口径：纸名区分「雾蓝纸」和「深夜蓝卡纸」，面板提示「浅色会印到内页，深色只作卡纸」，别让买家以为点了没反应。

### 6.17 手机上分享页的底部预览「只剩半截信封」

**症状**：手机打开 `/maker.html` 进「分享」，最下面那条预览显示一个被上下切掉的火漆信封，或卡片缩成一小块、底部还有一条白色工具栏压着卡。
**原因**：火漆开场是播放器自己的 DOM（`.veil`），`.env` 固定 `min(66vw, 258px)` 宽、5:6.6，在 390 宽的手机上约 340px 高。而分享态的预览条只有 `22vh / min 220px`（减掉 44px 工具栏还剩 170px 左右），信封必然被裁；同一容器里引擎给卡片的取景是「视口高 × 0.62」，也放不下。
**解法**：分成两个概念，别再混用。

- `window.__EMBED`（制作器预览，一直为 1）：`player.js` 给 body 加 `is-embed`，`player.css` 里把 `.env` 改成 `min(66vw, 50vh, 400px)`——宽画布里信封按高度放大，否则 1080×740 的预览区里 258px 的信封像贴在墙上的邮票。
- `compact`（只在分享态为 true）：制作台直接挂的舞台由 `stage.js` 的 `setCompact()` 加 `is-compact`，CSS 收掉 `.gc-dock`、`.gc-hint`。老缓存里的 iframe 版制作台仍由 `player.js` 的 `reveal()` 兜底（保留 `?embed=1&compact=1` 兼容）。
- `reveal()` 只置一次 `broken`，之后 `setOpen()` 照常管开合；点「重播开场」是重新 `srcdoc`，会带着新状态重来。
- 手机上这条预览的高度由 CSS 给死（`body.is-packaging .live-preview__scene{height:min(66vw,320px)}`），别再回到 `22vh`——按视口高度算会在小屏手机上被压扁。
- 分享态统一 `setMode('cover')`：看的是"对方收到的那张卡"，卡片竖着放才占得满；顺手把标题换成「贺卡预览」、状态文案换成「对方收到的样子」，别让买家以为还在实时编辑。
- 分享态也把「重播开场」藏了：这条预览里没有火漆可播，按了只会白闪一下。

**别做的事**：不要靠"把 iframe 缩小再 scale"来塞下信封——文字会糊，而且 `ResizeObserver` 量到的是逻辑尺寸，引擎的取景会跟着骗人。

### 6.18 手机上实时预览加载慢、切封面卡（已修，2026-12-01）

> ⚠️ 2026-12-02：iframe 预览方案已被 §6.22 的「3D 舞台直接挂进 maker」取代。下面关于
> 「线上 iframe / 离线 srcdoc」的性能记录是历史；引擎降规格、`replace()` 先建后拆、
> `spare` 回切缓存这些**仍然有效**，别一起删掉。

**症状**：电脑上打开制作台（`/maker.html`）预览几乎瞬时，换封面也顺；手机尺寸 / 真机打开，首屏要等好几秒，切一次封面卡一下，千元机尤其明显。

**当时的实测**（390×844 / DPR2 / 4× CPU 降速）：首屏 7.67s、切一次封面主线程阻塞 3.1–4.4s、每次切封面重编 5–7 个着色器；`maker.html` 6.05MB，其中 `PLAYER_SRC` 5.47MB（字体 base64 3.46MB + 插画 1.33MB + 引擎 0.61MB），而预览是 `iframe srcdoc`，这 5.47MB 还要再解析一遍。

**根因有四条**，一条一条对应解法：

1. **线上那份沿用了离线单文件**。离线版要能双击打开，内嵌播放器是对的；线上版没这个需求，纯粹是"一份产物两处用"图省事，于是每个手机用户下载 6MB、解析两遍。
2. **字体整包下载**。中文字体 2.7MB（一级 1.7MB + 二级 1.0MB），一张贺卡正文只有几十个字，却要下全量。
3. **`replace()` 先拆后建**：`old.dispose()` 把旧材质释放，three.js 程序引用计数归零、缓存程序被回收，紧接着 `build()` 同款材质只能从头编译。CPU profile 里 524ms 停在 `getProgramInfoLog`（链接后同步读日志，等于等 GPU）。
4. **预览按整屏规格渲染**：正面长边 `LONG=1280`（预览里卡片只有三四百像素宽）、DPR 上限 2、4× MSAA，加上 dock 的 `backdrop-filter` 压在 WebGL 画布上；iframe 滚出屏幕后 rAF 也不停。

**解法（都已在 `perf/preview-speed` 分支落地）**：

| # | 改动 | 位置 |
| --- | --- | --- |
| 1 | 线上制作台不再内嵌播放器：`iframe src=/index.html?embed=1&v=N#payload`，同源、吃 HTTP 缓存；缩略图换 192px 外链；离线单文件保持原样 | `build/build.mjs` 的 `writeMaker({mode})`、`preview.js`、`player.js`（读 `?embed=1`） |
| 2 | 字体按字频切 17 片，`unicode-range` 让浏览器只下用到的几片 | `build/rank.py`（生成字频表）+ `build/fonts.py` + `build.mjs` 的 `fontFaces()` |
| 3 | 先建后拆 + 程序锚：旧材质不立刻 dispose，进一个 48 条的队列吊着，程序缓存不失效；队列满了才真拆 | `stage.js` 的 `replace()` / `retire()` |
| 4 | 预览降规格：`window.__GC_PERF = {long:640, dprCap:1.5, samples:2}`；embed 下关掉 dock/sound 的 `backdrop-filter` | `player.js`、`page.js`、`stage.js`、`studio.js`（`setLong`）、`player.css` |
| 5 | 切回上一个外观直接换回缓存的那张卡（只留一张，多留一张手机就多背一张正面画布）。**键必须是整张卡的内容**，只按外观做键会把文案一起缓存掉，见 §6.20 | `stage.js` 的 `spare`、`page.js` 的 `keyOf()` |
| 6 | 不可见就停渲染：IntersectionObserver + `visibilitychange` 暂停 rAF，回来时重置时钟 | `stage.js` 的 `rest()` / `wake()` |

**改动后的实测**（同一口径，390×844 / DPR2 / 4× CPU 降速）：

| 指标 | 改前 | 改后 |
| --- | --- | --- |
| 制作台首屏 | 6200KB / 7670ms | 268KB / 3736ms（本地未压缩；CDN brotli 后约 1.3MB） |
| 预览 iframe 传输 | 隐含 5.47MB 文档解析 | 1819KB / 10 个请求（引擎 621 + 封面 215 + 字体 6 片 630 + 内页 153） |
| 切封面阻塞 | 3100–4400ms | 1170–1350ms（新外观）、470–590ms（切回上一个） |
| 切封面重编着色器 | 每次 5–7 个 | 首次 3 个，之后 0 |

**还没做的**（按性价比排，做之前先量）：

- 内页跨页图（153KB）在**建卡时**就取，卡片合着也照取。要再省就得让 `drawFaces` 延后到第一次摊开，引擎改动不小，先不动。
- 像素流水线（`studio.js` 的 cover/mask/art 一遍遍算）仍是切换时最大的一块 CPU。降到 640 长边后已经砍掉一半；再往下要么上 `OffscreenCanvas` + Worker 把这一坨挪出主线程，要么再降分辨率（会糊，别）。
- 封面在预览里可以走 `assets/art-preview`（540px）而不是 `assets/art`（880px），省约 135KB/张，但两者清晰度差一档，没做。

**别做的事**：

1. 别把线上那份又合并回单文件——6MB 是给"双击打开"付的代价，不该让手机流量来付。
2. 别用"把 iframe 缩小再 scale"来省像素：文字会糊，`ResizeObserver` 量到的是逻辑尺寸，引擎取景会跟着骗人。
3. 别在 `retire()` 里把材质也 dispose 掉——程序锚一断，第 3 条改动等于白做。
4. `spare.key` 必须记**被留下的那张卡**的外观签名。记成新来的那张，回切时会换出一张不属于该外观的卡（本次实现踩过，`tools/shot-web.mjs` 里有回归检查）。

---

### 6.19 首屏：加载页等到 3D 首帧，再进封面预览（2026-12-02 定稿）

**目标**：打开 `maker.html` 先看见一张体面的加载页；3D 封面真正画出第一帧、卡片入场落位之后，才揭开制作台。**封面预览页里不出现任何加载中 / 加载失败 / 静态封面提示。**

**做法**：

- **加载页**：`#boot` + `body.is-booting`。信封 + 品牌名 + 一句人话 + 三点，动效只用 `transform/opacity`，不和 WebGL 抢 GPU。加载时 `.top` / `.studio` 是 `visibility:hidden`，页面不会先闪半成品。
- **3D 舞台直接挂在本页**：`src/maker/stage.js` 写第一版 `#card-data`，页面底部的 `engine-<hash>.js` 挂载 `.gc`。引擎 `onReady` 后 `index.js` 派发 `zhijian:stage-ready`；`stage.js` 再等两帧，`bootReady()` 才启动退场。
- **等卡片入场落位**：引擎在 `data-ready` 之后还有 1.15s 入场（0.62→1，带上浮）。`stage.js` 渲染完入场动画后在 `.gc` 上写 `data-intro`，`stage.js`（制作台控制器）等到 `data-intro` + 两帧才 `bootReady()`。慢设备上主线程被首帧编译堵住时，`data-ready` 和 `data-intro` 会差好几秒——只认前者会看到一张还没长好的卡。
- **失败留在加载页**：WebGL / 引擎 / 超时失败都只把 `#boot` 切到 `.is-failed`，给「重新点亮」。制作台不放出来，也不退化成静态封面。transient 的 `timeout`/`engine`/`exception` 会自动重载一次（`sessionStorage.maker_boot_retry` 防循环）。
- **比例**：`__GC_PERF = {long:560, dprCap:1.5, samples:2, cardScale:1.26}`；`page.lift = 0.06`（制作台预览没有底部工具栏，抬一点点就够）。扫码打开的收件人页面仍是全画质。
- **重播**：工具栏「重播卡片」/ 工艺面板「预览卡片翻开」走 `stage.replay()`——合上再翻开，不重载引擎、不重跑 WebGL。信封拆蜡的完整仪式在收件人页面，不在制作台。

**别做的事**：

1. 别再在封面预览页里放 `loading` / `error` / 静态封面兜底。没准备好就不进去。
2. 别用假进度条。这里等的是引擎和首帧，进度无从得知，编一个百分比只会被拆穿。
3. 别在加载页用 `blur` / 大面积阴影动画——它正好压在最需要 CPU 的那两秒上。
4. `direct` 只在收件人播放器里开：收件人那条链接必须保留火漆开场（那是产品最有记忆点的动作，也是它唯一的"加载仪式"）。

---

### 6.20 填了称呼和落款，内页不显示（回切缓存的键写错了）

**症状**：在「文字」面板填「写给谁 / 落款」，预览里的信纸抬头没有「致 X」、正文下方也没有「—— X」；改正文同样不生效。反过来，切封面倒是正常的。

**原因**：§6.18 第 5 条给舞台加了「切回上一个外观直接换回那张卡」的缓存，键用的是 `appearanceOf(card)`——那是**外观**签名（图片、工艺、纸色、特效…），不含 `message` / `recipient` / `sender`。于是每敲一个字：

1. `updateCard` → `stage.replace(0, nextDef, key)`，键和上一张一样；
2. 命中缓存 → 把上一版旧卡换回来（旧卡的称呼还是空的）；
3. 刚建好的新卡被塞进 spare。

敲第二下又换回去，两张旧卡来回倒——看起来就是「填了没反应」。顺带还能把卡换回合着的状态（旧卡的 `lay` 是 0）。

**解法**：键改成**整张卡**的 JSON（`page.js` 的 `keyOf = (card) => JSON.stringify(card)`），首屏那张也用同一个函数登记。改文案 → 键变了 → 老老实实重建；切封面再切回来 → 键一样 → 照样命中。

**教训**：缓存的键必须覆盖**绘制结果依赖的全部输入**。这里 `def` 是从整张 card 推出来的，键就只能是整张 card；按"看起来重要的那几个字段"挑，一定会漏。

**别做的事**：别再为了省内存把键缩回 `appearanceOf`。真要省，去省缓存条目数（现在是 1 条），别省键的维度。

---

### 6.21 开了 VPN，`git push` 还是 502（会话代理劫持，2026-12-01）

**症状**：本机开了 VPN、浏览器能上 GitHub，但 `git push` / `git ls-remote` 仍报 `CONNECT tunnel failed, 502`，或 `HTTP2 framing layer` / `SSL unexpected eof`；去掉代理直连又超时（那是**没开 VPN 时**的结论）。

**原因**：两层叠加，都不是仓库或凭据的问题。

1. WorkBuddy 每个会话会注入 `http_proxy` / `https_proxy` = `http://127.0.0.1:<会话端口>`（端口每次变，见过 63819 / 51169）。这是工具链内部代理，对 GitHub 的 HTTPS `CONNECT` 一律回 502。git **即使没在 config 里配 proxy 也会读环境变量**，于是照旧撞墙——看起来「没配代理」，其实被环境变量劫持了。
2. VPN 让直连 GitHub 变得可达，但 git 没享受到。另有两个干扰：Windows schannel 的 `CRYPT_E_REVOCATION_OFFLINE`（CRL 域名被 DNS 污染）会让 curl 直连报错（git 已设 `http.sslBackend=openssl` 不受影响，curl 临时加 `--ssl-no-revoke`）；VPN 刚连上的头几十秒路由 / DNS 未收敛，会偶发一次 21s 连接超时，稍后重试即可。

**解法**：让 git 绕开环境变量代理，走 VPN 直连。

```bash
# 单次绕法
env -u http_proxy -u https_proxy -u HTTP_PROXY -u HTTPS_PROXY -u ALL_PROXY -u all_proxy \
  git -c http.proxy= -c https.proxy= push -u origin perf/preview-speed

# 固化（按仓库，覆盖会话环境变量代理；以后直接 git push）
git config --local http.proxy ""
git config --local https.proxy ""

# 诊断：看它到底连了谁
GIT_CURL_VERBOSE=1 git ls-remote origin HEAD   # 应出现 Trying <GitHub IP>:443，而不是 127.0.0.1 代理
curl --noproxy '*' --ssl-no-revoke -v "https://github.com/LZKDreamer/chainian.git/info/refs?service=git-upload-pack"  # 期望 200
```

本仓库 `.git/config` 已按上面固化。**没开 VPN 时直连 GitHub 不通**，届时要撤销：`git config --local --unset http.proxy` 和 `--unset https.proxy`。

**别做的事**：别去改 `credential.helper`、别换 remote URL、别反复重试 push——根因是出站链路被代理劫持，认证和仓库地址都没问题。也别把这套配置写进全局 config，只影响本仓库就够了。

---

### 6.22 封面预览起不来 / 一直是静态封面「立体预览较慢」（2026-12-02）

**症状**：打开 `maker.html`，首屏一直在等；等 12 秒后预览变成一张静态封面并提示「立体预览较慢」，3D 卡片始终不出现。线上早期版本还会直接停在「这封信没点亮」。

**根因：预览被塞进 iframe，而且把「进制作台」押在 iframe 的 ready 上。**

旧的链路是：制作台 `iframe src=/index.html?embed=1`（离线则是 `srcdoc` 塞 6MB 播放器）→ 播放器再创建自己的 WebGL 上下文 → `postMessage` 回传 ready。这里有四个不稳定点叠在一起：

1. **第二个文档 + 第二个 WebGL 上下文**：部分手机浏览器 / App 内置 WebView 在 iframe 里创建 WebGL 会失败或很慢；离线 `srcdoc` 还要把整份播放器再解析一遍。
2. **握手协议有版本**：`preview-status` 带 `previewId` 后，老缓存引擎发的消息不带 id，新制作台直接丢弃 → 等到 45 秒超时。`engine.js` 曾经缓存 7 天甚至一年，于是「有的人能开、有的人打不开」。
3. **12 秒降级太急**：慢网 / 低端机上 3D 首帧本来就可能超过 12 秒，被误判成「慢」，于是先亮静态封面。
4. **字体/图片曾阻塞 `onReady`**：`document.fonts.load()` 和封面图 `await` 在 ready 之前，网络一卡就永远不 resolve。

**修复：把 3D 舞台直接挂进 maker.html，加载页只等这一份舞台的首帧。**

| 位置 | 做法 |
| --- | --- |
| `src/maker/maker.html` | 恢复 `#boot` 加载页；删掉 iframe / 静态封面 / 预览内提示；加入 `.gc` 舞台 DOM、`#card-data`、引擎脚本位 |
| `src/maker/maker.js` | 加载页等到 `stage.js` 的 ready（`data-intro` 入场落位）才揭开；失败只留在加载页给「重新点亮」；transient 失败自动重载一次 |
| `src/maker/stage.js` | 写首版 card-data、设 `__GC_PERF`、等 `.gc[data-ready]` / `window.__GC_STAGE` / 引擎事件；负责 update / setMode / setCompact / replay |
| `src/shared/card-data.js` | card → 引擎 card-data 的唯一实现，播放器和制作台共用（原先只在 player.js 里） |
| `src/maker/stage.css` | 把 player.css 的 `.gc` 段改成嵌在预览框里的绝对定位版本 |
| `vendor/renderer/src/index.js` | 增加 `zhijian:stage-ready` / `zhijian:stage-failed` 事件；失败时带上 `reason`（webgl / image / exception） |
| `vendor/renderer/src/page.js` | 图片加载超时；字体不阻塞首帧；失败时把原因写进 `data-failed` |
| `build/build.mjs` | 制作台不再需要 `PLAYER_SRC` / `MAKER_EMBED_URL`；引擎、字体、插画直接进 maker；引擎仍是 `engine-<hash>.js` 防缓存混跑 |

**为什么这样就稳了**：

- 只有**一个文档**、**一个 WebGL 上下文**，没有 postMessage 握手，没有 srcdoc 二次解析。
- 引擎 ready 是**本页 DOM 的 `data-ready`**，不依赖消息是否丢失，也不受 iframe 生命周期影响。
- 慢就是慢：加载页会一直等（45 秒兜底），不会再中途退化成静态封面。
- 真不可用时，失败发生在加载页，有明确原因和「重新点亮」；制作台不会以半成品出现。

**验收**：

```bash
cd tools
node accept.mjs        # 加载页→3D / 无 WebGL / 引擎 404 / 慢网 / 离线单文件
node perf-check.mjs dist/site/maker.html   # 390×844 + 4× CPU：加载页退场 + 3D 首帧
```

**别做的事**：

1. 别再把 3D 预览塞回 iframe；这是这次事故的根因。
2. 别在封面预览页里放 loading / error / 静态封面兜底；没准备好就不进去。
3. 别把「加载页最短停留」做成 0；至少留 900ms，否则快设备上会闪一下像 bug。
4. 别再给 `engine.js` 配一年 immutable；文件名不带哈希就只能短缓存，要长缓存就带哈希。
5. 别把字体加载放回 `onReady` 之前；中文字体分 17 片，首屏不该为它买单。

---

### 6.23 点「分享贺卡图片」弹出 Windows 共享 / 手机没反应（2026-12-02）

**症状**：电脑上点分享，弹出 Windows 系统共享面板（「我的手机 / 就近共享」），根本存不下图；手机上点同一个按钮，什么都没发生，也没有下载。

**根因：按钮叫「分享」，实现又把保存交给 `navigator.share`。**

旧代码在 `toBlob` 回调里判断 `navigator.share`：桌面 Chrome/Edge 满足 `canShare({files})`，于是直接拉起系统共享；手机端回调时已经丢掉点击手势，iOS 抛 `NotAllowedError`，catch 里再走 `download()`，而微信 / 小红书内置浏览器普遍禁止 blob 下载 → 静默失败。

**修复：按钮改成「保存分享图」，先给成图，再按设备给保存路径。**

| 环境 | 提示 | 主动作 | 兜底 |
| --- | --- | --- | --- |
| 桌面 | 右键图片另存为 | 下载图片 | 复制图片（写剪贴板） |
| iPhone | 长按图片 → 保存到相册 | 系统分享（分享面板里「存储图像」） | 长按保存 |
| Android | 长按图片 → 保存到相册 | 下载图片 | 系统分享 |
| 微信 / 小红书内 | 长按图片 → 保存到相册 | 下载图片 | 长按保存 |

实现要点：

- 浮层里的图是 **`<img src="data:image/png;base64,...">`**，不是 canvas：手机长按 canvas 不会出现「存储到相册」。data URL 在微信 / 小红书 WebView 里比 blob URL 更容易被长按保存。
- 打开浮层时一次性生成 `blob + File + dataURL`；点「系统分享」时同步调用 `navigator.share`，不再在异步回调里丢手势。
- 桌面端**永远不调** `navigator.share`；`isMobileUI()` 用 `(pointer: coarse)` 且排除 Windows，触屏本不会被误判。
- 保存后浮层不自动关，toast 提示「已保存，去小红书发布吧」，方便再存一次。

**验收**：

```bash
node tools/share-check.mjs   # 手机/桌面浮层、长按提示、真实下载落盘、Esc 关闭
```

**别做的事**：

1. 别把「保存图片」重新交给系统分享；桌面会再弹 Windows 面板。
2. 别用 canvas 当分享图给用户长按；必须是 `<img>`。
3. 别在 `toBlob` / `await` 之后才调 `navigator.share`；用户手势已经没了。
4. 别在桌面显示「系统分享」按钮；这是这次事故的直接来源。

---

### 6.24 背景音乐开关开着却没声音（2026-12-02）

**症状**：生成器里「背景音乐」开着，打开卡片（或在生成器里预览）却听不到音乐；个别 iOS 上点完火漆也没声。

**根因不是同一个，叠了四层：**

1. **音乐只存在于 `player.js` 里。** 制作台改成「3D 舞台直接挂进 maker」后不再加载播放器，连「重播卡片」也不再有声音——生成器里的音乐开关变成了纯数据开关。
2. **AudioContext 创建后没有 `resume()`。** 页面被 3D 编译阻塞、iOS 从后台回来时，context 可能是 `suspended`，代码却以为已经在播。
3. **生成器开关 ≠ 播放器静音。** 播放器的 `card_sound` 会被 localStorage 记住；用户之前点过喇叭静音，换一张卡仍然静音，而制作台的开关还是开的。
4. **iPhone 静音键**会让 Web Audio 静音（系统行为，代码无法绕过）。

**修复：**

| 位置 | 做法 |
| --- | --- |
| `src/shared/music.js` | 把音乐盒从 `player.js` 抽出来，播放器和生成器共用；创建后对 `suspended` 调 `resume()`，`resume` 成功后再排音符，避免把卡住期间几十秒的音一次性补出来 |
| `src/player/player.js` | 改用 `CardMusic.create()`；`pointerdown` / `visibilitychange` 时 resume 或补启动；声音图标状态跟 `Music.muted` 同步，不再无条件画成静音 |
| `src/maker/maker.html` / `maker.js` | 音乐面板增加「试听这段旋律 / 停止试听」；封面就绪后先尝试自动播放，被浏览器拦下时让底部音乐键呼吸提示；换旋律时接着播新曲；关掉开关、切后台会停，切工具 / 进分享页不再停 |
| `build/build.mjs` | `music.js` 同时进播放器和生成器的 `@@SHARED@@` |

**为什么不能保证自动播**：浏览器只允许在用户手势里启动有声播放，页面「加载完成」不算手势，所以 autoplay 一定会被拦（iOS / 微信 / 小红书更严）。现在的做法是：封面就绪后先尝试一次，浏览器允许就直接响；被拦就在预览底部显示「开启声音」，用户点一下补一次手势。收件人页面仍在「点火漆」时开始播放。

**验收**：

```bash
node tools/music-check.mjs   # 试听真的建 AudioContext + 排音符；换曲；停止；收件人点火漆后播放
```

**别做的事**：

1. 别把音乐盒再写回 `player.js` 单文件；生成器还要用。
2. 别在页面加载时反复重试 `Music.start()`；没有用户手势，iOS/Chrome 都会挂起，还会刷控制台。
3. 别把「制作台开关」当成「播放器静音」；两者是两件事，排查时先看右上角喇叭和 `localStorage.card_sound`。
4. 别用 `<audio>` 标签替代合成器；这套音乐没有音频文件，离线单文件也不该多出几 MB。

---

### 6.25 收件人想发朋友圈 / 小红书（2026-12-02）

**症状**：卡片是个 3D canvas，收件人想把它发出去，没有入口；直接 `canvas.toDataURL()` 拿到的是半张图或黑图。

**根因**：渲染器只在 `?record` 模式开 `preserveDrawingBuffer`，正常页面里 WebGL 的 drawing buffer 合成后就被清掉，抓不到稳定画面。

**方案：不抓 WebGL，改用 2D canvas 重新排版。**

| 入口 | 做法 |
| --- | --- |
| 卡片底部工具栏 | 新增分享键（打开 / 翻面 / 分享） |
| 保存图片 | 1080×1350（4:5）JPEG（约 240KB）：上半是完整跨页卡，只画卡自己的「致 X / 正文 / 落款」；下半是独立页脚，放「拆念 / 一封会拆开的信 / 把想念，寄给想念的人」、日期和二维码。**二维码和品牌不压在内页上**；下载走 data URL，不碰 blob: |
| 录 6 秒视频 | `canvas.captureStream(30)` + `MediaRecorder`，把卡片关→开录成 mp4/webm；`Music.stream()` 把音乐盒一起混进去。录制时全屏显示 REC、计时、进度条和取消键，录完回到分享面板；`canRecord()` 会真的从 `.gc-canvas` 取一次流，空流就隐藏录制键并给替代方案 |
| 复制链接 | 兜底，不依赖下载 |
| 文案 | 不写「小红书 / 朋友圈 / 微信」；只说保存图片、录视频、复制链接 |

**为什么没有 GIF**：GIF 需要调色板 + LZW 编码器，浏览器没有原生导出；6 秒视频已经覆盖「动起来」的需求，朋友圈 / 小红书都支持视频。要做 GIF 得再引入一个编码器并接受体积，单独排期。

**验收**：

```bash
node tools/sharecard-check.mjs   # 1080×1350 页脚二维码 + 反解 + 下载落盘 + 录制 UI / 6 秒视频 / 取消
```

**别做的事**：

1. 别用 `canvas.toDataURL()` 抓 WebGL 画布当分享图；半张图/黑图就是这么来的。
2. 别在桌面端弹 `navigator.share`；保存 / 复制就够（§6.23）。
3. 别在没有用户点击时自动开始录制；MediaRecorder 和 `captureStream` 都需要一次手势。
4. 别把二维码、品牌或日期画进卡片内页。卡面只放卡自己的内容，寄出去的标记放页脚；`sharecard-check` 会反解二维码并断言它在 y > 700。

---

### 6.26 手机自带浏览器打开只剩左上角一行提示（2026-12-02）

**症状**：桌面 Chrome 和微信内打开都正常，但用手机自带浏览器打开，只有左上角一小条「轻触火漆，拆开这封信」，信封、火漆、背景全没有，页面其余是空白。

**根因**：不少手机自带浏览器基于较老的 Chromium（70~86），不认 `inset: 0` 简写，也不认 `aspect-ratio`：

1. `.veil{position:fixed;inset:0}` 没有四边偏移，fixed 元素退回静态位置并按内容 shrink-to-fit，只剩提示文字那一小条；
2. `.env` / `.seal` 的子元素全是 `position:absolute`，父级没有高度，整只信封是 0 高；
3. `max()` / `clamp()` / `min()` 也有不支持的情况，底部提示和声音键会掉到奇怪的位置。

**修复：**

| 位置 | 做法 |
| --- | --- |
| `player.css` 全屏层 | `.gc` / `.gc-canvas` / `.veil` / `.notice` / `.sc` / `.rec` 等都在 `inset:0` 前写死 `top/right/bottom/left`；内层 absolute 再用 `@supports not (inset:0)` 补四边 |
| 信封 | `.env` 先给固定 `258×340.56`，再用 `@supports (aspect-ratio:1/1)` 覆盖成 `min(66vw,258px)` + `height:auto` + `aspect-ratio:5/6.6`；这样不认新语法的浏览器也有尺寸 |
| 火漆 | `.seal` 先 `width:34%; height:0; padding-top:34%` 撑成正方形，认 `aspect-ratio` 的再覆盖 |
| 其他 | `bottom:max(...)` / `font-size:clamp(...)` 前都给一个固定 fallback；底部栏、声音键、提示在旧浏览器不会掉位 |

**验收**：

```bash
node tools/legacy-check.mjs   # 去掉 inset / aspect-ratio 强制走兜底：满屏 + 信封/火漆有尺寸
```

出图 `tools/out-legacy/seal-legacy.png`。

**别做的事**：

1. 别把 `top/right/bottom/left` 兜底删掉只留 `inset`；Chrome、微信正常不代表手机自带浏览器正常。
2. 别只靠 `@supports` 兜底；老浏览器可能连 `@supports` 都不完整，全屏层的长写属性要直接写。
3. 别把 `.env` / `.seal` 的固定尺寸兜底删掉；它们不认 `aspect-ratio` 时就是 0 高。

---

### 6.27 夸克：保存图片 0KB、录制视频不支持（2026-12-02）

**症状**：手机上用夸克浏览器打开收件人页面，点「保存图片」后夸克下载页显示 0KB / 未知大小；点「录 6 秒视频」直接提示「这个浏览器不支持录制，先保存图片吧」。

**根因（两条独立的）：**

1. **下载 0KB**：原分享图是 1.7MB 的 PNG，用 `blob:` URL + `<a download>`，并且 1.2 秒就 `revokeObjectURL`。夸克的下载器会排队，等它真正去读 blob 时 URL 已经被回收，于是拿到 0 字节；部分第三方浏览器对 `blob:` 下载本身也支持不好。
2. **录制不支持**：夸克默认的广告/媒体过滤会拦截 `MediaStream`，`canvas.captureStream()` 返回空流。原来的能力检测只看 `document.createElement('canvas').captureStream` 是否存在，所以按钮被放出来；点下去 `new MediaRecorder()` 才失败。另外 `#scVideo` 虽然加了 `hidden`，但 `.sc__btn{display:flex}` 会盖掉 UA 的 `[hidden]{display:none}`，按钮其实还看得见——这就是为什么「明明检测了不支持，按钮还在」。

**修复：**

| 位置 | 做法 |
| --- | --- |
| 分享图 | 改成 JPEG 0.92（约 240KB），下载时 `a.href = dataUrl`，不经过 `blob:`；二维码仍能反解 |
| 视频下载 | `saveBlob()` 的 `revokeObjectURL` 从 1.2s 延到 60s，等下载器读完 |
| 录制能力 | `canRecord()` 真的从 `.gc-canvas` 取一次流，检查 `getVideoTracks().length`，用完停掉；空流就隐藏录制键 |
| 录制格式 | 逐个真构造 `MediaRecorder`（mp4 / webm / 默认），不再只信 `isTypeSupported` |
| 不支持时 | 隐藏「录 6 秒视频」，显示 `.sc__note`：说明浏览器拦截，可用手机自带录屏或保存图片 |
| 面板隐藏 | `.sc [hidden]{display:none!important}`，保证 `hidden` 不会被 `.sc__btn` 的 `display:flex` 盖掉 |
| 下载兜底 | 点分享图打开全屏大图（`#view`），长按保存到相册；夸克下载器连 data: 也拦时仍有一条能走的路 |

**验收**：

```bash
node tools/sharecard-check.mjs               # 正常：JPEG 保存落盘 + 页脚二维码 + 点图看大图 + 录制 UI / 视频 / 取消
node tools/sharecard-check.mjs --no-capture  # 模拟夸克空流：录制键收起 + 出现说明 + 图片仍能保存
```

**边界**：夸克的下载器仍可能拦截 `data:` 下载；分享面板里的图片本身可长按保存，这是兜底。视频如果确实被广告过滤拦住，只能关掉夸克的广告过滤后刷新，或用系统录屏；不要再放一个点了就报错的录制键。

**别做的事**：

1. 别把分享图改回 1.7MB PNG + 1.2s revoke 的 blob 下载；夸克 0KB 就是这条链路。
2. 别只用 `typeof captureStream === 'function'` 判断能不能录；要拿真实画布取流并看 video track。
3. 别给 `.sc__btn` 写 `display:flex` 却不补 `[hidden]` 规则；隐藏属性会被它盖掉。

---

## 7. 改引擎的规矩

`vendor/renderer` 是 [interactive-greeting-card-skill](https://github.com/annnguyentt/interactive-greeting-card-skill) 的 fork（MIT）。当前本地改动包含：

| 文件 | 改动 |
| --- | --- |
| `src/page.js` | `HAND` 字体栈加 `GCHand` + 楷体回退；`document.fonts.load` 带样本文本但**不阻塞首屏**（晚到 `replace()` 补）；图片加载带超时；`fail()` 返回可更新的 `fallbackStage`；卡片定义和增量更新透传 `recipient`、`sender`、`motifTheme`、`insideArt`、`paperTint`；mount 开头读 `window.__GC_PERF` 并 `setLong()`；**回切缓存的键用 `keyOf(card) = JSON.stringify(card)` 整张卡**，首屏 `stage.note()` 登记、`stage.replace()` 传同一个键（§6.20，别退回 `appearanceOf`） |
| `src/faces.js` | CJK 行距 1.34；先缩字号再断行；标点不落行首；内页插画/称呼/落款绘制；`tintPaper()` 换纸时染内页纸底 |
| `src/stage.js` | `setClearColor(0xfaf6ee)`，把纯白舞台换成暖纸色；`replace()` 先建后拆 + 程序锚队列 + `spare` 回切缓存；`rest()/wake()` 在不可见时停 rAF；读 `window.__GC_PERF` 决定 DPR 上限与 MSAA |
| `src/studio.js` | `LONG` 从常量改成 `setLong()/getLong()`，让预览能按更小的长边出图（`page.js` 在 mount 时调用） |

渲染器改动后必须先运行 `cd vendor/renderer`，设置 `OUT=../../build/engine.bundle.js` 再 `node build.mjs`，然后回根目录运行 `node build/build.mjs`。只跑第二步会把过期的引擎 bundle 嵌进制作器，这是之前“内页图案空白”的原因。

规矩：

1. **先改 `src/`，再 `OUT=../../build/engine.bundle.js node build.mjs`**，别手改 `build/engine.bundle.js`
2. 上游若更新，先用 `git diff` 对照上表列出的本地改动人工合并，别整目录覆盖
3. 保留 `vendor/LICENSE-greeting-card.txt` 和文件头的 MIT 声明
4. `.gc` / `.gc-canvas` / `.gc-dock` 这些类名是引擎的契约，改样式可以，改名会崩

---

## 8. 验收

### 验收命令

```bash
cd tools
node qr-check.mjs 60      # 二维码反向解码，必须三个 MATCH；退出码 0（非 0 表示扫不出来）
node shot-card.mjs moon  # 输出 moon-front/lit/inside/back.png，逐帧确定性
for t in christmas birthday newyear rose garden moon gold; do node shot-card.mjs $t out; done
                         # 动了内页图 / 纸色 / 信纸排版时，七套一起过
node shot-player.mjs sample-payload.txt out --seal   # 走完整流程，检查有无 HTTP 4xx / JS 报错
node shot-maker.mjs out  # 生成器（离线单文件）：桌面预览（切「文字」后卡片应自动拆开）+ 390px 手机整页
node shot-web.mjs out    # 生成器（线上版）：预览 iframe 走 src，切封面 / 切回上一个 / 分享态各截一张
node shot-share.mjs out  # 分享页：1440 桌面 + 390 手机，看底部预览是不是完整的卡（§6.17）
node accept.mjs          # 首屏五组断言：加载页→3D / 无 WebGL / 引擎 404 / 慢网 / 离线单文件（§6.22）
node share-check.mjs     # 分享图浮层：手机/桌面、长按提示、下载落盘、toast 不被浮层挡住（§6.23）
node music-check.mjs     # 音乐：生成器试听、换曲、停止；收件人点火漆后播放（§6.24）
node sharecard-check.mjs # 收件人分享：打开卡片→分享图 1080×1350 JPEG→二维码在页脚→下载；录制 UI / 6 秒视频 / 取消（§6.25）
node sharecard-check.mjs --no-capture  # 模拟夸克拦截 captureStream：录制键收起 + 说明；图片仍可保存（§6.27）
node legacy-check.mjs    # 去掉 inset / aspect-ratio，模拟手机自带浏览器：开场满屏、信封火漆有尺寸（§6.26）
node live-check.mjs      # 线上烟测：真实域名加载页→3D + 无 WebGL 失败态
node perf-check.mjs dist/site/maker.html  # 手机口径（4× CPU 降速）复测首屏与切封面阻塞（§6.18）
node serve.mjs           # 本地起服务，打印局域网地址 + 二维码，手机同 Wi-Fi 扫开 /maker.html
```

`shot-player.mjs` 会打印 `没有报错` 或列出所有 4xx/console error——**这条必须干净**，之前 `favicon` 缺失、`gc-hint` 为空都是靠它发现的。
`shot-maker.mjs` / `shot-share.mjs` 只出图不断言，用来眼睛过内页图、文字落位和手机端有没有重叠。

> `qr-check.mjs` 要先切到「文字」面板再填 `#to`（默认停在封面工具）。链接是从 `window.__MAKER_TEST.url()` 取的——预览是 `srcdoc`，链接在闭包里，界面上抠不出来。

### 手工清单（每次改完视觉都过一遍）

- [ ] 手机自带浏览器打开能看见满屏信封和火漆，不是左上角一条提示（验 6.26；`legacy-check.mjs`）
- [ ] 火漆能点开，蜡裂 → 封舌翻 → 卡片出现，中间没有"空白信封"停留
- [ ] 卡片能翻开，中文是手写体，断行没有从词中间切
- [ ] 收件人、祝福正文和落款一起出现在内页信纸上，背面不再承载落款
- [ ] 生成器首屏：先看见加载页，3D 封面首帧后进入封面预览；预览区没有 loading / 失败 / 静态封面（验 6.22）
- [ ] 把 Chrome 的 WebGL 关掉再开一次：应停在加载页并给「重新点亮」，不放出制作台（验 6.22）
- [ ] 生成器改文案 → 预览真的变了（验 6.1）
- [ ] 「文字」面板填称呼 / 正文 / 落款，信纸抬头和正文下方都跟着变（验 6.20；回切缓存的键写错时这里填了没反应，输入框也别预填人名当默认值）
- [ ] 纸张六个选项逐个点一遍：浅色纸要看到左页、信纸、衬边一起变色；深夜蓝卡纸只换衬边和封底，内页仍是浅纸（验 6.16）
- [ ] 二维码三种配色都能扫（`qr-check.mjs`）
- [ ] 分享图 1080×1440，标题/二维码/文案不重叠
- [ ] 手机宽度（390px）下生成器表单、预览不重叠；分享页底部那张卡**完整可见**、没有工具栏压在上面（验 6.17）
- [ ] 分享面板只有「保存分享图」「复制贺卡链接」两个动作；点保存先出成图浮层，手机能长按、桌面不弹系统分享（验 6.23）
- [ ] 音乐面板「试听」真的出声，换曲能接着播，关掉开关会停；收件人点火漆后音乐响起（验 6.24）
- [ ] 收件人卡片底部有分享键：保存图 1080×1350 JPEG，二维码和「拆念」页脚在卡片下方，反解能回到当前链接；6 秒视频有录制状态 / 进度 / 取消；夸克等拦截 captureStream 时录制键收起并给说明（验 6.25 / 6.27）
- [ ] 打开没有 payload 的地址 → 显示"这封信没有找到"，不是白屏

---

## 9. 已知问题与 TODO

按"要不要现在做"排序。

### P0（上线前必须）

1. **把本地这套重新部署上线**（§10.7）。线上目前还是旧的 iframe 预览版；2026-12-02 的「3D 舞台直接挂进 maker + 首屏加载页 + 引擎哈希」还在本地 `dist/site`。不重新部署，用户仍可能复现「立体预览较慢 / 起不来」。部署前先跑 `node build/build.mjs` 和 `cd tools && node accept.mjs`。
2. **微信真机验证**：微信对未备案域名有拦截和中间页风险。先用真机在微信里打开一次，再谈卖。
3. **决定 maker.html 要不要公开**：现在它就在站上，任何人拿到网址都能免费用。收钱之前必须处理（口令 / 只做代做款 / 不下发站点地址）。

### P1（值得做，收益明确）

3. **分享图排版**：目前底部留白偏多（1080×1440 里 caption 到 footer 有 ~270px 空档）。调 `maker.js` 的 `poster()` 坐标即可。
4. **更多封面**：7 → 12 套。边际成本几乎为 0，SKU 数量直接影响转化。流程见 §11.1。
5. ✅ **手机端预览性能**：已完成（§6.18）。还剩内页图提前加载、把像素流水线挪进 Worker 两件，收益要重新量。
6. **纸张从"颜色"升级到"质感"**：现在六个选项只是色相不同。加压纹 / 水彩纸 / 珠光这类纹理才是真的拉开 SKU，而且 `tintPaper()` 已经能复用它做纸底合成，成本主要在出纹理和调观感。
7. **深夜蓝配一套深色内页**：它是唯一「选了几乎没变化」的选项（§6.16 的明度闸）。如果这套卖得好，单独出一版深色内页图，比全量 7×6 张划算得多。

### P2（要后端，单独排期）

8. **照片模式**：需要后端。Vercel 的 Functions + 外部 KV（Upstash 等）能跑，但内容是给国内用户看的；换国内平台后可以用 EdgeOne 的 Edge Functions + KV（免费额度 300 万次/月）。短链 6 位码 → 存 `{payload, imageKey}`；`/c/<code>` 读出来渲染。做完客单价能从 19.9 拉到 39.9。
9. **已读回执**：收件人首次打开记一条，寄件人能看到"已被打开 3 次"。
10. **在线版**：账号 + 额度 + 模板市场。这才是可防御的形态。

### 不做

- **纯前端防转卖**：做不到，别浪费工期。见 `docs/产品方案.md` §8。
- **把引擎换成 CDN 加载**：会丢掉离线和单文件特性。

---

## 10. 部署

**目标**：把 `dist/site` 部署到 **Vercel**，绑二级域名 `chainian.zaymino.com`。当前不备案。

内容全在链接 `#` 后面，纯静态、无后端、无数据库。部署 = 传 23 个文件。

### 10.1 平台：Vercel

| 项 | 结论 |
| --- | --- |
| 托管 | Vercel，静态站点，免费 Hobby 计划 |
| 域名 | `chainian.zaymino.com`（二级域名 → CNAME） |
| 备案 | 不需要 |
| 部署方式 | 本次通过 Vercel API 上传静态文件；后续手动更新可用 CLI |

**两条必须知道的前提：**

1. **`*.vercel.app` 在大陆被 DNS 污染，直接打不开。** 所以域名是硬需求——不只是收件人，**做卡的 A 也要打开 `/maker.html`**，没绑域名连自己都进不去。绑上自定义域名后解析是干净的，这个限制就消失。
2. **Hobby 免费版按 ToS 只允许非商业用途。** 试水、验证、内部测试没问题；**正式对外收钱之前**要么升 Pro（$20/月），要么换到国内平台（§10.6）。

Vercel 在大陆没有节点，静态资源走它自己的 Edge Network，最近的是香港/东京。跨境延迟以实测为准。

### 10.2 域名现状（whois 实测，2026-12-01）

| 项 | 值 |
| --- | --- |
| 域名 | `zaymino.com` |
| 注册商 | **Spaceship, Inc.**（境外，IANA 3862） |
| 注册 / 到期 | 2026-06-07 / 2027-06-07 |
| 状态 | `client transfer prohibited`（转出锁着） |
| NS | `launch1.spaceship.net` / `launch2.spaceship.net`（默认停放，未使用） |

DNS 在 Spaceship 改，加一条 `chainian` 的 CNAME 即可。**选二级域名而不是裸域是有意的**：裸域配 CNAME 需要 DNS 支持 flattening，Spaceship 不一定提供；二级域名是标准 CNAME，一定行。

### 10.3 当前部署状态（2026-12-01）

**1. 确认产物**

`dist/site` 已经按 `chainian.zaymino.com` 构建好了，可以直接部署，不必重建。要重建就正常跑：

```bash
node build/build.mjs
# 产物：dist/site（23 个文件 / 11MB）+ dist/maker.html（离线单文件备份）
# 日志最后一行打印「底座地址」，核对一眼
```

底座地址记在 `build/base.txt`（当前 = `https://chainian.zaymino.com/`）。只有换域名时才需要 `CARD_BASE="https://新域名/" node build/build.mjs`，带一次就会写回文件，之后裸跑安全。

| 项 | 当前值 |
| --- | --- |
| Vercel Team | `liaozkdev-s-projects` |
| 项目 | `chainian`（Project ID: `prj_MybeyUgwYDYkVLlniaNGk6Oehc0r`） |
| 生产部署 | `READY`（Deployment ID: `dpl_8SBSTbs8foVnEMEsXghy3njWRgFq`） |
| Vercel 地址 | `https://chainian-3mlk7ztlr-liaozkdev-s-projects.vercel.app/`；生产别名 `https://chainian.vercel.app/`（仅后台排查用） |
| 自定义域名 | `chainian.zaymino.com` 已添加到项目；Vercel 返回 `verified: true` |
| DNS / HTTPS | ✅ 已生效（2026-12-01 19:40 实测）。`chainian.zaymino.com` → `bad58ce84d7b8143.vercel-dns-017.com` → 64.29.17.65 / 216.198.79.65；`/`、`/maker.html`、`/engine.js`、`/assets/fonts/hand-01.woff2` 均 200 |

本次将 `dist/site` 的 23 个文件直接上传到 Vercel，生产部署已创建。项目是静态站点，无构建命令；以后重新部署时，在 `dist/site` 使用 Vercel CLI 并选择已有项目 `chainian`。

**已完成：Spaceship 的 CNAME（2026-12-01 19:40 实测生效）**

| 类型 | 主机记录 | 记录值 |
| --- | --- | --- |
| CNAME | `chainian` | `bad58ce84d7b8143.vercel-dns-017.com` |

域名 Nameserver 为 `launch1.spaceship.net` / `launch2.spaceship.net`。记录加好后 `nslookup chainian.zaymino.com` 会解析到 64.29.17.65 / 216.198.79.65，HTTPS 证书由 Vercel 自动签发，无需再操作。

> 目标值以 Vercel 当前项目域名配置显示为准；不要用历史交接里示例性的 `cname.vercel-dns.com` 覆盖当前区域化目标。

### 10.4 部署后验收

先跑机器检查：

```bash
# 1) 首页能开
curl -sI https://chainian.zaymino.com/ | head -3
# 2) 引擎、字体、制作台都在
curl -s -o /dev/null -w "%{http_code} " https://chainian.zaymino.com/engine.js
curl -s -o /dev/null -w "%{http_code} " https://chainian.zaymino.com/assets/fonts/hand-01.woff2
curl -s -o /dev/null -w "%{http_code}\n" https://chainian.zaymino.com/maker.html
```

三个 `200` 才算通。然后**真机四步**（缺一不可）：

- [ ] 打开 `/maker.html`，填完内容能出二维码
- [ ] 二维码扫出来的链接以 `https://chainian.zaymino.com/#` 开头（不是占位域名）
- [ ] 在微信里打开该链接 → 能拆火漆 → 能翻开
- [ ] 换 4G（不走 WiFi）再打开一次，记下首屏耗时

出图前可以反查：

```bash
node tools/read-poster.mjs 贺卡分享图-xxx.png   # 打印二维码指向的域名 + 卡片内容
```

### 10.5 坑

1. **`vercel.app` 的地址不能对外发。** 大陆打不开。只认 `chainian.zaymino.com`。
2. **域名写死在产物里。** `dist/site/maker.html` 和 `dist/maker.html` 都带底座地址，换域名必须重新构建，并把新 maker 重新发给已经发过的人。域名先定死。
3. **缓存规则别乱改。** 引擎现在构建成 `engine-<内容哈希>.js`，可以给 1 年 immutable；`engine.js` 只作为极老 HTML 的兜底，必须 `max-age=0, must-revalidate`。字体、插画文件名不带哈希，`/assets/(.*)` 给 30 天。**故意没有兜底那条 `/(.*)`**——Vercel 的同名响应头是后面覆盖前面，一条 `max-age=0` 兜底会把长缓存全压掉，而它对 HTML 的默认策略本来就是 `max-age=0`。改 `build/build.mjs` 时同步改根目录 `vercel.json`。
4. **`/maker.html` 公开在站上 = 任何人拿到网址都能免费用。** 试水阶段可以，正式收钱前需要加口令或改成只做代做款。见 `docs/分享方案.md`。
5. **微信里可能出现「中间页」而不是直接进页面**（未备案域名常见）。不影响功能，但会掉一部分人。真机测的时候留意是不是点了「继续访问」才进去。
6. **Vercel 没有 git 集成时就是个快照。** 重新部署要再跑一次 `vercel --prod`，别指望改了本地文件线上会变。

### 10.6 将来：备案 + 换国内平台

备案下来之后才有国内节点，微信里的速度才真正好。而且 Hobby 的商用限制也得解决，所以这一步迟早要走。流程：

1. Spaceship 关掉 Transfer Lock → 拿 Auth Code → 把域名转入境内注册商（腾讯云/阿里云，约 ¥70 含一年续费，5–7 天）
   - 原因：**境外注册商的域名不能直接做 ICP 备案**，腾讯云文档原话「请转入境内有资质的服务商」
2. 域名实名 + 等 3 天同步工信部
3. 买一台国内云服务器（腾讯云轻量约 ¥100/年）拿「备案授权码」——备案本身免费，但需要这个接入资源
4. 提交 ICP，管局审核 7–20 个工作日
5. 通过后把 `chainian` 的 CNAME 改指到国内平台。候选：
   - **EdgeOne Pages**：免费无商用限制，但加速区域必须选「含中国大陆」，且**创建后不能改**；它的默认域名 `*.edgeone.cool` 是 3 小时预览链接（超时 401），所以必须绑自有域名
   - 阿里云 OSS + CDN、腾讯云 COS + CDN：同样要备案域名

⚠️ 首次备案期间域名不能对外提供服务，提交前先把 CNAME 摘掉。

### 10.7 重新部署（本轮改动尚未上线）

**现状**：本地 `dist/site` 是 2026-12-02 的「直接挂载 + 首屏加载页」版。线上是否已经是这版，用两条命令核对：

```bash
curl -s https://chainian.zaymino.com/maker.html | grep -c "preview-stage"      # ≥1 = 新版
curl -s https://chainian.zaymino.com/index.html | grep -o "engine-[a-f0-9]*\.js"  # 有哈希 = 新版
curl -sI https://chainian.zaymino.com/maker.html | grep -i last-modified
```

部署（项目是纯静态，没有构建命令，传 `dist/site` 即可）：

```bash
cd dist/site
npx vercel --prod --yes          # 第一次会要求登录 / 关联项目，选已有项目 chainian
```

或者用 API 上传（上次就是这么做的，需要 `VERCEL_TOKEN` + 项目 ID `prj_MybeyUgwYDYkVLlniaNGk6Oehc0r`）。本机目前**没有** Vercel CLI，也没有找到 token——要重新部署得先 `npx vercel login`，或给一个带部署权限的 token。

部署完按 §10.4 验收，另外补一条本轮的：

- [ ] `curl -s https://chainian.zaymino.com/maker.html | grep -c "preview-stage"` 结果 ≥ 1
- [ ] 线上 `index.html` 引用的是 `engine-<hash>.js`，且 `/engine.js` 响应头是 `max-age=0, must-revalidate`
- [ ] 手机打开 `https://chainian.zaymino.com/maker.html`：先看见加载页，随后进入完整 3D 封面
- [ ] 手机打开后 → 分享，底部预览是完整的卡，不是半截信封

---

## 11. 常见迭代任务

### 11.1 加一套封面

```bash
# 1. 原图（1024×1536，竖版，无文字）丢进 assets/art-src/
# 2. 在 assets/art-src/manifest.json 加一行  "newid": "文件名.png"
# 3. 生成 webp（自动裁成 5:7 并去掉底部 102 像素，那里是"AI生成"水印）
cd tools && node art.mjs && cd ..
# 4. 在 src/shared/themes.json 加一条主题
# 5. 试烫金参数
cd tools && node shot-card.mjs newid out '{"finish":"paint","foil":{"colour":"gold","on":"colour","pick":[214,170,92],"amount":0.32}}'
# 6. 满意后写回 themes.json，node build/build.mjs
```

选 `finish` 的判据见 §4.2。

### 11.2 加一种画面特效

引擎已支持：`snow` `hearts` `fireflies` `shootingStars` `sparkle`。要加新的得改 `vendor/renderer/src/snow.js` / `hearts.js` / `stage.js`，工作量不小。
**先用现成的组合**：同一套卡开 `snow + sparkle` 就有"雪夜金粉"的效果，不必新写。

### 11.3 改火漆开场的文案/节奏

- 文案：`src/player/player.js` 里 `'轻触火漆，拆开这封信'`；`player.css` 的 `.veil__to` 是"致 X"
- 节奏：`open()` 里四个 `setTimeout`（80 / 600 / 700 / 1900 ms）
- 火漆颜色：`player.css` 的 `.seal__half` 的 `radial-gradient`

### 11.4 换中文字体
1. 把整字库 woff2 放到 `vendor/fonts/`，改 `build/fonts.py` 里的 `SRC`
2. `python build/fonts.py`（会重算 `build/font-ranges.json` 里的 unicode-range）
3. `node build/build.mjs`
4. 注意：字体族名在 CSS 里写死是 `GCHand`，换字体不用改这个名字

### 11.5 调二维码/分享图

- 二维码外观：`src/shared/qr-paint.js` 的 `round`（圆角）、`quiet`（静默区）、`ink`
- 分享图版式：`src/maker/maker.js` 的 `poster()`，全是绝对坐标，改完用 `node tools/qr-check.mjs` 之外的截图确认
- 纠错等级：`matrix(text, ec)` 的第二个参数，默认 `M`。加中心 logo 时必须提到 `Q`

### 11.6 重做 / 新增一套内页图

```bash
# 1. 生成一张 1536×1024（3:2）跨页图，prompt 照抄现有七套的骨架，只换 motif：
#    - 左半 = 这一页的插画，居中、四周留白，不要贴边
#    - 右半 = 纯色信纸，必须"完全空白"（后面用代码画金框）
#    - 明确写 NO TEXT / no watermark / 纸张出血到四边、不要投影和白边
# 2. 原图存到 assets/inside-art-src/{themeId}-spread.png
# 3. 一条命令做完全部后处理（去水印 → 裁纸面 → 信纸归一 → 金框 → WEBP）
cd tools && node inside-art.mjs <themeId> ../assets/inside-art-src/<themeId>-spread.png

# 4. 接进产物并截图看真实效果
cd .. && node build/build.mjs
cd tools && node shot-card.mjs <themeId> out
```

`inside-art.mjs` 会打印水印补块尺寸、裁到多少像素、最终体积。**如果打印的「裁到纸面」比原图小很多（比如 1268×845），说明模型没出血**，构图会被裁掉一圈，回第 1 步把「fills the entire frame edge to edge」再强调一遍，或者干脆重生成。

一条 prompt 只出一张图，别用 `n=7` 凑；七套的画风一致性靠**同一套骨架 + 同一串风格词**（vintage watercolor + die-cut paper inlay + blind emboss + no cast shadows）。

### 11.7 调换纸时的染色

改动都在引擎里，**改完必须先重打引擎再构建**（§7 那两步）：

| 想调什么 | 在哪 |
| --- | --- |
| 左页 / 信纸的染色强度 | `faces.js` 的 `drawFaces()`：`tintPaper(left, def.paper, 0.9)`、`tintPaper(insert, def.paper, 0.85)` |
| 什么算「纸面」（容差） | 同文件 `tintPaper()` 里的 `T = 46`。调大 → 插画边缘也吃色，画面发灰；调小 → 纸底染不匀，留下斑 |
| 深色纸也染色 | 同函数两道闸：`lumOf(target) < 120`（目标纸太深）和 `lumOf(from) < 90`（原页纸太深）。放开前先跑 §9 的截图清单，圣诞花环染深蓝会糊 |
| 买家的纸名与提示语 | `src/maker/maker.js` 的 `paperNames` 与 `toolCopy.paper` |

验收姿势：

```bash
cd tools
node shot-card.mjs christmas out                              # 默认：必须和改前逐像素一致
node shot-card.mjs christmas out-sky '{"paper":"sky","paperTint":true}'   # 浅色：整张卡跟着变
node shot-card.mjs christmas out-night '{"paper":"midnight","paperTint":true}'  # 深色：只换衬边
```

默认路径（不带 `paperTint`）**一个像素都不该变**——七套的视觉是按原样验收过的。用像素值核对，别靠眼睛：`左页纸` 取样点大约在 `(60,250)`，改前改后都应是 `226,217,202`。

---

## 12. 代码约定

- **原生 ES5 风格**：`src/` 下全部是 IIFE + `var`，不用模块、不用构建（除了引擎）。这是为了"双击就能跑、file:// 也能跑"。加新文件请沿用，别引入 `import`
- **中文注释**：产品面向中文市场，注释、变量释义用中文；引擎 fork 的补丁保持英文注释（便于和上游 diff）
- **不要新增全局依赖**：`dist/site` 必须能离线自洽；`maker.html` 必须单文件可用
- **改完跑 `node build/build.mjs`**。`dist/` 被 `.gitignore` 忽略、**不进仓库**（clone 后跑一次 build 才有产物）；但 `build/engine.bundle.js` 是**提交进去的构建输入**，改了引擎必须重打并一起提交（§7）。买家和部署用的都是 `dist/` 里的产物。

---

## 13. 问谁

- 产品定位、定价、风险：`docs/产品方案.md`
- 引擎的卡片参数全表：`reference/interactive-greeting-card-skill/interactive-greeting-card/references/options.md`
- 「让画面活起来」（点灯、风吹、猫眨眼）的配置法：同目录 `living-cards.md` —— **这是下一步最值钱的升级点**，参考项目里那只猫就是用它做的

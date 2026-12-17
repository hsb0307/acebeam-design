---
name: Acebeam Storefront Design System
description: '"The Beacon" 信标 — 精密仪器级的手电电商视觉系统（信标橙 × 夜航蓝）'
colors:
  beacon-orange: "#e65300"
  beacon-orange-deep: "#d04a00"
  beacon-orange-text: "#c24700"
  beacon-orange-text-deep: "#ad4000"
  beacon-orange-soft: "#fff1e6"
  night-watch-navy: "#051c2c"
  navy-secondary: "#0d2438"
  navy-soft: "#12293f"
  ink: "#1a2230"
  slate: "#4f5866"
  mist: "#f2f4f7"
  line: "#d5dbe3"
  field-line: "#8b95a3"
  page-white: "#ffffff"
  signal-gold: "#ab7d08"
  star-off: "#7d8896"
  stock-green: "#2fa15c"
  alert-red: "#c93b3b"
  badge-purple: "#7c4ddb"
  badge-amber: "#b45309"
typography:
  display:
    fontFamily: "Archivo, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.01em"
  body:
    fontFamily: "'Aldrich', 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    letterSpacing: "0.22em"
rounded:
  btn: "3px"
  sm: "4px"
  md: "10px"
  lg: "16px"
  pill: "999px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "1rem"
  "4": "1.5rem"
  "5": "2.5rem"
  "6": "4rem"
components:
  button-primary:
    backgroundColor: "{colors.beacon-orange-text}"
    textColor: "#ffffff"
    rounded: "{rounded.btn}"
    padding: "0.65rem 1.6rem"
  button-primary-hover:
    backgroundColor: "{colors.beacon-orange-text-deep}"
    textColor: "#ffffff"
  button-outline:
    backgroundColor: "#ffffff"
    textColor: "{colors.beacon-orange-text}"
    rounded: "{rounded.btn}"
    padding: "0.65rem 1.6rem"
  button-outline-hover:
    backgroundColor: "{colors.beacon-orange-text}"
    textColor: "#ffffff"
  product-card:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  sidebar-card:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "1.4rem"
---

# Design System: Acebeam Storefront

## Overview

**Creative North Star: "The Beacon"（信标）**

整个系统是一支立在夜里的信标：**夜航蓝是夜幕与深水**（通知栏、页脚、技术带、评论带、分销横幅——一切"信任与叙事"区域），**信标橙是那道扫过黑暗的光束**（吸顶导航、主 CTA、角标、链接、active 态、焦点环——一切"被看见"的时刻）。橙色从不铺满页面，它是稀缺的光；蓝色从不喧哗，它是承载光的夜。

**Tone: 精密仪表 / instrument-grade calm**（不是"暗色科技炫光"，也不是"暖棕手作"）。Acebeam 卖的是可被验证的物理能力（射程、光强、流明、IP 等级、10 年保修），界面要像量具与 datasheet：深色区负责"夜与光"的情绪，浅色区负责把数字读准。让按用途与参数选型的买家 3 秒内读出关键数字，顺利走到加购。

**Differentiation（全站唯一的"大胆"之处）**：把射程画成可读的物理量——产品卡与详情页的射程/光强以刻度条 + 等宽数字呈现，长度与 meters 成比例。用户离开后记住"那个把射程当尺子画的店"，而不是"那个橙色的店"。**已落地**：`main.js` §25 渐进增强（读取 `.prod-spec` 既有 Meters 文本注入 `.range-scale`，数据仍以文本为准、标尺 `aria-hidden`）+ `common.css` `.range-scale` 样式；比例基准 = 本页最大射程，同页卡片可横向比较。除射程标尺外一律克制：不做滚动视差、不做常驻循环动效、不做卡片套卡片。

**Key Characteristics:**
- 双色分工严格：橙 = 光（强调/行动），蓝 = 夜（信任/叙事），白与浅灰 = 货架（内容）
- 直角微圆角按钮 + 1px 线框卡片，阴影只在交互时出现（静则平，动则升）
- Archivo 大写宽字距铭牌标签系统，正字距是刻意的仪器感
- 对比度决策以注释写死在 token 旁，是系统的一部分（The Contrast Ledger Rule）
- 签名组件：光学校正数量步进器、箭头形结账步骤条、通栏深蓝品牌铭牌

## Colors

一句话性格：**货架是白与浅灰的，光是一支橙色的，夜是一片深蓝的**。来源 `assets/css/common.css :root`（`--ac-*`，全部实测值；不得绕开变量硬编码）。

### Primary
- **信标橙 Beacon Orange** (`#e65300`，`--ac-beacon`)：**图形档**——眉标横杠、下划线、焦点环、渐变辉光、深色底（夜航蓝）上的橙字与橙图标。白底 3.75:1，非文字元素只需 3:1（WCAG 1.4.11）✅。
- **信标橙·文字档** (`#c24700`，`--ac-beacon-text`)：**仍需白字的橙底，以及橙字铺浅底**——白字铺橙底（角标 New、分页当前页、结账步骤条 done、skip-link、回到顶部、状态 pill、侧栏选中项、移动端折叠导航面板、`order-steps` 深蓝卡内）；橙字铺浅底（白底 5.01、mist 4.54、soft 4.52）。与品牌橙**同色相 22°、同饱和 100%**，只把明度从 45% 压到 38%，肉眼仍是同一支橙。
- **橙底 + 夜航蓝字**（`--ac-beacon` `#e65300` + `--ac-navy`，**4.63:1** ✅，2026-12-15 定的方案 A）：**吸顶导航整条**（含主导航项、激活态）、**主按钮 `.btn-accent`**、`.btn-outline-accent` 悬停填色。这是「保留 PANTONE 166 C 原值又不破 AA」的唯一组合（白字只有 3.75）。代价是三条铁律，破一条整条链路失效：① 橙色必须停在 `#e65300`——压到 `#cc4b00` 深蓝字只剩 3.78；② 橙底 hover 只能**提亮**到 `--ac-beacon-hover` `#ef6014`（5.26），压暗 `#d04a00` 只剩 3.86；③ 深蓝不能提亮——`#0d2438` 上橙字仅 3.47、深蓝字仅 4.22。
- **信标橙·文字档深** (`#ad4000`，`--ac-beacon-text-dark`)：文字档表面的 hover/active（白字 5.98）与链接 hover（浅底 5.98）。规则：hover 必须比常态**更深**，否则「悬停点亮」的视觉语言反转。
- **信标橙·深** (`#d04a00`，`--ac-beacon-dark`)：仅保留给**大号数字**（PDP 售价 27.2px/900、评分 41.6px/900）——WCAG 大号字门槛 3.0，白底 4.50 ✅。
- **信标橙·浅底** (`#fff1e6`)：强调浅色投影面——下拉项 hover、列表 hover、手风琴展开、加号按钮 hover。

### Secondary
- **夜航蓝 Night Watch Navy** (`#051c2c`)：通知栏、页脚、技术带、评论带、分销横幅底色；品牌铭牌通栏色块；购物车角标、done 步骤、view-switch active。深色叙事区。
- **夜航蓝·次级** (`#0d2438`) / **hover** (`#12293f`)：深蓝区渐变过渡与 hover 档。

### Neutral
- **墨 Ink** (`#1a2230`)：主文字、标题、价格。非纯黑（禁止 `#000`）。白底 15.96:1。
- **石板灰 Slate** (`#4f5866`)：次级文字。**彩色底上一律禁用灰字**，改用底色同系深色。白底 7.19:1 / mist 6.35:1 / soft 6.50:1（原 `#5c6b7f` 为 5.36 / 4.93 / 4.91，2026-12-05 去蓝提深）。
- **雾灰 Mist** (`#f2f4f7`)：浅灰分区底、面包屑带、qty 数值内凹底。对白底 1.13:1。**不可再加深**——橙字铺它需 ≥4.5，`#eef1f5` 会掉到 4.42。
- **线灰 Line** (`#d5dbe3`)：**装饰性** 1px 边框与分隔线（卡片轮廓、表格线、区块分隔）。对白底 1.39:1（原 `#e3e7ee` 仅 1.22，卡片轮廓不可辨；2026-12-05 提深）。WCAG 1.4.11 对纯装饰不强制 3:1。
- **控件边界 Field Line** (`#8b95a3`，`--ac-field-line`)：**输入框 / 下拉 / 数量步进器**等「必须被认成控件」的边框。白底 **3.03:1** ✅（1.4.11 要求 3:1）。与线灰分家的理由：2026-12-17 实算发现 `.form-control` 沿用 `--ac-line` 只有 1.39:1，属不达标；取满足 3:1 的最浅同色相蓝灰，观感仍接近原来的细线。
- **页面白 Page White** (`#ffffff`)：页面地面。2026-12-05 起由暖白 `#fffdfb` 改为纯白 —— 原因是 CSS 里已有 49 处字面量 `#fff` 作背景，暖白 / 纯白 / 冷灰三白同屏显脏；**「禁止纯 `#fff` 作大面底色」的旧规则已废止**，全站统一纯白。

### 功能色（受限使用）
- **信号金 Signal Gold** (`#ab7d08`)：星级专用（白底 3.70:1、深蓝底 4.69:1，仅图形达 3.0 门槛）。
- **熄灭星 Star Off** (`#7d8896`)：空心星（从 1.37:1 压深到 3.60:1）。
- **在售绿 Stock Green** (`#2fa15c`) / **警示红 Alert Red** (`#c93b3b`)：状态语义专用，不做装饰。
- **角标紫** (`#7c4ddb`) / **角标琥珀** (`#b45309`)：仅限商品角标（Coming Soon / Limited）的豁免色，不得用作界面强调色。

### Named Rules
**The One Beam Rule（单光束规则）。** 全站唯一 accent（旧档原文）+ 每屏只允许一个主要橙色焦点区：吸顶橙条之外，页面主体的橙必须克制为 CTA/角标/链接级点缀；深蓝区允许 radial 信标辉光；技术带的左橙右蓝线性渐变是 2026-11-08 效果图批次批准的第二处合法渐变（文字必须落纯蓝侧，见 Components）。第二强调色永远不存在。

**The Contrast Ledger Rule（对比度台账规则）。** 任何新增或修改的颜色 token，必须在 `:root` 注释里写明对白底/相邻底色的 WCAG 对比度结论。**对比度契约**：**橙底上的文字只有三种合法组合**——① 品牌橙 `#e65300` 底 + 夜航蓝字 **4.63**（吸顶导航、`.btn-accent` 及其 hover 5.26）；② 文字档橙 `#c24700` 底 + 白字 **5.01**（角标、分页、步骤条、skip-link、回到顶部、状态 pill、移动端折叠面板）；③ 浅底 + 文字档橙字（白底 5.01 / mist 4.54 / soft 4.52），全部达 AA 正文 4.5。**白字压 `#e65300`（3.75）与深蓝字压 `#c24700`（3.47）都是禁区**；非文字的橙（横杠、下划线、焦点环、辉光）留在 `--ac-beacon` `#e65300`，白底 3.75:1 满足 1.4.11 的 3:1。历史教训：曾以「700 字重 + .82rem 属大号粗体」自我豁免 3.75:1，但 WCAG 大号字门槛是 **≥18.66px 粗体或 ≥24px**，`.82rem`=13.12px 不构成大号字——该豁免注释已从 `common.css` 删除。深色夜航蓝带上的橙字**必须留在 `#e65300`**（压 navy 4.66 ✅；`#c24700` 只有 3.47 ❌），新增深蓝带时记得为 `.eyebrow` 这类通用规则写覆盖；**照片暗色遮罩上的橙字同理**（`.cat-tile-overlay` 的 `rgba(5,28,44,…)` 渐变本质就是 navy 遮罩）。现存四处覆盖：`.review-band .section-head .eyebrow`、`.tech-band .eyebrow`、`.feature-stats .stat strong`、`.cat-tile-cta`（`home.css`，曾被一刀切迁移成 `#c24700` 退到 3.47 后回滚）。**`<meta name="theme-color">` 不属于对比度契约**（它不承载文字，浏览器会按亮度自行挑深/浅色 chrome 图标），它的唯一口径是**等于用户滚动时实际贴在浏览器工具条下的那条 chrome**：本页 `topbar` 是 navy 但只在 38px 处存在、滚动即消失，吸顶 `.site-header` 的 computed background 是 `--ac-beacon` `#e65300`（方案 A，2026-12-15 起），所以 59 页写 `#e65300`。改头部底色时必须同步改它，否则工具条与吸顶条之间会出现橙色接缝 —— 2026-12-17 实测过一次反面案例：头改 `#e65300` 而 meta 留 `#c24700`，两条橙之间只差 **1.34:1**，既不同色、也不是有意对比，读作一条脏边。

**半透明层与罩层台账（2026-11-08 实测增补）。** 罩层/辉光的 alpha 不是 token（豁免见 D11），但对比度结论仍归台账管辖：

| 层 | 实测 | 门槛 | 结论 |
|---|---|---|---|
| Newsletter 边框 `rgba(255,255,255,.45)` | 压 navy 4.41 / 压框底 3.55 | 图形 3.0 | ✅（旧 .18 仅 1.74 ❌ 已废） |
| Newsletter placeholder `.55` 白 | 压框底 4.80 | 正文 4.5 | ✅（旧 .5 仅 4.15 ❌ 已废） |
| 分销横幅辉光 `at 50% 100%` | eyebrow 落纯 navy 4.63；段落 .74 白 9.72 | 正文 4.5 | ✅（辉光在顶部时 eyebrow 4.05 ❌——基色仅 4.63，任何 alpha>0 的顶部辉光都不行） |
| 技术带渐变文字侧 | eyebrow 位于渐变 x≈0.55（已入纯 navy 段）4.63 | 正文 4.5 | ✅ |
| Hero 罩层（桌面左护右透 / ≤991px 加重） | 最差正文 hero-sub（375px）4.67；大号橙 em 4.06–4.96 | 正文 4.5 / 大号 3.0 | ✅ |
| Hero 徽章实底 navy | 橙字 4.63 | 正文 4.5 | ✅（半透明橙底抬亮度，橙字掉到 4.3 ❌ 已废） |
| 分类瓦片罩层 `transparent 52% → navy 80%` | 白字名称 ≥13.2；橙 CTA 4.63 | 大号 3.0 / 正文 4.5 | ✅ |

**禁色**：AI 紫/蓝渐变、青蓝霓虹、纯黑阴影。需要新色时只用 `oklch()` 从既有色相派生，不得引入新色相。

## Typography

**Display Font:** Archivo（回退 "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif）
**Body Font:** Aldrich（同一回退栈）
**Label Font:** Archivo 微铭牌（大写 + 宽字距），无独立字体

**Character:** 仪器铭牌配工具书正文——Archivo 的硬朗几何承担"设备铭牌"角色（导航/按钮/价格/区块标题/读数），Aldrich 承担阅读与说明。全部自托管 woff2，`font-display: swap`。进入页面的是 Archivo（display）与 Aldrich（body）两个家族；Aldrich 原为休眠资产，2026-11-20 启用（仅改 `--font-body`）；Source Sans 3 的 `@font-face` 保留但不再被引用。Aldrich 只有 400 单字重，`strong`/700 由浏览器合成粗体。

### Hierarchy
- **Display**（Archivo 800–900, clamp(1.4rem, 2.6vw, 2rem)+, 大写, +.01em）：区块标题、hero 标题、深蓝带标题。
- **Headline**（Archivo 800, clamp(1.5rem, 3vw, 2.2rem)）：页面 H1（page-band）。
- **Title**（Archivo 700, .92rem / 1.35）：商品卡标题（两行截断）。
- **Body**（Aldrich 400, 1rem / 1.6）：正文；导语 .95rem/1.8 石板灰；行长上限 <80 字符；H1 与正文比 ≥2.5×，尺度用 `clamp()` 流式。
  - `ch` 校准（**2026-12-17 用 Aldrich 实测**）：62ch 在 16px Aldrich 下 = **724px**，装 `.95rem` 导语得 **79.2（p1）/ 86.0（p2）字符/行——p2 已破 80 上限**（旧值按 Source Sans 3 校准：76ch≈105、68ch≈86、62ch≤80）。`ch` 是「0 的宽度」不是平均字符宽，换字体后必须重测。**首页 `#guide` 导语例外**：≥992px 改双列，`max-width` 解除 62ch 上限、行长交给列宽（`common.css` 的 62ch 是为单列设的）——实测 1440 下每列 627px = 66.0 / 64.5 字符/行；992 下 447px = 49.5 / 51.6；**<992px 回落单列**（79.2 / 86.0，与全站一致）。其余页（`.distributor-inner p` 等）仍为单列 62ch。
- **Label**（Archivo 700, .64–.82rem, +.06em–.22em, 大写）：眉标（.22em）、导航项（.1em）、按钮（.08em）、侧栏标题（.14em）、角标（.08em）。

### Named Rules
**The Instrument Plate Rule（铭牌规则）。** 需要"读取为设备"的文字（导航/按钮/角标/侧栏标题/区块标题）一律 Archivo 大写 + 正字距（+.06em–.22em）。标题字距是**正的**（+.01em），刻意为之——不要改成紧排。

**The Tabular Numerals Rule（等宽数字规则）。** 价格、流明、candela、射程、表格金额一律 `font-variant-numeric: tabular-nums`，保证数字右端对齐可比较。（已在 `common.css` 统一落地，见 D3。）

### 禁止
为"高级感"临时上衬线；在 sans 标题里塞斜体衬线词强调（用同族 bold/italic）；在每个 section 标题上方加 ALL-CAPS 眉标签——**现有 `.eyebrow` 属存量冻结：已有页面不强制拆除，新增区块不得再加**。**假斜体已修**（2026-10-31）：hero 的 `em` 强调改为非斜体（色彩 + 字重，`home.css`），两套字体都没有真斜体面；唯一保留的合成斜体是 `.review-card blockquote`（引语排版惯例，小字号可接受）。

## Layout

Bootstrap 5 栅格之上的宽场布局：标准容器阶梯（540/720/960/1140/1320），**≥1580px 视口放宽到 1560px**（1400–1579px 刻意不动，避免容器退化贴边，1366/1440 笔记本在此区间）。**阈值不取 1560 的原因**：桌面端纵向滚动条会吃掉约 10px，1560px 的窗口实际可用宽度只有 ~1550px，容器反而被顶出 2px 横向滚动（旧值实测复现，已改）。区块纵向呼吸 `clamp(2.6rem, 5vw, 4.4rem)`（section-pad），次级 `clamp(2rem, 3.5vw, 3rem)`。

吸顶导航（sticky, z-1030）+ 38px 通知栏构成双层头；锚点统一 `scroll-margin-top: 96px`。商品区 1/2/4 列栅格，分类瓦片 1/2/3 列；密度中等偏松：卡片内 padding 1.1–1.4rem，栅格 gap 1.5rem。**导航紧凑档覆盖 992–1399px**：992–1199（容器 960px）用 .73rem / 搜索框 132px；1200–1399（容器 1140px）用 .74rem / 165px —— 未压缩的整行导航需 ~1223px，在这两档都会顶破容器（1200px 实测溢出 55px、1280px 15px、992px 30px，购物车角标被推出屏幕），1400px 起容器升到 1320px 才恢复完整尺寸。断点沿 Bootstrap（576/768/992/1200/1400）+ 自定义 1580。

**间距刻度**：`--sp-1..6` = .25/.5/1/1.5/2.5/4rem——**必须真正使用**，形成"紧凑成组—宽松分组"的节奏。区块纵向呼吸由语义 token 承载：`--section-y`（2.6→4.4rem）/`--section-y-sm`（2→3rem），`.section-pad`/`.section-pad-sm` 直接引用它们，页面不再各自硬编码 clamp。分隔优先用负空间与分隔线，**不要给每块内容套圆角卡片**；内容列左对齐优先，**不要把一切都居中**。（刻度落地进度见 Deviations D1。）

**横向溢出防线（2026-11-08 审计收口）**：`html` 与 `body` 同写 `overflow-x: clip`——clip 不产生滚动容器，sticky 头部不受影响；禁止 `hidden`（会造滚动容器）与 `100vw`。溢出要修根因：flex 子项 `min-width:auto` 曾把 320px 档顶出 3px，修法是 `.service-item > div { min-width: 0 }`，clip 只是最后防线。skip-link 用 `transform: translateY(-120%)` 藏起（`left:-999px` 会把布局撑出屏幕 999px）。

## Elevation & Depth

**静则平，动则升。** 静止卡片平坦：白底 + 1px 线灰边框，无阴影。抬升只发生在三种时刻：① 卡片 hover（translateY(-4px) + shadow-md + 边框转橙）；② 浮层（下拉菜单、回到顶部）；③ 角标微投影。阴影全部用夜航蓝着色而非黑灰——影子也属于这个夜。禁止纯黑阴影、禁止新增第三种阴影值。

### Shadow Vocabulary
- **shadow-sm**（`0 2px 10px rgba(5,28,44,.06)`）：轻微浮起，备用档。
- **shadow-md**（`0 8px 28px rgba(5,28,44,.10)`）：卡片 hover、下拉菜单、回到顶部。
- **header glow**（`0 3px 14px rgba(208,74,0,.28)`）：吸顶橙条专属投影，影子带橙——光下的影子。
- **badge micro**（`0 2px 8px rgba(5,28,44,.2)`）：商品角标专属微投影。

### Named Rules
**The Flat-At-Rest Rule（静则平规则）。** 卡片静止时禁止阴影；阴影是交互的回应（hover/focus/浮层），不是装饰。豁免仅限浮层元素与商品角标。

## Shapes

**直角微圆角的仪器感，圆角只给容器。** 按钮 3px（--btn-radius，代码注释明示"参照效果图为直角微圆角，非胶囊"）；小控件 4px（radius-sm）；内容容器 10px（radius：下拉、手风琴组）；大容器 16px（radius-lg：商品卡、侧栏卡）。胶囊 999px 保留给"小而圆"：角标、标签云、newsletter 输入框、回到顶部。禁止胶囊与全站统一大圆角混用。

边框语言：1px 线灰一统天下；两处破格——选购指南卡顶部 3px 橙杠（border-top）、侧栏标题下 2px 橙杠。签名几何：结账步骤条 clip-path 箭头形分段（首尾特判），窄屏只留序号不横向滚动。

## Components

### Buttons
- **Shape:** 直角微圆角（3px），非胶囊。
- **Primary（btn-accent）:** 品牌橙原值底（`--ac-beacon` `#e65300`）+ **夜航蓝字** 4.63:1（方案 A），Archivo 700 大写 +.08em，.82rem，padding .65rem 1.6rem；hover/active 提亮到 `--ac-beacon-hover` `#ef6014`（5.26），**不压暗**（压暗橙会让深蓝字跌破 4.5）。白字压橙只有 3.75，已废止。
- **Outline（btn-outline-accent）:** 白底文字档橙字橙框（`--ac-beacon-text`，白底 5.01）；hover/active 填品牌橙底并换深蓝字（4.63），与主按钮同色系，避免同屏两种橙。
- **Navy（btn-navy）:** 深蓝底白字；hover `#0d2438`。
- **Qty 步进按钮:** 44×48px，+/− 伪元素画等粗笔画（光学校正），hover 橙浅底，focus 内嵌 2px 橙环。
- **Focus:** 全局 `:focus-visible` **3px 实色**信标橙外环 + 2px offset（半透明 .45 环对浅底仅约 1.9:1，不达 WCAG 1.4.11，故用实色）；`.hero`/`.site-footer`/`.page-band` 换白环。`.btn` 上的焦点用同特异性 `.btn:focus-visible` 覆写 Bootstrap 的 `outline:0`（D4 已闭环）。
- **尺寸体系:** 三档一律走 `--bs-btn-*` 变量：默认档挂在 `.btn-accent:not(.btn-sm, .btn-lg)`（特异性 0,2,0，压得住基础 `.btn`），`.btn-sm`/`.btn-lg` 各自显式覆写——不要用 `:where()`，其 0,0,0 会被基础 `.btn` 反压（D6 已闭环）。

### Badges / Tags
- **Style:** 胶囊，.64rem Archivo 700 大写 +.08em，白字；语义取达标色（New=橙、Hot=红、Anniv=深蓝、Coming Soon=紫、Limited=琥珀）。
- **State:** 商品卡左上 12px 定位 + 微投影；白字底色必须 ≥4.5:1（台账规则管辖）。

### Cards / Containers（商品卡 = 签名组件）
- **Corner Style:** 16px（radius-lg）。
- **Background:** 白底 + 1px 线灰边框，静置无阴影。
- **Shadow Strategy:** hover translateY(-4px) + shadow-md + 边框转 45% 橙；图片 scale(1.05)，底部 CTA 同步点亮橙浅底——"整卡可点"无需找按钮。
- **Internal Padding:** 1.1rem 1.2rem 1.3rem；内部 grid 四行：规格行（圆点分段）→ 两行截断标题 → 价格（Archivo 900 1.2rem）与评分同行两端 → CTA 贴底。

### Inputs / Fields
- **导航搜索:** 白底无边框 4px 圆角，内嵌右侧 32×30 搜索钮；placeholder 石板灰。
- **Newsletter（深蓝区）:** 半透明白 8% 底 + 45% 白边框胶囊（压 navy 4.41:1、压框底 3.55:1，图形门槛 3.0）；placeholder 55% 白（压框底 4.80:1，正文门槛 4.5）。旧 18% 边框 / 50% placeholder 不达标已废（台账见 Colors）。
- **Qty 分段控件（签名）:** 三段式——按钮 | 内凹雾灰数值框（左右 1px 分隔）| 按钮；focus-within 橙框 + 3px 14% 橙光晕。
- **表单焦点范式:** 边框转文字档橙 + 橙光晕——`.form-control`（`border-color` + `.2rem`/12%），`.qty-control:focus-within`（`3px`/14%）；两处数值不同是有意的（输入框面积大，光晕略淡即可）。

### Navigation
- **Style:** 吸顶整条**品牌橙原值 `#e65300`**（方案 A，2026-12-15）；品牌铭牌为通栏深蓝色块（负 margin 顶天立地贯穿橙条，高≈59px，无圆角——不是贴纸）。导航项与工具图标用**夜航蓝字/描边**（`#051c2c` 压 `#e65300` = 4.63:1，达 AA 正文），hover/active 底部 2px **夜航蓝**杠 scaleX 展开。**禁止把导航字改回白字**：白字压 `#e65300` 只有 3.75（当年「大号粗体」自我豁免已被判定站不住）。
- **Dropdown:** 白底 10px 圆角 + shadow-md；项 hover 橙浅底橙字。
- **Mobile:** ≤991.98px 折叠为**文字档橙 `#c24700` 底 + 白字**（5.01）的手风琴面板——比吸顶条深一档做分层，**面板内导航项与图标按钮必须反白**（深蓝字压 `#c24700` 只有 3.47，D15 已闭环）；一级导航与工具钮的焦点环改白环（5.01），面板内白底弹层（mega 菜单/下拉）仍用深蓝环。搜索框整行，工具钮右对齐。
- **8 项一级导航（2026-11-20）**：`All Products · New · Warehouse · Holiday · Technology · Reviews · EXPLORE · Affiliate`。项数从 6 增到 8 后，未压缩尺寸（.8rem/.5rem padding + 220px 搜索框）在容器 1320px 内放不下，故按容器阶梯分三档压缩，全部实测「购物车角标不出容器」：992–1199（.68rem/.24rem、搜索 100→112px、brand img 24px）、1200–1399（.7rem/.38rem、搜索 145px）、1400–1579（.72rem/.44rem、搜索 165px——容器仍是 1320，未压缩会溢出 111px）；≥1580 容器升到 1560px 才回到未压缩尺寸。
- **All Products mega menu（自研 DOM，非复用线上 ec-category-menu）**：`.nav-item-mega > .mega-menu`，白底 + 顶部 4px 信标橙 + shadow-md，宽 `min(660px, 100vw-2rem)`；头部一行 `SHOP BY CATEGORY` + `VIEW ALL PRODUCTS →`，下接 2×4 网格，8 项走「序号 01–08 / 大写标签 / 右侧箭头」三栏。**展开三态**：`:hover`、`:focus-within`（键盘 Tab 进面板不塌）、`.mega-menu.show`（Bootstrap 把 `.show` 加在菜单元素上，不是 `<li>` —— 只写 `.nav-item-mega.show > .mega-menu` 永远不命中，触屏点击展不开）。≤991.98px 面板改为静态单列白卡，靠 `.show` 展开。

### Page Band（二级页页头，55 页）
- **Style:** **夜航蓝底 + 白字**（`h1` 17.37、描述 `.78` 白 ≈10.84、面包屑链接用品牌橙 `#e65300` 4.63、当前项白字 17.37、分隔符 `.5` 白）；右侧内联面包屑以 `1px rgba(255,255,255,.22)` 竖线与标题分隔。
- **Why navy:** 首页之外 55 页的"第一屏标题区"承担深色叙事，与顶部橙色吸顶条形成橙→蓝的呼吸节奏；白底页头会让每页首屏变成"白上加白"（灰蒙蒙报告成因 #3）。**2026-12-17 曾误回滚成白底，已改回**（同时 `.page-band :focus-visible` 的白环只在此蓝底上成立——改白底必须同步撤环）。
- **窄屏:** ≤767.98px 收 padding 到 `1.5rem 0 1.3rem`，面包屑去掉左竖线与内距，靠 `align-self:flex-start` 顶对齐换行。

### 分类浏览（左右两栏，2026-11-20）

布局蓝图 `docs/themes/categories-navigation.html`：`aside.col-lg-3`（一级分类）+ `col-lg-9`（当前分类商品列表），左栏点选或 URL hash 切换右栏，列表前端分页。

- **左栏**：`.sidebar-card > .side-list`，9 项 = All Products + 8 个一级分类，每项 `a[data-cat]` 且 `li` 自带 `id`（`#edc`/`#tactical`/`#rail-mounted`…），顶部 All Products 子菜单即用这些锚点落位。
- **右栏**：`.list-toolbar`（计数 + 排序 + 视图切换）→ `[data-shelf][data-page-size="6"]` → `[data-catalog-pagination]` → `.catalog-note` 脚注。
- **分页**：每页 6 张，切页后计数改写成「Showing 7–12 of 12 loaded lights」，末页 Next 置灰；页数 ≤1 时整个分页条不渲染。空结果写成「No loaded unit in this selection」，**不写 Showing 0–0 of 0**。
- **空态说真话**：该分类没有已加载样机时，点名「No demo unit is loaded for LED Headlamps in this prototype — the full catalogue lists 7 of them.」，不造卡片、不写「加载中」。
- **带 hash 直进**：浏览器原生锚点会把页面滚到左栏那个 `<li>`，标题与计数行被留在视口外 ⇒ deferred 脚本在 `load` + rAF 之后按「sticky 头高度 + 8px」把区块顶对齐。

### 首页 Hero 与深色带（2026-11-08 效果图批次）

客户反馈「网页打开灰蒙蒙」的根因是**半透明暗层整幅罩亮照片**；本批次的处理原则是**罩层只护文字区，其余全透保照片饱和度**。以下均已浏览器实测（证据 `.hallmark/after/`）：

- **Hero 罩层**：黑舞台产品图 + 左护右透 `linear-gradient(100deg, rgba(5,28,44,.92) 0%, .6 42%, 透明 70%)`；≤991.98px 加重为 `.95 → .92 @60% → .6 @100%`（cover 裁切后光束会落进文字区）。禁止整幅均匀罩层回潮。
- **Hero 高度**：桌面 `clamp(540px, 76dvh, 700px)`；≤767.98px 改 `height:auto` + `min-height: clamp(460px, 68dvh, 560px)` 由文案撑开（320px 档文案实测 595px，旧固定 460px 会把 CTA 裁掉）；caption `padding-block: 2.6rem 4.8rem` 给分页/暂停钮让出通道。dvh 跟随移动端地址栏收放；不支持的老浏览器该声明失效、由内容高度兜底——**不写 vh 回退**（Hallmark 6a）。
- **Hero 徽章**：实底 navy + 50% 橙边（半透明橙底抬亮度，橙字掉到 4.3 ❌）。
- **分类瓦片**：罩层只护底部文字区 `linear-gradient(180deg, transparent 52%, navy 80%)`，上半幅保持原图饱和度；底 stop 实底 navy 保橙 CTA 4.63。
- **技术带（2026-12-17 重做）**：改为对标官网 `.home-adv` 的**满宽剖面照片带**（`adv-for-product-after.webp`，1872×500），文字压照片左侧黑区、底部接一条 4 列读数条（`.tech-adv` + `.tech-adv-specs`，同在 `#technology`）。详见下方「Technology 照片带」小节；旧的三色横向渐变 `.tech-band` 已删除。
- **评论卡**：6% 白底 + 12% 白边，**无 backdrop-filter**（玻璃拟态禁令，审计 29 已收口）。
- **区块底**：`.category-explore` / `.news-section` 用 `--ac-white`（纯白）；组件内部白底豁免不变。
- **图像槽位**：`hero-stage-01.webp` / `hero-night-03.webp` 为 AI 生成占位图，待客户原图（D13）；`proud.webp` 已退出首页可见区域，仅 og/twitter meta 引用；`tech-exploded.webp` 随技术带重做**已退出引用**（改由 `adv-for-product-after.webp` 承担，后者源自客户提供的 1872×500 宽幅剖面图，非 AI 生成）。

### Technology 照片带（2026-12-17，对标官网 `.home-adv`）

结构：`section.tech-section#technology` > `div.tech-adv`（照片 + 文字）+ `div.tech-adv-specs`（读数条）。

- **图片必须是 `<img>`，不是 CSS `background-image`**。同一元素承担两种角色：≥1200px 绝对定位当背景层，<1200px 回文档流当独立图带。背景图无法进文档流（否则得为移动端复制 DOM 或用固定高度把白字压回照片上），且失去 `alt` / `loading="lazy"` / 将来按断点换构图（`<picture>`）的能力。这张剖面图是**内容论点**，不是装饰。
- **文字必须在照片自己的黑区里**：原图左侧 x<630/1872 = **33.6%** 实测为纯黑（亮度 0.000）。文字列 `margin-inline-start: clamp(.75rem, 5vw, 6rem)` + `max-width: min(27vw, 34rem)`，1200–1920 全区间右边界距黑区边缘留 19–30px。**不要改回居中 `.container`**（≥1580 时容器左边距 168px，会把文字推进产品区，1920 实测白字最坏 1.34:1）；**不要用 `padding-inline-start` 做锚定**（border-box 下会被 `max-width` 吃掉，列宽凭空少 70px，标题多折 2 行、区块被文案撞高后发现横向裁图 14%）。
- **高度**：`min-height: clamp(340px, 26.7vw, 500px)`（26.7vw ≈ 1÷(1872/500)，1400–1920 与整幅原图等比例、`object-fit: cover` 零裁切，实测 cropW/cropH 均 0%）。用 `min-height` 而非定高：文案更长时区块自己变高，绝不裁字。
- **罩层**：只留左下角一抹 `radial-gradient(78% 96% at 0% 100%, .88 → .55@38% → 透明@70%)`，唯一作用是压住照片左下的橙辉光（否则橙色 CTA 糊在橙底上）；黑区本身已 21:1，**不要再加重径向罩层**。底边 `.tech-adv::after` 16% 渐隐回 navy，与读数条无缝。
- **对比度实测**（遮罩合成后，逐像素）：文字区白字 11.24–21.00:1，全断点最坏 11.24（1200px），远超 AA 4.5。
- **响应式**：≥1200 文字压图；<1200 图文脱开——文字落纯 navy（内衬还原页面栅格），图片单独成 `aspect-ratio: 2.8/1` 的 `cover` 条（16:9 会横向裁 52% 切掉尾盖，2.8:1 只裁 ≈25%）；读数条 4 → 2（<1200）→ 1 列（<576）。
- **读数条**：原竖排 4 条技术点搬到底部横排，文案一条不丢，navy 底、标题白字、描述 62% 白（7.27:1）。

### 结账步骤条（签名）
箭头形分段进度（clip-path，首段平头、尾段平尾）：待办=雾灰底石板字、active=橙底白字、done=夜航蓝底白字（序号后缀"."→"·"）；窄屏收起步骤名只留序号。

### 侧栏卡
白底 16px 圆角；标题微铭牌 + 左侧 8px 橙方块 + 底部 2px 橙杠；列表项 8px 圆角 hover 橙浅底，active 橙底白字。

### 首页分类 mosaic 与博客 4 卡（2026-11-20，对齐 beacon 主题）

权威源是 `nop50-lts` 的 `beacon` 主题首页（`Themes/beacon/Views/Home/Index.cshtml` + `HomepageCategories/Default.cshtml` + `_HomepageBlogGrid.cshtml`），本目录按它回同步；数值以 `http://localhost:52124/` 实测为准。

- **分类区**：`.section-pad.category-explore` 包 `h2#catHeading` + `<span class="cat-title-accent">` 双色标题 + `.section-desc.mx-auto`，主体是 6 卡非对称 CSS Grid（`.cat-mosaic`，`grid-template-areas`：`hp hp hp tac tac tac` / `hp hp hp edc edc edc` / `hd hd lep lep dv dv`），顺序 high-power → tactical → edc → headlamps → lep → dive。效果图无 eyebrow / Browse All，**不要加回来**。
- **博客区**：`.blog-section`（白底）→ `.section-head.text-center` 里 h2 内嵌 `.blog-heading-link`（整标题即链接）+ `.blog-title-accent` → `.blog-grid` 4 列竖卡。单卡结构 `article.blog-card > a.blog-media + div.blog-body`，body 依次是 `<time>`（长日期，如 `Saturday, August 8, 2026`）、`h3 > a`（2 行截断）、`p`（2 行截断）、`a.btn.btn-accent.btn-sm.blog-more`（文案 `More Info`，与 beacon 的 `Acebeam.Home.Blog.MoreInfo` 同值，居中约 62% 宽）。实测列宽 309px、卡高 390px、区底 `rgb(255,255,255)`，与 beacon 一致；≤1199.98px 转 2 列，≤575.98px 转 1 列。

## Do's and Don'ts

### Do:
- **Do** 把信标橙当稀缺资源：一屏一个焦点区，其余点缀到 CTA/角标/链接为止（The One Beam Rule）。
- **Do** 新增颜色时在 token 注释写对比度结论（The Contrast Ledger Rule）。
- **Do** 用夜航蓝着色阴影；深蓝区允许 radial 信标辉光与技术带获批的左橙右蓝渐变。
- **Do** 保持深色叙事带与浅色购物区的交替节奏。
- **Do** 使用 `--sp-*` 间距刻度与 `--ac-*`/`--radius-*`/`--shadow-*` token，不用字面量；流式用 `clamp()`。
- **Do** 共享组件基样式进 `common.css`（qty 步进器曾因留在页面 CSS 导致购物车页退化）。
- **Do** 改数值后跑 `node tools/check-data-source.js` 退出 0。
- **Do** 改完在浏览器里实测（不用 curl 结论替代浏览器结论）；交互元素真的点一次。

### Don't:
- **Don't** 引入第二强调色相；角标紫/琥珀是商品角标专属豁免。
- **Don't** 用纯黑做阴影。（页面底已改纯白 `#ffffff`，旧「禁用纯白做页面底」规则于 2026-12-05 废止，见 Neutral 段。）
- **Don't** 把按钮做成胶囊（3px 是效果图谱系决定）。
- **Don't** 给静止卡片加阴影（The Flat-At-Rest Rule）。
- **Don't** 渐变文字、玻璃拟态、彩色零偏移光晕、青蓝霓虹。
- **Don't** 紧排标题（正字距铭牌感是本系统的字声）。
- **Don't** 新增区块加眉标签（存量冻结）；不用箭头"→"当按钮后缀（index.html 按效果图存量保留，待拍板，见 Decisions）；不卡片套卡片。
- **Don't** 臆造规格、SKU、创立年份、目录规模——冲突条目等真人拍板。
- **Don't** 用系统字体顶替 Archivo/Aldrich 的展示角色。

## Motion

- 只在**一次编排好的入场**上用动效（Hero 文案分级出现）；**逐节滚动 fade-up 是默认 AI 腔，禁止**（D9 已闭环：全站 `.reveal` 类与对应 CSS/JS 均已移除，grep 0 命中）。
- 缓动只用 ease-out-quart/quint/expo；禁止 bounce/elastic；只动 `transform`/`opacity`，不动画 width/height/padding/margin。
- 动效只回答"发生了什么"（展开、确认、数量变化），不做无人触发的常驻微动效。
- `prefers-reduced-motion` 已在 CSS 与 JS 双端处理，任何动效改动不得回退。
- **首页 hero 轮播自动播放是「常驻动效」的唯一例外**（内容轮播非装饰），受 Interaction Contracts 的暂停契约管辖；分页 bullet 只过渡 `background-color`，宽度变化瞬跳（不动画 width）。颜色过渡（background-color/border-color/color）是合法交互反馈；禁止的是 `transition: all` 与布局属性动画（2026-11-08 审计已把三处 `transition: all` 改成显式属性列表）。

## Interaction Contracts

- 每个可点元素必须真的可点：新增/修改交互后在浏览器点一次，不接受"看起来能用"。
- 焦点可见：任何新组件实测 `getComputedStyle(el).outlineStyle`（D4 修复前尤其重要）。
- 触控目标 ≥44px（购物车步进器已达标，保持）；搜索框字号 ≥16px 防 iOS 聚焦缩放。
- 空态教用户怎么用，错误态说明怎么修，不做只有转圈的加载。
- **`href="#"` 只允许出现在「JS 驱动控件」上，且必须同时带 `data-*` 钩子**（分面、移除行、tab 跳转等）。纯导航一律指向真实页面；没有目标就不做成链接（用 `<span>`）。审计按「有无 `data-*`」判定，不按 `href="#"` 计数。**现状 0 处**：`search.html` 4 个价格分面已改指 `#results`，其余 JS 控件均为 `<button>`。
- **表单校验态由 main.js 统一注入**：所有 `required` / `pattern` 字段在提交时生成 `.invalid-feedback` + `aria-invalid` + `aria-describedby`，聚焦首个错误并 toast；错误文案必须说「怎么修」，不用浏览器默认气泡。深色页脚（`#051c2c`）上的错误色用 `#ffb3a4`/`#ff8d78`（品牌红在深蓝上只有 3.45:1）。
- **数字要么可推导，要么不写**。分面计数、结果数、套装合计一律从真实卡片/`products.js` 算出；禁用 JS 时静态值必须等于算出来的值（`search.html` 价格分桶 (0)(1)(3)(2) 即为此例）。做不到就删掉这个数字，不要留「107 results + 9 页分页」这种点了没反应的编排。
- 步进器下限认 `<input>` 自己的 `min`（单买 `min="1"`，分组/套装行 `min="0"` 表示「这一件不要」），不要用全局常量把用户输入的 0 夹回 1。
- 分享/复制链接一律用该页 `<link rel="canonical">`，不用 `location.href`（本地预览是 `127.0.0.1`，复制出去对别人无意义）；剪贴板不可用时给可执行的下一步，而不是只说「Copy failed」。
- **自动播放内容必须有暂停控件（WCAG 2.2.2，2026-11-08 落地）**：首页 hero 右下角 44px 暂停/播放钮（`aria-pressed` + 双图标切换）；焦点进入英雄区即暂停、移出恢复（**焦点在钮本身除外**——否则点播放后焦点滞留，autoplay 起不来）；用户手动暂停后，hover 的暂停/恢复不得复活它；`prefers-reduced-motion` 时 autoplay 关闭且按钮保持 `hidden`；禁 JS 时 Swiper 不初始化、无 motion、按钮 `hidden`。新增任何自动轮播/跑马灯必须复刻此契约（实现见 `main.js` hero 段，状态机已浏览器实测）。

## Accessibility Floors

- WCAG 2.1 AA 基线；每页恰好一个 `<h1>`，标题层级不跳。
- 键盘全程可达；skip-link 保持；tabs/accordion/dropdown 的 ARIA 语义与真实 DOM 匹配——**写 `role="tab"` 必须有 `role="tablist"` 祖先**（D5）。
- 装饰性 SVG（页脚联系图标、回到顶部箭头等）一律 `aria-hidden="true"`；轮播分页/箭头由 JS 补 `aria-label`，禁 JS 时不残留误导语义。
- **控件边界 3:1（1.4.11）:** 输入框 / 下拉 / 数量步进器的边框走 `--ac-field-line` `#8b95a3`（白底 3.03 ✅）；`--ac-line` `#d5dbe3`（1.39）只允许做装饰性轮廓（卡片、表格线、区块分隔）——两者 2026-12-17 分家，不要再合并。
- **焦点环按底色分工（1.4.11 / 2.4.7）:** 默认橙环 `#e65300`（白底 3.75）；`.hero`/`.site-footer`/`.page-band` 与**移动端折叠面板**内改白环（5.01）；**吸顶橙条**内与白底弹层（mega/下拉）内改深蓝环（4.63 / 17.37）。橙环贴橙底只有 1.00、贴 `#c24700` 只有 1.34 —— **新增任何深色或橙底区块时，必须同时登记一条焦点环覆盖**，否则那一块对键盘用户等于没有焦点。
- 图片必须有 `width`/`height`、`decoding="async"` 与有意义 `alt`。
- 动效尊重 `prefers-reduced-motion`。

## Multilingual / hreflang contract

下游 nopCommerce 5.0 主题与 Next.js 商城在 `https://www.acebeam.com/` 上线多语言时，按本节执行。**当前静态原型只有英文版**：59 页 `<head>` 已恢复 `en` + `x-default` 两条真实声明，`zh-CN` 有意缺席——等中文版可访问后再成组补齐，不提前声明不存在的 URL。

- **URL 用路径前缀**：`/en/…`、`/zh/…`（nopCommerce 的 language SEO prefix 或独立商店域名）。不要用 `?language=zh`：容易与 `?q=`/`?page=` 的参数规则、canonical 和缓存键混在一起；路径前缀也更适合 CDN 与 hreflang。
- **canonical 按语言自指**：英文页 canonical 指向 `/en/…`，中文页指向 `/zh/…`。禁止所有语言共用英文 canonical——那会和 hreflang 直接冲突。
- **每页输出完整集群，含自身**：英文页声明 `en`、`zh-CN`、`x-default`；中文页同样声明三条。缺一条就会让 Google 忽略或误判整组。
- **`x-default` 指向默认版本**：Acebeam 取英文首页（或独立语言选择页），不指向某个具体 SKU。
- **只声明可抓取的真实 URL**：中文版发布前不写 `hreflang="zh-CN"`；语言切换器必须是 `<a href>` 可抓取链接，不用 cookie/JS 自动跳转替代索引信号。
- **`<html lang>` 与页面语言一致**：中文页 `lang="zh-CN"`，英文页 `lang="en"`；hreflang 值使用 `en` / `zh-CN`。
- **sitemap 同步**：多语言上线后，每个 `<url>` 配完整 `xhtml:link` 组，或按语言拆分 sitemap；`lastmod` 按语言各自维护。当前单语言阶段 sitemap 不写 alternates（自指没有信息量）。
- **robots.txt 不能挡住语言路径**：现有规则只 disallow `?q/?sort/?page/?view/?price`，`/zh/` 路径可抓取；新增语言路径时不要误加 Disallow。
- **实现位置在模板，不在页面**：nopCommerce 主题应从语言列表与本地化路由生成上述标签，禁止逐页硬编码；本目录 59 页的写法是**输出形状参考**，不是最终数据源。

参考输出（当前英文占位，`zh-CN` 上线后追加一条）：

```html
<link rel="canonical" href="https://www.acebeam.com/en/product-detail.html">
<link rel="alternate" hreflang="en" href="https://www.acebeam.com/en/product-detail.html">
<link rel="alternate" hreflang="zh-CN" href="https://www.acebeam.com/zh/product-detail.html">
<link rel="alternate" hreflang="x-default" href="https://www.acebeam.com/en/product-detail.html">
```

## Known Deviations（待修清单，均有实测出处；修复时逐条勾销）

| # | 事实 | 出处 | 影响 |
|---|---|---|---|
| **D1** | ~~间距刻度 `--sp-1..6` 全站仅 1 次引用~~ **部分收口（B8）**：新增语义 token `--section-y`/`--section-y-sm`，`.section-pad`/`.section-pad-sm` 改引它们；把字面值精确等于刻度的地方改回 token（`.products-view .row` gutter→`--sp-4`、`.tag-cloud` gap→`--sp-2`、`.field-row` gap→`--sp-3`、`.usecase-list` gap→`--sp-3`）。**残留**：卡片 padding、`section-head` 下距、`hub-grid`/`guide-grid` gap 等仍是 1.15–1.4rem 的近似字面值，待视觉走查逐档归并（不做无 QA 的批量替换） | `common.css:42-52`、`:742-743` + grep | 节奏已有统一出处；"AI 味"主因部分缓解 |
| **D2** | ~~767.98px 以下同时 `display:none` 了 `.ci-price` 与 `.ci-total`~~ **已修（B4）**：改为两栏区域图，`Each`/`Total` 带小标签，320/375/768 实测无重叠、金额可见 | `assets/css/cart.css` 媒体查询 | ~~手机购物车看不到任何金额~~（P0，已闭环） |
| **D3** | ~~`font-variant-numeric: tabular-nums` 命中 0 次~~ **已修（B4）**：`common.css` 新增统一规则，实测 `.ci-total`/`.prod-price` computed 为 `tabular-nums` | `common.css` | ~~数字/价格右端不对齐~~（已闭环） |
| **D4** | ~~`:focus-visible` 被 Bootstrap `.btn:focus-visible{outline:0}`（0,2,0）压掉~~ **已修（B4）**：改用同特异性 `.btn:focus-visible` + `box-shadow:none`，实测 `outlineStyle:"solid"`；`.hero`/`.site-footer`/`.page-band` 上换白环 | `common.css` §7 | ~~键盘用户看不到焦点~~（P0，已闭环） |
| **D5** | ~~`data-bs-toggle="tab"` 的 `<a role="tab">` 无 `.nav`/`[role=tablist]` 祖先~~ **已修（B6）**：`product-detail.html:230` 改为 `href="#productTabs" data-tab-jump="reviewsTab"`，由 `main.js` §22 走 Bootstrap Tab API（`new bootstrap.Tab(btn).show()`），无 JS 时退化为纯锚点。实测 `afterActive:"reviewsTab"`、`paneSelected:"true"`，滚动停靠 96px 对齐 `common.css:761` 的 `[id]{scroll-margin-top:96px}` | `product-detail.html:230` | ~~"3 Reviews" 死链且报错~~（已闭环） |
| **D6** | ~~`.btn-accent` 直接写 padding/font-size，压掉 `.btn-sm/.btn-lg`~~ **已修（B4）**：字面量改为 `:not(.btn-sm,.btn-lg)` 默认档 + 显式 sm/lg 档，实测三档高度 11.84 / 13.12 / 16px，`.btn-lg` padding `12.8px 32px` | `common.css` §7 | ~~按钮尺寸体系失效~~（已闭环） |
| **D7** | ~~320 处 `href="#"` 死锚点~~ **已修（B6/B7）**：全站 **0 处**。`back-in-stock.html` 的 3 个移除控件改成 `<button>`；`search.html` 的 4 个价格分面改指 `#results`（JS 仍 `preventDefault()`），不再有跳顶风险。其余改指真实页面或直接删除（博客归档 `<a>`→`<span>`、`my-product-reviews.html` 的 3 个假 Edit）。死链扫描 problems none | 死链脚本 + grep | ~~EN 切换器/All News/博客 Read More 点了没反应~~（已闭环，约定见 Interaction Contracts） |
| **D8** | ~~卡片阵列同构（分类/品牌/新品页），缺分组节奏~~ **部分收口（B8）**：`categories.html` 的 `.hub-grid` 与 `brands.html` 的 `.brand-grid` 在 ≥992px 改用显式 3 列，首张（`.hub-tile-lg` / `.brand-card-lg`，旗舰系列）跨两列（8+1=9 格 = 3 整行无空洞）；品牌旗舰卡改横排（图左文右）。窄屏维持 auto-fit 单列堆叠，不做跨度。**残留**：`new-products.html` 商品栅格仍与列表页同构（商品卡是标准化组件，刻意不破） | `categories.css`、`content.css`、`categories.html`、`brands.html` | 分类/系列页有"主角—配角"层次 |
| **D10** | ~~`.btn-accent` 白字压 `#e65300` 实算 3.75:1，未达 AA 正文 4.5~~ **已修（B4 续）**：新增 `--ac-beacon-text` `#c24700`（同色相 22°/同饱和 100%，明度 45%→38%）与 `--ac-beacon-text-dark` `#ad4000`，把 106 处「承载文字的橙」（CSS 103 + HTML 内联 3）全部迁过去（`common.css:12-19` 注释已改写，自我豁免注释删除）。浏览器实测 59 页 3,180 个可见文字节点：AA 未达标仅剩 1 处——分页 `‹` 禁用箭头（WCAG 1.4.3 非活动控件豁免）；吸顶头/按钮/active 态/眉标实测 5.01:1。深蓝带反向问题同步收口：`.review-band .eyebrow`、`.feature-stats .stat strong` 保留 `#e65300`（4.66），59 页 `theme-color` 改 `#c24700`（跟随吸顶条 computed background，非对比度理由，见 Contrast Ledger Rule 末段；**方案 A 后已改回 `#e65300`**） | `common.css:12-19`、`:311-345`、`home.css` §Review band、`product-detail.css:193` + 浏览器 `getComputedStyle` 全站点名 | ~~全站 ~50 个主 CTA 不达标~~（已闭环）。**后续（2026-12-15 方案 A）**：`.btn-accent` 不再走 `#c24700` + 白字，改为 `#e65300` + 夜航蓝字 4.63；`#c24700` + 白字继续用于角标/分页/步骤条/移动端面板等非 CTA 控件。 |
| **D9** | ~~`.reveal` 逐节 fade-up 与 Motion 法则（只允许一次编排入场）冲突~~ **已修（B7）**：删除 `common.css` 的 `.reveal` 规则与 `main.js` 第 14 节 IntersectionObserver，59 页 HTML 的 `reveal` 类全部移除（grep 0 命中），不回退 reduced-motion 保护 | 全站 HTML + `common.css` + `main.js` | ~~滚动时整页逐节淡入的模板感~~（已闭环） |
| **D11** | Hallmark 规则 48（颜色字面量须入 token）对 **rgba alpha 字面量豁免**：罩层/辉光/半透明边的 alpha 是局部构图参数，全局 token 化会把每个罩层变成全站 token；对比度结论已入 Colors 台账表。组件内部 `#fff` 白底/白字属既有豁免（「组件内部白底除外」条款）。豁免在案，sloplint 持续报 FAIL 属预期 | `common.css` / `home.css` 全文 + `.hallmark/after/sloplint-after.txt` | 无功能影响；防止下一轮审计把豁免当缺陷误修 |
| **D12** | Hallmark 规则 49a（长可点标签应 nowrap）对 **FAQ 手风琴 6 条长问题豁免**：320px 档 nowrap 会裁切问题文本，换行是有意行为；溢出扫描 0 命中 | `index.html` FAQ + sloplint WARN 49 | 无；长问题完整可读优先于单行 |
| **D13** | 首页三张配图 `hero-stage-01.webp` / `hero-night-03.webp` / `tech-exploded.webp` 为 **AI 生成占位图**，待客户原图替换（改原图后 ffmpeg 重出 WebP，流程见 AGENTS.md）；`proud.webp` 已退出首页可见区域，仅 og/twitter meta 引用 | `index.html` hero/tech + `.hallmark/after/` 截图 | 上线前必须换真实产品图；占位图不得当真实产品证据 |
| **D14** | Hallmark 规则 62（静止隐藏依赖脚本）与 20（无 Hallmark stamp）误报豁免：`.hero-caption` 的 `opacity:0` 作用域是 `.swiper-horizontal`（Swiper 初始化才添加的类），禁 JS 时规则不生效、文字依然可见；`.back-to-top` 是渐进增强控件而非内容；`fonts.css` 是项目自有字体声明、非 Hallmark 构建产物，无 stamp 属预期 | `home.css:76`、`common.css` back-to-top、`assets/fonts/fonts.css` | 无；禁 JS 场景已实测内容可见 |

| **D15** | ~~移动端（≤991.98px）折叠导航深蓝字压面板底色 `#c24700` 仅 **3.47:1**~~ **已修（2026-12-17）**：面板内 `.nav-link`（含 hover/active）与 `.nav-actions .icon-btn` 反白（白字铺 `#c24700` = 5.01）；同批修复吸顶头键盘焦点环（橙环压橙底 1.00 → 深蓝环 4.63，面板内白环 5.01）、控件边界 `--ac-field-line` 1.39 → 3.03、占位符 2.49 → 4.62 | `common.css` §4 / §7 / §20 媒体查询 | ~~手机端一级导航不可读~~（已闭环） |
| **D16** | ~~2026-12-17 三处内容被整批误回滚：`.page-band` 由夜航蓝改回白底（55 页）、首页 Buying guide 导语双列被删、FAQ 右列首条 `hfaq4` 由默认展开改为收起~~ **已恢复（2026-12-17 同日）**：page-band 回夜航蓝白字（白环与面包屑橙字规则一并回位）、`#guide` 导语恢复双列（改用 `max-width:none` + 实测回归，同时修掉单列时 p2 86 字符/行破 80 的问题）、`hfaq4` 回 `aria-expanded="true"` + `collapse show`。起因：工作区被一份旧副本覆盖后被整批提交（`7985360` 只核了新增、没核删除）。**教训：提交前对 `git diff` 里的删除型改动逐条确认意图**。 | `assets/css/common.css` §5、`assets/css/home.css`、`index.html` | ~~三处视觉回退且互相掩盖（白底页头让白环失效、单列行长破约）~~（已闭环） |
## Decisions（人类/品牌级决定，改动前必读）

| 决定 | 结论 | 理由 |
|---|---|---|
| **canonical / og:url / sitemap 指向** | 保持 `https://www.acebeam.com`，**不改** | 本目录是 `acebeam-storefront`（Next.js）与 nopCommerce `acebeam` 主题的**视觉权威**，不是待独立发布的站点。若把 canonical 改成本地/演示域名，反而会让真实站点与派生实现失去统一的规范链接；独立发布时再由发布方改写域名。 |
| **品牌成立年份** | 全站统一 **2014**；工厂/公司起点 2009 只在 about-us 叙述中出现 | `acebeam.com/aboutus`、Wikipedia、IWA 展台资料一致：公司 2009 年成立、品牌 2014 年创立。此前页脚写 2013 无任何来源支撑，59 页已改 2014；`about-us.html` 的 `foundingDate:"2014"` 与正文本就一致。 |
| **目录总数口径** | `all-products.html` 的 `of N results` = 侧栏 `All Products (M)` = **107** = 该页 8 个互斥分类分面之和；`check-data-source.js` 断言 `N ≥ 每个分面` 且 `N == M`。**B6 补充**：107 这个分母保留，同页的**9 页假分页删除**，标题句改为「Showing **12** of 107 lights」 | 107 是**可推导**的（36+26+7+9+5+4+12+8），且 `categories.html` 的 8 个 hub-count 是同一多重集合、同样合计 107。`US Warehouse (26)` 是可重叠的库存筛选，不计入总和。**为什么不改回 12**：那会让「Showing 12 of 12」与同页侧栏 `(107)` 直接打架；真正不可信的是「点了没反应的分页」，删它即可，翻页交给后端。`.pagination` CSS 有意保留，供下游主题复用。 |
| **分类页/品牌页的分面计数** | 分面计数是**同一维度的切片声明**，可重叠者（`US Warehouse`）不计入总数；`categories.html` 与 `all-products.html` 已实测为同一多重集合、合计 107 | **两处自我更正**：① 原「107/121/36/15 四方矛盾」是过度归纳——`products.js` 的 18 条只是 demo 精选子集，与对外目录规模不同口径，我当时把总数改成 18 反而制造了同页矛盾（总数比某个分面还小），已回退为可推导的 107。② 但 `brands.html` 与 `categories.html` 在**同名切片**上确实互相打架（EDC 37 vs 36、LEP 10 vs 5、High Power 10 vs 9、Headlamps 8 vs 7、Dive 2 vs 4、Accessories 24 vs 20），且该页把产品**系列**当作品牌列出（"Tactical Series"）——属 IA + 内容问题，需要真实目录数据，见 site-audit-report §10。**已解（2026-10-31）**：`brands.html` 的 6 个同名切片已对齐 `categories.html`（Tactical 26 / EDC 36 / LEP 5 / LED Headlamps 7 / High Power 9 / Dive 4），剩余两格 Rail-Mounted 4 + Accessories 16 = 20，正好对应 categories 的 Batteries & Chargers 8 + Mounts & Accessories 12，两页合计均为 **107**。`tools/check-data-source.js` 已加断言（同名切片计数相等 + 两页总数相等），负向测试已验证会报错。 |
| **效果图鲜橙导航/按钮（`#e65300`）** | **已拍板（2026-12-15，方案 A）：保留 PANTONE 166 C 原值 `#e65300`，把字换成夜航蓝 `#051c2c`（4.63:1）** | 2026-11-08 效果图用鲜橙 `#e65300`，但其上白字实测 3.75:1 < AA 正文 4.5。两条退路都被否掉：加大字号到 ≥24px 会让导航/按钮视觉变形；接受不达标在美/欧市场有合规风险（ADA 诉讼常见依据、欧盟 EAA 2025-06-28 起对电商生效）。**落地范围**：吸顶导航整条 + 主导航项/激活态、`.btn-accent` 及其 hover（`#ef6014` 5.26）；**其余白字橙底控件（角标 New、分页当前页、结账步骤条 done、skip-link、回到顶部、状态 pill、侧栏选中项、移动端折叠面板）继续用文字档橙 `#c24700` + 白字 5.01**，属于 D10 的成果，一个都不改；59 页 `<meta name="theme-color">` 同步 `#e65300`。 |
| **页面底纯白** | **已拍板（2026-12-05）**：`--ac-white` 由 `#fffdfb` 改为 `#ffffff` | 依据：CSS 里已有 49 处字面量 `#fff` 作背景，暖白 / 纯白 / 冷灰 `#f2f4f7` 三白同屏显脏（categories 首屏实测 `.page-band` 渲染 `rgb(255,253,251)` 紧贴 `rgb(242,244,247)`）。「禁纯白大面底」规则与 Don'ts 对应条目已同步废止。同批改动：`--ac-slate` `#5c6b7f`→`#4f5866`（次级文字 5.36→7.19:1）、`--ac-line` `#e3e7ee`→`#d5dbe3`（边框 1.22→1.39:1）、同批曾把 `.page-band` 由夜航蓝改回白底、并把 `.page-band :focus-visible` 移出白环规则——**2026-12-17 已回滚**：`.page-band` 恢复夜航蓝底白字（55 页页头），白环 17.37 重新成立、面包屑橙字 `#e65300` 压 navy 4.63 达 AA；若哪天再把它改白底，白环与白底面包屑规则必须同时撤掉。`--ac-mist` 保持 `#f2f4f7` 不变——加深到 `#eef1f5` 会让 `.account-nav a:hover` 的橙字铺灰底从 4.54 掉到 4.42，跌破 AA。 |
| **链接箭头后缀「→」** | **待客户拍板**；index.html 按效果图存量保留 | 与 Don'ts「不用箭头当按钮后缀」冲突；效果图（客户已认可方向）带箭头。若拍板去掉，全站移除并同步 Don'ts；Hallmark 63 持续报 FAIL 属预期（D11 同类豁免在案）。 |
| **首页 Buying guide 导语排列** | **≥992px 左右双列**，`<992px` 回单列 | 单列时 724px 的阅读列只占容器 1296px 的一半、右侧整片留白；且 Aldrich 下 p2 已到 **86 字符/行**（破 80 上限），双列后 66.0 / 64.5 反而合规。实现要点：**必须 `max-width: none`** 覆盖 `common.css` 的 `.seo-intro{max-width:62ch}`（那条上限是为单列设的，留着会把两列挤成 341px = 39.6 字符/行）；行长交给列宽。2026-12-07 首版用 `calc(2*62ch + 2.6rem)` 写在 `home.css`，2026-12-17 曾被整体回滚，同日以「等分容器 + 实测回归」版本重加。 |
| **首页 FAQ 默认展开项** | 左右两列**各展开第一条**（`hfaq1` / `hfaq4`），其余收起 | 两列各露一条答案：一是让"可展开"这件事自明（全新访客不会把折叠条看成静态标题），二是避免右列全折叠时与左列视觉失衡（2026-12-07 批次）。**2026-12-17 曾误回滚成全部收起，已改回**。手风琴长问题在 320px 档允许换行（D12 豁免 nowrap）。 |
| **首页 Technology 区块形态** | **满宽剖面照片带**（对标官网 `.home-adv`），图片 `adv-for-product-after` | 2026-12-17 用户拍板：原「左橙右蓝渐变 + 右列 4 条技术点」改为「照片当整幅背景、文字压在左侧净空区、底部一条读数条」。沿用官网的「文字压照片左侧」构图，但补掉了线上的三个短板：无罩层导致文字全靠照片恰好是黑的、无比例约束导致 `cover` 裁掉近半画面、CTA 用白字压橙 3.75 不达标（改用 `.btn-accent` 4.63）。图片用 `<img>` 而非背景图（理由见 Components · Technology 照片带）。 |

## Cross-references

| 文档 | 角色 |
|---|---|
| `README.md` | 目录结构、本地预览（127.0.0.1:8099）、工程硬约束 |
| `PRODUCT.md` | 产品事实：受众（零售为主+B2B 次要）、定位、约束、品牌承诺、证据状态、无障碍底线 |
| `site-audit-report.md` | 全站诊断 + B1–B7 执行记录 + §8 勘误（改数据前先读） |
| `.hallmark/after/` | Hallmark 审计复测证据（2026-11-08）：sloplint 报告、像素对比度 JSON、交互状态机 JSON、1440/375 截图 |
| `AUDIT-REPORT.md` | 三技能联合审计（claude-seo / impeccable / security-audit，2026-10-31）+ 9 条行动清单 |
| `tools/check-data-source.js` | 数据一致性验收（含 FL1 `distance = 2√candela` 物理自洽） |
| `skill-audit-report.md` | 16 个 skill 逐项评审与合并判定（共识矩阵 / 冲突裁决 / P0-P2 映射 B4-B7 / 过程完整性） |
| `../nop50/docs/themes/acebeam/AGENTS.md` | ⚠️ README 引用的路径当前不存在，需要时先与用户确认位置 |

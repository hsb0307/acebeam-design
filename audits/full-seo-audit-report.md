# Full SEO Audit — acebeam-design（59 个本地 HTML）

**Date:** 2026-12-17
**Scope:** 根目录 59 个 HTML 全量（20 个可索引 + 39 个 noindex）；本地 HTTP `127.0.0.1:8099` 作为站点根；19/19 子审计全部执行
**Data:** `audits/consolidated_report.json`（原始合并）、`audits/*.audit_report.json`（19 份分项）、`audits/page_cache.json`（59 页共享缓存）

> **先读：本地抓取的 host 错位**
> 这些审计面向线上站点。本次对象是本地 59 个静态 HTML，页面 canonical、sitemap、llms.txt 写的是生产域名 `https://www.acebeam.com`，而爬虫抓的是 `http://127.0.0.1:8099`。
> 原始 2971 条（合并脚本输出 2964 条；schema 分项报告用 `issues` 键，合并脚本未计入其 7 条 medium，已人工补回）里，**2624 条（88.3%）** 是 host 错位或本地 http.server 环境造成的误报，已逐条复核剔除（见文末「已复核剔除」）。
> 剔除后 **347 条**（High 1 / Medium 109 / Low 211 / Info 26），另加 2 类交叉核验发现（孤儿页 1 条 + preload 错配 2 页，均 High）→ **350 条，High 4**。

## Executive summary

| Severity | Issues |
|---|---|
| High | 4 |
| Medium | 109 |
| Low | 211 |
| Info | 26 |

站点底子很干净：结构化数据 81 个 JSON-LD 块无解析错误（7 条 medium 见下），Open Graph 零问题，59/59 的 title 与 meta description 长度、唯一性全部达标，59/59 canonical 自指，sitemap 恰好等于 20 个可索引页、39 个 noindex 页一个都没混进去，robots.txt 对 AI 爬虫做了显式配对放行，混合内容 0，719 条外链结构检查无异常（状态码未探测）。真正要修的是：1 个可索引孤儿页、2 个页面 preload 指向未使用图片、全站 5 个阻塞 CSS（342 KB）、llms.txt 的 8 处细节、6 个页面的文本/HTML 比过低，以及 7 条结构化数据提示。

**Top 5 fixes（跨领域）：**

1. **给 `user-agreement.html` 加入口** — High，1 个可索引页。它在 sitemap 里，但 59 个页面中没有任何一个链接指向它（只有自身 meta 引用）。
2. **修 `index.html` 与 `categories.html` 的 LCP 预加载错配** — High，2 页。`index.html:15` 预载的 `slider01.webp`、`categories.html:14` 预载的 `cat-tactical.webp` 在各自页面里没有任何其他引用；`index.html` 首屏真正的背景图是 `hero-stage-01.webp`，却没被预载。
3. **降渲染阻塞 CSS** — Medium，40 个已抓取页。每页 `<head>` 里有 5 个阻塞样式表，CSS 合计 342,326 bytes（预算 150,000）。
4. **修 `llms.txt`** — Medium，8 条。5 个链接缺描述，3 个列表项不是合法链接格式；`llms-full.txt` 不存在（low，可选）。
5. **补内容质量** — High+Medium。`sitemap-page.html` 274 词（低于 300 词门槛）；6 个页面 text/HTML 比 0.07–0.09（预算 0.10）。

## Scorecard

| Area | High | Medium | Low | Info | Status |
|---|---|---|---|---|---|
| Sitemaps | 0 | 0 | 0 | 0 | 🟢 |
| robots.txt | 0 | 2 | 0 | 0 | 🟡 |
| Site architecture | 0 | 0 | 39 | 0 | 🟢 |
| Canonical tags | 0 | 0 | 0 | 0 | 🟢 |
| Redirects | 0 | 0 | 0 | 0 | 🟢 |
| Internal links | 1 | 46 | 0 | 0 | 🟡 |
| External links | 0 | 0 | 5 | 0 | 🟢 |
| Metadata | 0 | 0 | 0 | 1 | 🟢 |
| Headings | 0 | 0 | 38 | 1 | 🟢 |
| Images | 0 | 0 | 84 | 24 | 🟡 |
| Structured data | 0 | 7 | 0 | 0 | 🟡 |
| Open Graph | 0 | 0 | 0 | 0 | 🟢 |
| Content quality | 1 | 6 | 0 | 0 | 🟡 |
| Keyword cannibalization | 0 | 0 | 4 | 0 | 🟢 |
| Mixed content | 0 | 0 | 0 | 0 | 🟢 |
| Pagination | 0 | 0 | 0 | 0 | 🟢 |
| Soft 404s | 0 | 0 | 0 | 0 | 🟢 |
| Core Web Vitals | 2 | 40 | 40 | 0 | 🟡 |
| llms.txt | 0 | 8 | 1 | 0 | 🟡 |

## Findings by area

### Internal links
1 条 High、46 条 Medium。**孤儿页 `user-agreement.html`**：可索引、在 sitemap 里，但从首页出发的 5 层爬取（40 页）到不了它，全站 59 个 HTML 也没有任何 `<a href>` 指向它（只有它自己的 canonical/og 里出现该文件名）→ 建议在 footer 的法务链接区（与 privacy-policy、terms-conditions 并列）补一个入口。`generic_anchors` 46 条 = 40 个空锚文本的图标链接（都有 `aria-label`，可接受）+ `blog.html` 上 6 处 `Read More`（建议改成带主题的锚文本）。broken_links 0、deep_pages 0、nofollow_internal 0。其余 2326 条 noncanonical_targets 是 host 错位，已剔除。

### Content quality
20 个可索引页参与评估，中位词数 617。`thin_content`：**`sitemap-page.html` 274 词**（< 300 门槛）。`low_text_to_html_ratio` 6 页：categories.html 0.0862、compare-products.html 0.0868、contact-us.html 0.0869、new-products.html 0.0697、product-detail-grouped.html 0.0945、sitemap-page.html 0.0822（门槛 0.10）。duplicate_content 0、near_duplicate 0、missing_h1 0。

### Core Web Vitals
PSI 字段数据未跑（无 API key），以下为本地实验室代理指标。**已剔除** `no_text_compression` 40（本地 http.server 不压缩；生产 `curl` 实测 `content-encoding: gzip`，65,117→18,952 bytes）。**`lcp_image_lazy` 40 条是启发式误报**——它取页面首个 `<img>`，而全站首个 `<img>` 是顶栏 16×16 社交图标（`loading="lazy"`），真正的 LCP 是首屏 CSS 背景 `hero-stage-01.webp`。但顺着该线索核出真问题：**`index.html:15` preload `slider01.webp`（全站仅此一处引用，未使用）**，**`categories.html:14` preload `cat-tactical.webp`（本页无任何其他引用）**；而 `index.html` 首屏真实背景 `hero-stage-01.webp` 没有被预载。其余 5 个 preload（all-products、blog-post、brands、product-detail-grouped、product-detail）均指向页面内实际使用的图片。`render_blocking_css` 40：每页 5 个阻塞样式表。`large_css` 40：342,326 bytes（预算 150,000）。中位页面总重 554,616 bytes（预算 2.5 MB，0 页超）。TTFB（本地中位 12ms）无参考意义；DOM 节点、viewport、图片尺寸 0 问题。

### llms.txt
5 个 section、18 条链接，文件存在且被识别为 markdown、有 H1 与 blockquote 摘要，无死链。**5 条链接缺描述**：brands.html、search.html、product-detail-grouped.html、shipping-delivery.html、about-us.html。**3 条 malformed_list_item**：`For Automated Visitors` 段里 3 行是纯文本列表项（非 `[title](url): desc` 格式）。`llms-full.txt` 404（可选，low）。18 条 link_wrong_host 已剔除。

### robots.txt
1 个 `*` 组、10 个 AI 爬虫的 `Allow: /` 组、5 条 `?` 参数 Disallow 都在正确分组的 `User-agent` 块内，无语法错误、无全站屏蔽、无 blocked resource、有 Sitemap 声明。**`unsupported_directive` 2 条**：AhrefsBot 与 SemrushBot 的 `Crawl-delay: 10`（Google 不支持 crawl-delay）。`sitemap_unreachable` 1 条已剔除（Python urllib 被生产站 403，curl 实测 200）。

### Headings
662 个标题，无缺 H1、无多 H1、无跳级、无空标题。`duplicate_heading` 33（主要是模板文案重复，如 "my account"、"add a new address" 各出现 2 次）。`long_heading` 5：blog.html 的 h2（75 字符）、categories.html h3（75）、faq.html h3（74）、index.html h3（75）、product-detail.html 的 **h1（97 字符，含 "…Flashlight21700 Battery Flashlight…" 拼接）**。`title_h1_mismatch` 1（info）：faq.html，H1 "Frequently Asked Questions" vs title "Acebeam FAQ | Orders, Shipping & Flashlights"。

### Images
1,031 张图片：missing_alt 0、empty_alt 0、broken 0、missing_dimensions 0、oversized 0、legacy_format 0、generic_filename 0。`not_lazy_loaded` 84 = 59 张 `logo-theme.webp`（每页一个页头 logo，本就不该 lazy）+ **25 张首屏外的图片**（如 catprod-p20mini.webp ×9、catprod-x35.webp ×3）。`duplicate_alt` 24（info，社交图标 alt 跨页重复，属正常）。

### Site architecture
`thin_directories` 39（low，全部页面平铺在根目录；静态原型可接受）。`directive_conflicts` 20 已剔除（noindex + canonical 指向同路径生产域名，归一化后为 0）。multiple_host_variants 0、deep_pages 0、url_quality 0、parameter_urls 0、missing_robots / missing_sitemap 0、sitemap_not_in_robots 0。sitemap 20 URL 与 20 个可索引页**完全一致**，39 个 noindex 页一个都不在 sitemap 里。

### Sitemaps
`--sitemap http://127.0.0.1:8099/sitemap.xml` 解析 20 条 URL，逐条对到本地文件 20/20 存在。lastmod 全部有效、priority/changefreq 全部合法、无重复、无 noindex、无 robots 拦截、无重定向、无 canonical 偏离。20 条 url_wrong_host 已剔除。

### Metadata
59/59 有 title、59/59 有 description，长度都落在 good 区间，0 重复 title、0 重复 description、0 多个 title、0 关键词堆砌。唯一 info：faq.html 的 title/H1 用词不一致（见 Headings）。

### Structured data
59 页共 81 个 JSON-LD 块，解析与必填校验 0 错误；**7 条 medium**：`deprecated_type` 5 条（FAQPage，all-products / categories / faq / index / product-detail）——Google 的 FAQ 富结果现已只面向政府与健康类权威站，标记本身不报错但不再展示；`missing_recommended_properties` 2 条（Product，product-detail / product-detail-grouped，缺 aggregateRating、review）。

### Open Graph
0 问题（分享图探测 `--no-probe` 跳过，未验证 og:image 的线上可达性）。

### Canonical tags
归一化后 59/59 页面都有且仅有一个绝对 canonical，且都是正确自指（index.html→`https://www.acebeam.com/`，其余→`https://www.acebeam.com/<file>`）。无缺失、无多个、无跨域、无相对地址、无指向 noindex 页。剔除 59 条 cross_host_canonical + 59 条 non_self_canonical（info）。

### Redirects
本地 40 个 URL、0 个重定向；无循环、无 302、无 meta/JS 跳转、无降级。`redirecting_canonical_target` 40 已剔除（urllib 抓生产 canonical 目标被 403）。

### External links
719 条外链，broken 0、insecure 0、unsafe_blank 0（状态码检查 `--skip-status-checks` 跳过）。`sitewide_links` 5（low）：Facebook、LinkedIn、Instagram、YouTube、Discord/X 等页脚社交链接 59 页全站出现，属正常设计。

### Keyword cannibalization
`shared_primary_keyword` 4（low）：`acebeam flashlights`（all-products / index / new-products）、`tactical edc`（categories / index）、`acebeam support`（contact-us / support）、`p20 mini`（product-detail / product-detail-grouped）。duplicate_title_target 0、overlapping_targets 0。

### Mixed content
1,618 条资源引用，0 条混合内容问题。

### Pagination
无分页相关页面（0）。

### Soft 404s
本地 `404.html` 经 http.server 返回 200 → 工具报 `soft_404` 1 条。**已剔除**：生产 `https://www.acebeam.com/nonexistent-xyz-12345` 实测返回 404，`/404.html` 也返回 404。

## Prioritized roadmap

跨领域按影响排序，不按技能排。

1. **修孤儿页 `user-agreement.html`** — High，1 页。sitemap 有、可索引，却 0 个入链：在 footer 法务区加链接（结构上最小改动、影响明确）。
2. **修 2 页 LCP preload 错配** — High，2 页。`index.html:15` 改预载 `assets/img/hero-stage-01.webp`（首屏真实背景，当前未预载），删掉未使用的 `slider01.webp`；`categories.html:14` 删掉未使用的 `cat-tactical.webp` 预载。
3. **降渲染阻塞 CSS** — Medium，40 页。每页 `<head>` 5 个阻塞样式表、CSS 342,326 bytes；对非首屏样式做 `media`/defer 或拆关键 CSS。
4. **修 llms.txt 8 条** — Medium。给 brands / search / product-detail-grouped / shipping-delivery / about-us 补 `: 描述`；把 `For Automated Visitors` 的 3 行纯文本改成规范条目。
5. **内容质量** — High+Medium。`sitemap-page.html` 274 词（补文案或考虑 noindex）；6 个页面 text/HTML 比 0.07–0.09，补可读文案或精简模板标记。
6. **弱锚文本** — Medium。`blog.html` 6 处 `Read More` 改成带主题的锚文本；40 个带 aria-label 的图标链接可接受，不必改。
7. **robots.txt Crawl-delay** — Medium。AhrefsBot / SemrushBot 的 `Crawl-delay: 10` Google 不支持，确认是否只为 Bing 保留。
8. **结构化数据 7 条** — Medium。5 页 FAQPage 是 Google 已不再展示富结果的类型（不报错，可保留或清理）；2 页 Product 缺 aggregateRating / review（没有真实评价数据就不要造）。
9. **25 张首屏外图片补 `loading="lazy"`** — Low（59 张页头 logo 不用改）。
10. **重复/过长标题** — Low。duplicate_heading 33、long_heading 5（含 product-detail.html h1 97 字符拼接）。
11. **关键词重叠 4 组** — Low。可给 all-products / new-products / categories 各收一个主词。
12. **目录过平 39 条** — Low。全部页面在根目录，原型阶段可接受。
13. **Info 项** — faq.html title/H1 用词不一致；duplicate_alt 24（社交图标，正常）。

### Quick wins（低成本、真收益）

- footer 加 `user-agreement.html` 链接（1 行）
- `index.html` 的 preload href 换成 `hero-stage-01.webp`；删 `categories.html` 的无效 preload（2 行）
- 5 条 llms.txt 链接补描述（5 行）
- `blog.html` 6 处 Read More 改锚文本
- 25 张图片补 `loading="lazy"`

### Root-cause groupings

- **本地抓取 host 错位** — 同一个根因（localhost vs `https://www.acebeam.com`）表面化成 4 个 skill 的 5 类告警：internal-link noncanonical（2326）、canonical cross_host/non_self（59+59）、sitemap url_wrong_host（20）、llms link_wrong_host（18）、site-architecture directive_conflicts（20）。按 url 路径归一化后全部归零。
- **本地 http.server 行为** — no_text_compression（40）、soft_404（1）、redirecting_canonical_target（40）、sitemap_unreachable（1）：生产 `curl` 已逐项复验（gzip 生效、不存在 URL 返回 404、sitemap 200）。
- **模板级 preload 配置** — index 与 categories 两页的 preload 与页面实际用图脱节，属同一模板配置缺陷。

## Coverage & method

- 方法：`full-seo-audit` 编排器的 Step 1 单次抓取 → 12 个页面型 skill 从同一份 `audits/page_cache.json` 抽取 → 7 个站点级 skill 对本地 `127.0.0.1:8099` 抓取 → `consolidate_reports.py` 合并 → 逐条复核并按 host 归一化重算。合并脚本只认 `findings` 键，schema 分项是 `issues` 键 → 其 7 条 medium 由人工补回（已在总数中）。
- 19/19 区域全部执行。**未做/跳过**：Core Web Vitals 的 PSI 字段数据（无 API key，仅 lab 指标）；外链状态码探测（`--skip-status-checks`）；canonical 目标与分享图探测（`--no-probe`，本地 host）；生产环境 HTTP 行为（用 curl 抽验 gzip / 404 / sitemap，非全量）。
- 交叉核验（工具之外）：① sitemap 的 20 个 URL ↔ 20 个可索引页比对 → 一致，但顺藤摸出 `user-agreement.html` 无入链（孤儿页，+1 High）；② 7 个 `rel=preload` 的目标是否在页面内实际使用 → 2 页指向未使用图片（+2 High）。这两项已计入 scorecard（Internal links High 1、Core Web Vitals High 2）。
- 生产抽验（2026-12-17）：`https://www.acebeam.com/` → 200，`content-encoding: gzip`，18,952 bytes（本地 65,117）；`/nonexistent-xyz-12345` → 404；`/404.html` → 404。

## 复验（2026-12-18，core 1–6 项修复后）

按用户选定范围执行了 1–6 项修复，并重跑受影响子审计 + 浏览器运行时验收：

| 项 | 修复内容 | 复验结果 |
|---|---|---|
| 1 孤儿页 | 59 页页脚法务区加 `User Agreement` 链接（sitemap-page 正文目录另加一条） | 爬取 40→41 页，user-agreement 可达；浏览器确认每页 1 条（sitemap-page 2 条） |
| 2 preload | index 改预载 `hero-stage-01.webp`（fetch 200）；categories 删除未使用的 `cat-tactical.webp` 预载 | 浏览器确认 preload 0/1 符合预期 |
| 3 llms.txt | 5 链接补描述；Privacy/Terms 拆成两条带描述链接；3 条纯文本列表项转正文段落 | `link_missing_description` 0、`malformed_list_item` 0 |
| 4 锚文本 | blog 6 处 Read More 改主题锚文本 | `generic_anchors` 46→41（余下全为带 aria-label 的图标链接） |
| 5 h1 | 尾部补分隔并精简为 “: 21700 · USB-C · Candela”，文本 67 字符 | 不再触发 long_heading；视觉仍为独立小字行 |
| 6 lazy | brands 第二行 3 图 + PDP feature-banner 1 图补 `loading="lazy"` | 其余 not_lazy 均为有意 eager/LCP 或首屏图（cart 行项、PDP 缩略图、compare 表头等），保留 |

修复后原始合并 3043 条（含 index-bak 与 host 错位假象，口径同前）。**未动项**：渲染阻塞 CSS（下游阶段）、sitemap-page 薄内容、robots Crawl-delay、FAQPage/Product schema、目录平铺等，维持原报告判断。

## 已复核剔除（2624 条，host 错位 / 本地环境）

| check | skill | 条数 | 剔除依据 |
|---|---|---:|---|
| noncanonical_targets | internal-link | 2326 | 链接解析到 `127.0.0.1:8099`，canonical 为 `https://www.acebeam.com/<path>`；按路径归一化后 0 |
| cross_host_canonical | canonical-tag | 59 | 同上；归一化后 59/59 自指 |
| non_self_canonical (info) | canonical-tag | 59 | 同上 |
| url_wrong_host | sitemap | 20 | sitemap 的 loc 全是生产域名；20/20 对到本地文件存在 |
| link_wrong_host | llms-txt | 18 | llms.txt 链接是生产域名；无死链 |
| directive_conflicts | site-architecture | 20 | noindex 页的 canonical 指向同路径生产域名；归一化后 0 |
| redirecting_canonical_target | redirect | 40 | urllib 抓生产 canonical 目标被 403；curl 实测 200 |
| sitemap_unreachable | robots-txt | 1 | 同上（status 0）；curl 实测 200 |
| no_text_compression | core-web-vitals | 40 | 本地 http.server 不压缩；生产 gzip 生效 |
| lcp_image_lazy | core-web-vitals | 40 | 启发式误报：首个 `<img>` 是顶栏 16px 社交图标；真正 LCP 是 CSS 背景图。但暴露了真实的 preload 错配（roadmap #2） |
| soft_404 | soft-404 | 1 | 本地 404.html 返回 200；生产 404 正常 |

合计：High 101 + Medium 2424 + Low 40 + Info 59 = **2624**。

---
name: geo-optimization
description: "生成式引擎优化（GEO / AEO / AI 搜索）：让内容能被 ChatGPT、Perplexity、Google AI Overviews、Claude 抓到、解析成实体、并摘出可引用的答案。覆盖 llms.txt、AI 爬虫白名单、实体一致性、FAQ/QA 结构、answer-first 段落、量化声明出处。当用户提到 GEO、AEO、AI 搜索优化、让 AI 推荐我的产品时使用。"
---

# GEO — 生成式引擎优化

SEO 争的是"排第几"，GEO 争的是**"被不被引用"**。两者的交集是索引资格，分歧在内容形态。

## 1. 四个前提（缺一不可）

| # | 前提 | 判据 | 不过的后果 |
|---|---|---|---|
| 1 | **抓得到** | robots 显式允许 GPTBot / ClaudeBot / Google-Extended / CCBot / PerplexityBot / Bytespider | 模型永远看不到你 |
| 2 | **读得懂** | 实体（品牌、产品、规格）在 HTML 与 JSON-LD 里**同值** | 摘出来的数字互相打架 |
| 3 | **摘得走** | 每节首段 ≤60 词直答，不铺垫 | 摘不到干净片段 → 不引用 |
| 4 | **站得住** | 量化声明有出处（规格页/测试方法/第三方） | 被判定为营销话术 |

## 2. 跑检查

```bash
node scripts/geo-check.mjs --dir . --json geo.json
```

机械覆盖：llms.txt、AI 爬虫白名单、Organization/Product/FAQPage、FAQ schema 是否有可见对应、answer-first 首段词数、量化声明是否有来源链接、薄内容、sitemap lastmod。

## 3. 三个高杠杆动作

1. **llms.txt**：站点根放一份 Markdown 索引——站点一句话定位、核心实体、关键页 URL + 一句话摘要、数据口径（如"所有流明值为 ANSI/PLATO FL1 实测"）。这是给模型的"阅读说明"。
2. **实体一致性台账**：把"品牌名 / 成立年份 / 产品线数 / 关键参数 / 保修年限"列成表，逐页比对。AI 引用时最爱摘数字，数字打架比没数字更糟。
3. **可引用段落**：每个 H2 下第一段就是答案（"X 是 Y，因为 Z"），后面才是展开。**别让答案藏在第三段。**

## 4. 常见误判

- 只堆 FAQPage schema 而页面没有可见问答 → 违反结构化数据政策，反而扣分。
- 只加 AI 爬虫白名单，但页面靠 JS 渲染正文 → 抓到空壳。
- 把 `Disallow: /` 当成"保护内容" → 同时丢掉搜索与引用。
- 认为"GEO 就是多写问答" → 真正起作用的是实体一致 + 可摘取结构 + 出处。

## 5. 与其他技能的关系

```
seo-audit          管"能不能被索引"     ← 先行
geo-optimization   管"能不能被引用"     ← 本技能
hallmark/impeccable 管"像不像人做的"     ← 影响 E-E-A-T 的观感面
```

报告里 GEO 的每条发现必须标注**它影响的是"抓取 / 理解 / 引用"哪一环**，否则会退化成 SEO 清单的复读。

---
name: seo-audit
description: "静态站 / 电商站的技术 SEO 体检：title 与 description 唯一性与长度、canonical 自指、hreflang 组、OG/Twitter、单 h1、JSON-LD 可解析、图片 alt、内链断链、sitemap 与文件对齐、robots。当用户要求做 SEO 审计、检查索引资格、排查重复元数据或上线前 SEO 复核时使用。"
---

# SEO 审计（技术层 + 电商层）

**索引资格先于内容质量**：抓不到、解析不了、被判重复，后面写得再好都是零。

## 1. 分层判定（从下往上，下层不过不评上层）

| 层 | 检查项 | 不过的后果 |
|---|---|---|
| L1 抓取 | robots.txt 是否挡了要索引的路径；AI/搜索爬虫白名单 | 整站不进索引 |
| L2 索引 | canonical 自指、noindex 与 sitemap 是否互斥、参数页处理 | 被去重或剔出 |
| L3 解析 | 单 h1、语义标签、JSON-LD 可解析、图片 alt | 富结果无资格 |
| L4 元数据 | title 15–60 / description 60–160、全站唯一 | CTR 与相关性双输 |
| L5 结构 | 内链图、面包屑、分页序列、sitemap 完整性 | 深层页抓不到 |
| L6 电商 | Product/Offer/AggregateRating/BreadcrumbList、变体与库存 | 购物结果不展示 |

## 2. 跑检查

```bash
node scripts/seo-check.mjs --dir . --json seo.json
```

- 退出码 1 = 存在 CRITICAL/HIGH
- 覆盖 L2–L5 的机械项；`og:image`、内链目标会**真实查文件是否存在**
- 只读，不改页面

## 3. 人工必查

1. **canonical 域 vs 抓取域**：本地 `file://` 或 `127.0.0.1` 预览时所有相对判断都会失真，必须用固定域名跑。
2. **noindex 页是否还在内链里**：noindex + follow 允许传权重，但若被 sitemap 收录则是矛盾信号。
3. **薄内容**：<120 词的页面要么扩写，要么 noindex。
4. **结构化数据"有资格 ≠ 正确"**：JSON 能解析只说明语法对，字段是否与页面可见内容一致才是富结果的门槛。
5. **hreflang 闭环**：每个语言版本必须回指其他所有版本 + `x-default`，单向声明等于没声明。

## 4. 报告骨架

```
## SEO 审计 — <站点>
CRITICAL n / HIGH n / MEDIUM n / LOW n

L1–L6 逐层结论 → 发现表（级别 / 页面 / 规则 / 证据）→ 修复顺序
```

纪律：**先修 L1–L2，再谈内容和外链**。索引资格没解决时，内容优化是不可测量的投入。

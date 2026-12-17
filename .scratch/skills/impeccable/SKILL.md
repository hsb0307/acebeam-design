---
name: impeccable
description: "'craft floor' 工艺底线审计与四段式修复工作流（audit / polish / harden / clarify）。当需要评估一个前端实现是否达到可交付质量、给 20 分制分维度打分、补齐空态/错误态/加载态、或把'能看'打磨成'能用'时使用。"
---

# Impeccable — 工艺底线

一句话：**"能看"和"能用"之间隔着一整套状态与契约，impeccable 只认后者。**

## 1. 五维评分（每维 4 分，满分 20）

| # | 维度 | 4 分看什么 | 常见扣分点 |
|---|---|---|---|
| 1 | Accessibility | 键盘全通、焦点可见、对比度按 WCAG 实测、表单有 label 与错误关联 | placeholder 当 label；焦点环在白底不可见；小触控目标 |
| 2 | Performance | 首屏资源关键路径、图片尺寸声明、字体策略 | 全量框架 CSS；无 preload；字体 FOUT |
| 3 | Theming | token 层存在且被真正使用 | **"定义了的 token 是死的"** —— 有 `:root` 但页面写死值 |
| 4 | Responsive | 断点行为、无横向溢出、触控热区 | 仅缩放不重排；移动端表格溢出 |
| 5 | Implementation Integrity | 单一视觉世界、组件复用、无模板脸 | 同一组件手写多份；图标风格混用 |

判定线：≥17 Good / 13–16 Needs work / ≤12 Fail。

## 2. Craft floor（不达标即 Fail，不进打分）

1. 每个可交互元素有 hover + focus-visible + disabled 三态
2. 每个列表有 **empty state**，每个提交有 **error state + 恢复路径**
3. 触控目标 ≥ 24×24（合规线）/ ≥ 44×44（舒适线）
4. 移动端无横向滚动（`overflow-x` 兜底不算修复）
5. 文案里没有占位符（`+86 138 0000 0000`、`Lorem`、`TODO`、假人证言未标注）
6. `prefers-reduced-motion` 在 CSS 与 JS 双端生效
7. 无"隐形文字"（前景与背景同色/近似同色，见 wcag-contrast-audit 的实测）

## 3. 四段工作流

| 段 | 目标 | 产出 |
|---|---|---|
| **audit** | 只诊断，不动代码 | 五维表 + craft floor 命中项 + 定位证据（文件:行） |
| **polish** | 修 P2：字号、热区、间距、状态 | 小步 diff，每步可回滚 |
| **harden** | 补空态 / 错误态 / 加载态 / 404 | 新增状态样式，不改信息架构 |
| **clarify** | 去占位声称、统一术语、写清真话 | 文案 diff + 合规声明 |

**顺序不可乱**：先 audit（不改），再 polish（视觉），再 harden（状态），最后 clarify（文案）。反序会把未定稿文案写进结构。

## 4. 与其他技能的接口

```
hallmark        → 一致性与 slop（设计系统层）
impeccable      → 状态与工艺底线（可用性层）
wcag-contrast-audit → 对比度实测（无障碍硬指标）
seo-audit / geo-optimization → 可发现性（增长层）
```

四者冲突时裁决：**无障碍 > 工艺 > 一致性 > 增长**。任何"为了好看牺牲对比度"的方案必须落到"客户明示接受"并记入豁免台账。

## 5. 报告骨架

```
## Impeccable audit — <站点> — <日期>
Health：<n>/20（Good / Needs work / Fail）
Craft floor：命中 <n> 条 → 整体判定 <Pass / Fail>

| 维度 | 分 | 证据 | 修复 |
|---|---|---|---|

P0（阻断）：
P1（本轮）：
P2（下轮）：
```

纪律：**每条发现都要能复现**（命令、URL、视口宽度、截图路径）。无法复现的观感描述不进报告。

#!/usr/bin/env node
/**
 * geo-optimization / geo-check.mjs — 生成式引擎优化（GEO / AEO / AI 搜索）体检（零依赖）
 *
 *   node geo-check.mjs --dir <站点根> [--json <out>]
 *
 * GEO 的前提是"可被引用"：能被 AI 抓到、能解析出实体、能摘出一段能站得住的答案。
 * 退出码：0 无 HIGH；1 有。
 */
import { readFileSync, readdirSync, statSync, existsSync, writeFileSync } from 'node:fs';
import { join, resolve, relative } from 'node:path';

const argv = process.argv.slice(2);
const arg = (k, d) => { const i = argv.indexOf('--' + k); return i === -1 ? d : argv[i + 1]; };
const ROOT = resolve(arg('dir', '.'));
const SKIP = new Set(['.git', 'node_modules', '.scratch', '.workbuddy', 'vendors']);
const walk = (dir, out = []) => {
  for (const n of readdirSync(dir)) {
    if (SKIP.has(n)) continue;
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
};
const htmls = walk(ROOT).filter((f) => f.endsWith('.html'));
const rel = (f) => relative(ROOT, f).replace(/\\/g, '/');
const issues = [];
const bad = (lvl, page, rule, msg) => issues.push({ lvl, page, rule, msg });

// 1. llms.txt
if (!existsSync(join(ROOT, 'llms.txt'))) bad('HIGH', '.', 'llms.txt', '缺 llms.txt（AI 搜索的站点摘要入口）');

// 2. robots：AI 爬虫
const rb = join(ROOT, 'robots.txt');
const AI = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot', 'PerplexityBot', 'Bytespider'];
if (existsSync(rb)) {
  const t = readFileSync(rb, 'utf8');
  const missing = AI.filter((a) => !t.includes(a));
  if (missing.length) bad('MEDIUM', 'robots.txt', 'ai-bots', `未显式允许：${missing.join(', ')}`);
  if (/^Disallow:\s*\/\s*$/m.test(t)) bad('CRITICAL', 'robots.txt', 'ai-bots', '全站 Disallow');
} else bad('HIGH', '.', 'robots', '缺 robots.txt');

// 3. 每页：实体 / 结构化 / 可摘取答案
let faqPages = 0, schemaPages = 0, thin = [];
for (const f of htmls) {
  const s = readFileSync(f, 'utf8');
  const p = rel(f);
  const hasOrg = /"@type"\s*:\s*"Organization"/.test(s);
  const hasFaq = /"@type"\s*:\s*"FAQPage"/.test(s);
  const hasProduct = /"@type"\s*:\s*"Product"/.test(s);
  if (/application\/ld\+json/.test(s)) schemaPages++;
  if (hasFaq) faqPages++;
  if (hasFaq && !/<details|class="[^"]*faq/i.test(s)) bad('LOW', p, 'faq', 'FAQ schema 但页面无可对应的可见问答');

  // answer-first：正文第一段 ≤ 60 词
  const m = s.match(/<main[\s\S]*?<\/main>/i) || s.match(/<body[\s\S]*?<\/body>/i);
  const body = m ? m[0] : s;
  const firstP = (body.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i) || [, ''])[1].replace(/<[^>]*>/g, ' ').trim();
  const words = firstP ? firstP.split(/\s+/).length : 0;
  if (words > 60) bad('MEDIUM', p, 'answer-first', `首段 ${words} 词，超出可摘取长度（≤60）`);

  // 统计数字是否有出处（数字+单位但附近无链接/来源）
  const numClaim = /(\d[\d,.]*\s?(?:lumens?|candela|metres?|meters?|hours?|years?|%)|[$€£]\s?\d)/i.test(body);
  if (numClaim && !/href="[^"]*(source|reference|spec|warranty)/i.test(body)) {
    bad('LOW', p, 'citation', '含量化声明但无来源链接（AI 引用时缺权威锚点）');
  }
  if (!hasOrg && (p === 'index.html' || p === 'about-us.html')) bad('HIGH', p, 'entity', '首页/关于页缺 Organization 实体');
  if (/product-detail/.test(p) && !hasProduct) bad('MEDIUM', p, 'entity', 'PDP 缺 Product schema');
  if (body.replace(/<[^>]*>/g, ' ').split(/\s+/).length < 150 && !/noindex/i.test(s)) thin.push(p);
}
if (thin.length) bad('MEDIUM', '.', 'thin', `薄内容且可索引：${thin.slice(0, 6).join(', ')}${thin.length > 6 ? ` 等 ${thin.length} 页` : ''}`);

// 4. sitemap 里是否有 lastmod（新鲜度信号）
const sm = join(ROOT, 'sitemap.xml');
if (existsSync(sm)) {
  const xml = readFileSync(sm, 'utf8');
  if (!/<lastmod>/.test(xml)) bad('LOW', 'sitemap.xml', 'freshness', '缺 lastmod');
}

const W = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
issues.sort((a, b) => W[a.lvl] - W[b.lvl] || a.page.localeCompare(b.page));
const c = issues.reduce((o, i) => ((o[i.lvl] = (o[i.lvl] || 0) + 1), o), {});
console.log(`\nGEO check — ${ROOT} — ${htmls.length} 页 / ${schemaPages} 页有 JSON-LD / ${faqPages} 页有 FAQ`);
console.log(`CRITICAL ${c.CRITICAL || 0} / HIGH ${c.HIGH || 0} / MEDIUM ${c.MEDIUM || 0} / LOW ${c.LOW || 0}\n`);
for (const i of issues.slice(0, 40)) console.log(`[${i.lvl}] ${i.page} · ${i.rule} — ${i.msg}`);
if (issues.length > 40) console.log(`… 省略 ${issues.length - 40} 条`);
const out = arg('json');
if (out) writeFileSync(out, JSON.stringify(issues, null, 2));
process.exit(c.CRITICAL || c.HIGH ? 1 : 0);

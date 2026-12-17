#!/usr/bin/env node
/**
 * seo-audit / seo-check.mjs — 静态站技术 SEO 体检（零依赖）
 *
 *   node seo-check.mjs --dir <站点根> [--json <out>]
 *
 * 检查：title/description 唯一性与长度、canonical 自指、hreflang 组、OG/Twitter、
 *      单 h1、JSON-LD 可解析、图片 alt、内链目标存在、sitemap↔文件对齐、robots。
 * 退出码：0 无 CRITICAL/HIGH；1 有。
 */
import { readFileSync, readdirSync, statSync, existsSync, writeFileSync } from 'node:fs';
import { join, resolve, relative, dirname } from 'node:path';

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
const all = walk(ROOT);
const htmls = all.filter((f) => f.endsWith('.html'));
const rel = (f) => relative(ROOT, f).replace(/\\/g, '/');

const issues = [];
const bad = (lvl, page, rule, msg) => issues.push({ lvl, page, rule, msg });
const get = (s, re) => { const m = s.match(re); return m ? m[1].trim() : ''; };

const seenTitle = new Map(), seenDesc = new Map();

for (const f of htmls) {
  const s = readFileSync(f, 'utf8');
  const p = rel(f);

  const title = get(s, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const desc = get(s, /<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonical = get(s, /<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const robots = get(s, /<meta\s+name="robots"\s+content="([^"]*)"/i);
  const base = p.split('/').pop();

  if (!title) bad('CRITICAL', p, 'title', '缺 <title>');
  else {
    if (title.length > 65) bad('LOW', p, 'title', `过长 ${title.length} 字符`);
    if (seenTitle.has(title)) bad('HIGH', p, 'title', `与 ${seenTitle.get(title)} 重复`);
    else seenTitle.set(title, p);
  }
  if (!desc) bad('HIGH', p, 'description', '缺 meta description');
  else if (desc.length < 60 || desc.length > 165) bad('LOW', p, 'description', `长度 ${desc.length}`);
  else if (seenDesc.has(desc)) bad('MEDIUM', p, 'description', `与 ${seenDesc.get(desc)} 重复`);
  else seenDesc.set(desc, p);

  if (!canonical) bad('HIGH', p, 'canonical', '缺 canonical');
  else if (!canonical.endsWith(base) && !canonical.endsWith('/')) bad('HIGH', p, 'canonical', `不指向自身：${canonical}`);

  const alts = [...s.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"/gi)].map((m) => m[1].toLowerCase());
  if (alts.length && !alts.includes('x-default')) bad('MEDIUM', p, 'hreflang', '有 hreflang 但缺 x-default');

  for (const need of ['og:title', 'og:description', 'og:image', 'og:url']) {
    if (!s.includes(`property="${need}"`)) bad('MEDIUM', p, 'og', `缺 ${need}`);
  }
  const ogImg = get(s, /<meta\s+property="og:image"\s+content="([^"]*)"/i);
  if (ogImg) {
    const local = ogImg.replace(/^https?:\/\/[^/]+\//, '');
    if (local && !existsSync(join(ROOT, local))) bad('HIGH', p, 'og:image', `图片不存在 ${local}`);
  }
  if (!s.includes('name="twitter:card"')) bad('LOW', p, 'twitter', '缺 twitter:card');

  const h1 = (s.match(/<h1[\s>]/gi) || []).length;
  if (h1 !== 1) bad(h1 ? 'MEDIUM' : 'HIGH', p, 'h1', `h1 数量 ${h1}`);

  const imgs = [...s.matchAll(/<img\b[^>]*>/gi)];
  const noAlt = imgs.filter((m) => !/\balt\s*=/.test(m[0])).length;
  if (noAlt) bad('MEDIUM', p, 'img-alt', `${noAlt} 张图缺 alt`);

  for (const m of s.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const j = JSON.parse(m[1]);
      const types = JSON.stringify(j).match(/"@type"\s*:\s*"([^"]+)"/g) || [];
      if (!types.length) bad('LOW', p, 'jsonld', '无 @type');
    } catch (e) { bad('CRITICAL', p, 'jsonld', 'JSON-LD 不可解析：' + e.message.slice(0, 60)); }
  }

  // 内链目标存在性（只查同站 .html）
  for (const m of s.matchAll(/href="([^"#:]+\.html)(?:[?#][^"]*)?"/gi)) {
    const target = join(dirname(f), m[1]);
    if (!existsSync(target)) bad('HIGH', p, 'link', `断链 ${m[1]}`);
  }
}

// sitemap ↔ 文件
const sm = join(ROOT, 'sitemap.xml');
if (existsSync(sm)) {
  const xml = readFileSync(sm, 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const u of urls) {
    const local = u.replace(/^https?:\/\/[^/]+\//, '');
    if (local && !existsSync(join(ROOT, local))) bad('HIGH', 'sitemap.xml', 'sitemap', `${local} 无对应文件`);
  }
  const indexed = htmls.filter((f) => !/noindex/i.test(readFileSync(f, 'utf8')));
  if (urls.length < indexed.length - 2) bad('MEDIUM', 'sitemap.xml', 'sitemap', `可索引页 ${indexed.length} 但 sitemap 仅 ${urls.length} 条`);
} else bad('HIGH', '.', 'sitemap', '缺 sitemap.xml');

const rb = join(ROOT, 'robots.txt');
if (existsSync(rb)) {
  const t = readFileSync(rb, 'utf8');
  if (!/sitemap:/i.test(t)) bad('MEDIUM', 'robots.txt', 'robots', '缺 Sitemap 指令');
} else bad('HIGH', '.', 'robots', '缺 robots.txt');

// 输出
const W = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
issues.sort((a, b) => W[a.lvl] - W[b.lvl] || a.page.localeCompare(b.page));
const counts = issues.reduce((o, i) => ((o[i.lvl] = (o[i.lvl] || 0) + 1), o), {});
console.log(`\nSEO check — ${ROOT} — ${htmls.length} 页`);
console.log(`CRITICAL ${counts.CRITICAL || 0} / HIGH ${counts.HIGH || 0} / MEDIUM ${counts.MEDIUM || 0} / LOW ${counts.LOW || 0}\n`);
for (const i of issues.slice(0, 40)) console.log(`[${i.lvl}] ${i.page} · ${i.rule} — ${i.msg}`);
if (issues.length > 40) console.log(`… 省略 ${issues.length - 40} 条`);

const out = arg('json');
if (out) writeFileSync(out, JSON.stringify(issues, null, 2));
process.exit(counts.CRITICAL || counts.HIGH ? 1 : 0);

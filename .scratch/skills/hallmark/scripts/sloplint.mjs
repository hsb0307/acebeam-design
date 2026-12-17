#!/usr/bin/env node
/**
 * hallmark / sloplint.mjs — 设计一致性机械检查（零依赖）
 *
 *   node sloplint.mjs --dir <站点根> [--all] [--json <out>]
 *
 * 退出码：0 无 FAIL；1 有 FAIL。
 * 只报事实与计数，不做审美判断；审美项留给 SKILL.md §3 的人工步骤。
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve, relative } from 'node:path';

const argv = process.argv.slice(2);
const arg = (k, d) => { const i = argv.indexOf('--' + k); return i === -1 ? d : argv[i + 1]; };
const flag = (k) => argv.includes('--' + k);
const ROOT = resolve(arg('dir', '.'));
const SKIP = new Set(['.git', 'node_modules', '.scratch', '.workbuddy', 'assets/vendors', '.hallmark']);

const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { if (name !== 'vendors') walk(p, out); }
    else out.push(p);
  }
  return out;
};

const files = walk(ROOT);
const htmls = files.filter((f) => f.endsWith('.html'));
const cssFiles = files.filter((f) => f.endsWith('.css'));
const rel = (f) => relative(ROOT, f).replace(/\\/g, '/');
const strip = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

const R = [];
const add = (id, name, level, count, detail) => R.push({ id, name, level, count, detail });

// ---------- HTML 侧 ----------
const htmlIssues = { h1: [], img: [], noScript: [] };
for (const f of htmls) {
  const s = readFileSync(f, 'utf8');
  const h1 = (s.match(/<h1[\s>]/gi) || []).length;
  if (h1 !== 1) htmlIssues.h1.push(`${rel(f)} (${h1})`);
  for (const m of s.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    const miss = ['width', 'height', 'decoding'].filter((a) => !new RegExp(`\\b${a}\\s*=`, 'i').test(tag));
    if (miss.length) {
      const src = (tag.match(/src="([^"]*)"/) || [, '?'])[1];
      htmlIssues.img.push(`${rel(f)} ${src} 缺 ${miss.join('/')}`);
    }
  }
}
add('H1', '每页恰好一个 <h1>', htmlIssues.h1.length ? 'FAIL' : 'PASS', htmlIssues.h1.length,
  htmlIssues.h1.slice(0, 8).join('; '));
add('H2', '<img> 带 width/height/decoding', htmlIssues.img.length ? 'FAIL' : 'PASS', htmlIssues.img.length,
  htmlIssues.img.slice(0, 5).join('; '));

// ---------- CSS 侧 ----------
const css = cssFiles.map((f) => ({ f, src: strip(readFileSync(f, 'utf8')) }));
const allCss = css.map((c) => c.src).join('\n');

// R48：颜色字面量（排除 :root 定义块与 rgba/transparent/inherit）
const ROOTS = css.map((c) => (c.src.match(/:root\s*\{[\s\S]*?\}/g) || []).join('\n'));
const nonRoot = css.map((c) => {
  let s = (c.src.match(/:root\s*\{[\s\S]*?\}/g) || []).join('\n');
  return { f: c.f, src: c.src.split(s).join('') };
});
const colorHits = [];
for (const c of nonRoot) {
  for (const m of c.src.matchAll(/#[0-9a-fA-F]{3,8}\b|\brgba?\([^)]*\)/g)) {
    const v = m[0].toLowerCase();
    if (v === '#fff' || v === '#ffffff' || v === 'white') continue; // 组件内部纯白底豁免
    if (v.startsWith('rgba') || v.startsWith('rgb')) continue;      // 透明度层豁免
    colorHits.push(`${rel(c.f)} ${v}`);
  }
}
add('R48', '颜色字面量必须来自 token', colorHits.length > 5 ? 'FAIL' : colorHits.length ? 'WARN' : 'PASS',
  colorHits.length, colorHits.slice(0, 10).join('; '));

// R63：按钮文字尾部箭头
const arrowBtn = [];
for (const f of htmls) {
  const s = readFileSync(f, 'utf8');
  for (const m of s.matchAll(/<(a|button)\b[^>]*>([\s\S]{0,120}?)<\/\1>/gi)) {
    if (/→|➔|›|»/.test(m[2].replace(/<[^>]*>/g, ''))) arrowBtn.push(rel(f));
  }
}
const uniqArrow = [...new Set(arrowBtn)];
add('R63', '按钮文字不接箭头字符', uniqArrow.length ? 'WARN' : 'PASS', uniqArrow.length,
  `${uniqArrow.length} 处，例：${uniqArrow.slice(0, 3).join(', ')}`);

// H3：圆角集合
const radii = new Map();
for (const m of allCss.matchAll(/border-radius:\s*([^;}]+)/g)) {
  for (const part of m[1].split('/')[0].split(/\s+/)) {
    const v = part.trim();
    if (!v || v.startsWith('var(')) continue;
    radii.set(v, (radii.get(v) || 0) + 1);
  }
}
const radiusList = [...radii.entries()].sort((a, b) => b[1] - a[1]);
add('H3', '圆角值集合收敛（>6 档为漂移）', radiusList.length > 6 ? 'WARN' : 'PASS', radiusList.length,
  radiusList.slice(0, 8).map(([v, n]) => `${v}×${n}`).join(', '));

// H4：box-shadow 唯一值
const shadows = new Set();
for (const m of allCss.matchAll(/box-shadow:\s*([^;}]+)/g)) shadows.add(m[1].trim());
add('H4', 'box-shadow 唯一值 ≤ 4', shadows.size > 4 ? 'WARN' : 'PASS', shadows.size, `${shadows.size} 种`);

// H5：font-size 字面量占比
const fsAll = [...allCss.matchAll(/font-size:\s*([^;}]+)/g)].map((m) => m[1].trim());
const fsLit = fsAll.filter((v) => /^[\d.]+(px|rem|em)$/.test(v));
const ratio = fsAll.length ? fsLit.length / fsAll.length : 0;
add('H5', 'font-size 字面量占比 < 15%', ratio > 0.15 ? 'WARN' : 'PASS', fsLit.length,
  `${(ratio * 100).toFixed(0)}% (${fsLit.length}/${fsAll.length})`);

// H6：focus-visible
const fv = (allCss.match(/:focus-visible/g) || []).length;
add('H6', '存在 :focus-visible 焦点环', fv ? 'PASS' : 'FAIL', fv, `${fv} 处声明`);

// H7：hover 覆盖率（粗算：含 :hover 的规则数 / 可交互选择器数）
const inter = (allCss.match(/\.(btn|button|link|nav-link|card|tab)\b/g) || []).length;
const hover = (allCss.match(/:hover/g) || []).length;
const cov = inter ? hover / inter : 0;
add('H7', 'hover 反馈覆盖率 ≥ 90%', cov >= 0.9 ? 'PASS' : cov >= 0.6 ? 'WARN' : 'FAIL', hover,
  `${(cov * 100).toFixed(0)}% (${hover}/${inter})`);

// ---------- 输出 ----------
const order = { FAIL: 0, WARN: 1, PASS: 2 };
R.sort((a, b) => order[a.level] - order[b.level]);
const fails = R.filter((r) => r.level === 'FAIL').length;
console.log(`\nHallmark sloplint — ${ROOT}`);
console.log(`${htmls.length} HTML / ${cssFiles.length} CSS\n`);
console.log('| 规则 | 判定 | 计数 | 证据 |');
console.log('|---|---|---|---|');
for (const r of R) console.log(`| ${r.id} ${r.name} | ${r.level} | ${r.count} | ${r.detail || '-'} |`);
console.log(`\n结论：${fails ? `有 ${fails} 项 FAIL` : '无 FAIL'}`);

const out = arg('json');
if (out) writeFileSync(out, JSON.stringify(R, null, 2));
process.exit(fails ? 1 : 0);

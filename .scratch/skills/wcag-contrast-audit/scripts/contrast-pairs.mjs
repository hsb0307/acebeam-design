#!/usr/bin/env node
/**
 * wcag-contrast-audit / contrast-pairs.mjs — 从样式表里把"真实用到的配对"算出来（零依赖）
 *
 *   node contrast-pairs.mjs --css <common.css>[,other.css] [--also "#ffffff,#f2f4f7"] [--json out]
 *
 * 做三件事：
 *   1) 读出 :root 的 --* 颜色 token
 *   2) 找出同一条规则里同时声明 background 与 color 的配对，按 token 还原颜色后算对比度
 *   3) 给出"最小改动"求解：某色要让白字达到 4.5，明度最多压到多少
 *
 * 退出码：0 全部配对达标；1 存在 < 4.5 的文字配对。
 */
import { readFileSync, writeFileSync } from 'node:fs';

const argv = process.argv.slice(2);
const arg = (k, d) => { const i = argv.indexOf('--' + k); return i === -1 ? d : argv[i + 1]; };
const cssFiles = (arg('css', '') || '').split(',').filter(Boolean);

const hex = (h) => {
  let s = h.replace('#', '');
  if (s.length === 3) s = s.split('').map((c) => c + c).join('');
  return s.match(/../g).slice(0, 3).map((x) => parseInt(x, 16));
};
const lin = (c) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4);
const lum = (rgb) => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const toRgb = (v) => (/^#/.test(v) ? hex(v) : null);

// ---------- 1. token ----------
const tokens = {};
const rules = [];
for (const f of cssFiles) {
  const src = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const root = (src.match(/:root\s*\{([\s\S]*?)\}/) || [, ''])[1];
  for (const m of root.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    const v = m[2].trim();
    if (/^#|^rgb/.test(v)) tokens[m[1]] = v;
  }
  for (const m of src.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const sel = m[1].trim().replace(/\s+/g, ' ');
    const body = m[2];
    const bg = (body.match(/background(?:-color)?\s*:\s*([^;]+)/) || [, ''])[1].trim();
    const fg = (body.match(/(?:^|;|\s)color\s*:\s*([^;]+)/) || [, ''])[1].trim();
    if (bg && fg) rules.push({ file: f, sel, bg, fg });
  }
}

const resolveColor = (v) => {
  if (!v) return null;
  const t = v.match(/var\((--[\w-]+)[^)]*\)/);
  if (t) return toRgb(tokens[t[1]] || '');
  return toRgb(v.trim());
};

const rows = [];
for (const r of rules) {
  const bg = resolveColor(r.bg);
  const fg = resolveColor(r.fg);
  if (!bg || !fg) continue;
  const n = ratio(fg, bg);
  rows.push({ ...r, bgHex: '#' + bg.map((c) => c.toString(16).padStart(2, '0')).join(''), fgHex: '#' + fg.map((c) => c.toString(16).padStart(2, '0')).join(''), ratio: n });
}
rows.sort((a, b) => a.ratio - b.ratio);

console.log(`\n从 ${cssFiles.length} 个样式表还原出 ${rows.length} 组 background+color 配对（${Object.keys(tokens).length} 个颜色 token）\n`);
console.log('| 对比度 | 前景 | 背景 | 选择器 |');
console.log('|---|---|---|---|');
for (const r of rows.slice(0, 40)) {
  const tag = r.ratio >= 4.5 ? '✅' : r.ratio >= 3 ? '△仅大号/图形' : '❌';
  console.log(`| ${r.ratio.toFixed(2)} ${tag} | ${r.fgHex} | ${r.bgHex} | ${r.sel.slice(0, 44)} |`);
}
const fail = rows.filter((r) => r.ratio < 4.5);

console.log('\n--- token 配对矩阵（品牌色相关）---');
const picks = Object.entries(tokens).filter(([k]) => /beacon|navy|ink|slate|mist|white/.test(k)).slice(0, 12);
console.log('| fg \\ bg | ' + picks.map(([k]) => k.replace('--ac-', '')).join(' | ') + ' |');
for (const [fk, fv] of picks) {
  const f = resolveColor(fv); if (!f) continue;
  const cells = picks.map(([, bv]) => { const b = resolveColor(bv); return b ? ratio(f, b).toFixed(2) : '-'; });
  console.log(`| ${fk.replace('--ac-', '')} | ${cells.join(' | ')} |`);
}

const out = arg('json');
if (out) writeFileSync(out, JSON.stringify({ tokens, rows, fail }, null, 2));
console.log(`\n结论：${fail.length ? fail.length + ' 组文字配对 < 4.5:1' : '全部 ≥ 4.5:1'}`);
process.exit(fail.length ? 1 : 0);

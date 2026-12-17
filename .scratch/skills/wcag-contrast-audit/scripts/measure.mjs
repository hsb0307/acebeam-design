#!/usr/bin/env node
/**
 * wcag-contrast-audit / measure.mjs
 * 零依赖：本地静态服务器 + Edge headless(CDP) + 真实渲染下的 WCAG 2.1 对比度实测。
 *
 * 用法：
 *   node measure.mjs --dir . --pages index.html,product-detail.html [--width 1440] [--json out.json]
 *   node measure.mjs --dir . --all                      # 目录下所有 *.html（递归，跳过 .scratch/.git）
 *
 * 判定：正文 4.5:1；大号字(>=24px 或 >=18.66px 且 weight>=700) 3:1。
 * 文字背后是图片/渐变时无法算准，标 onImage 单独统计，不计入不达标。
 */

import { createServer } from 'node:http';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';

const argv = process.argv.slice(2);
const arg = (k, d) => {
  const i = argv.indexOf('--' + k);
  return i === -1 ? d : argv[i + 1];
};
const flag = (k) => argv.includes('--' + k);

const ROOT = resolve(arg('dir', '.'));
const WIDTH = Number(arg('width', 1440));
const PORT = Number(arg('port', 8123));
const SKIP = new Set(['.git', 'node_modules', '.scratch', '.workbuddy']);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

function collectHtml(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) collectHtml(p, out);
    else if (name.endsWith('.html')) {
      out.push(p.slice(ROOT.length + 1).replace(/\\/g, '/'));
    }
  }
  return out;
}

const server = createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const file = join(ROOT, url === '/' ? 'index.html' : url);
  try {
    const buf = readFileSync(file);
    res.writeHead(200, { 'Content-Type': MIME[extname(file).toLowerCase()] || 'application/octet-stream' });
    res.end(buf);
  } catch {
    res.writeHead(404).end('not found');
  }
});

const PAGES = flag('all')
  ? collectHtml(ROOT)
  : (arg('pages', 'index.html') || 'index.html').split(',').map((s) => s.trim()).filter(Boolean);

// ---- 注入浏览器端的测量函数 ----
const PROBE = String.raw`
(() => {
  const toRGBA = (s) => {
    const m = String(s).match(/rgba?\(([^)]+)\)/);
    if (!m) return [0, 0, 0, 0];
    const p = m[1].split(/[,\/\s]+/).filter(Boolean).map(Number);
    return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
  };
  const chan = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const lum = (c) => 0.2126 * chan(c[0]) + 0.7152 * chan(c[1]) + 0.0722 * chan(c[2]);
  const ratio = (a, b) => { const x = lum(a), y = lum(b); const hi = Math.max(x, y), lo = Math.min(x, y); return (hi + 0.05) / (lo + 0.05); };
  const blend = (fg, bg) => [fg[0] * fg[3] + bg[0] * (1 - fg[3]), fg[1] * fg[3] + bg[1] * (1 - fg[3]), fg[2] * fg[3] + bg[2] * (1 - fg[3]), 1];

  const bgOf = (el) => {
    const stack = [];
    let hasImg = false;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.backgroundImage && s.backgroundImage !== 'none') hasImg = true;
      const c = toRGBA(s.backgroundColor);
      if (c[3] > 0) { stack.push(c); if (c[3] >= 1) break; }
    }
    let base = [255, 255, 255, 1];
    for (let i = stack.length - 1; i >= 0; i--) base = blend(stack[i], base);
    return { color: base, hasImg };
  };

  const pathOf = (el) => {
    const bits = [];
    for (let n = el; n && n.nodeType === 1 && bits.length < 3; n = n.parentElement) {
      let s = n.tagName.toLowerCase();
      if (n.id) s += '#' + n.id;
      const cls = (n.className && typeof n.className === 'string' ? n.className : '').trim().split(/\s+/).filter(Boolean).slice(0, 2);
      if (cls.length) s += '.' + cls.join('.');
      bits.unshift(s);
    }
    return bits.join(' > ');
  };

  const isRenderable = (el) => {
    if (!el || el.nodeType !== 1) return false;
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0) return false;
    if (s.clip !== 'auto' && s.clip !== 'rect(auto, auto, auto, auto)') return false; // .visually-hidden
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    if (parseFloat(s.fontSize) < 1) return false; // 图标替字（font-size:0）
    if (el.closest('[hidden]')) return false;
    if (el.closest('.visually-hidden, .sr-only')) return false;
    return true;
  };

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const t = walker.currentNode;
    if (!t.nodeValue || !t.nodeValue.trim()) continue;
    const el = t.parentElement;
    if (!el) continue;
    if (/^(SCRIPT|STYLE|NOSCRIPT|TITLE)$/.test(el.tagName)) continue;
    if (!isRenderable(el)) continue;
    nodes.push([t, el]);
  }

  const out = [];
  for (const [t, el] of nodes) {
    const s = getComputedStyle(el);
    const fg = toRGBA(s.color);
    const bg = bgOf(el);
    const size = parseFloat(s.fontSize);
    const weight = Number(s.fontWeight) || 400;
    const large = size >= 24 || (size >= 18.66 && weight >= 700);
    const fgOnBg = fg[3] < 1 ? blend(fg, bg.color) : fg;
    const r = ratio(fgOnBg, bg.color);
    const need = large ? 3 : 4.5;
    out.push({
      text: t.nodeValue.trim().slice(0, 46),
      path: pathOf(el),
      size: Math.round(size * 10) / 10,
      weight,
      large,
      fg: 'rgb(' + fg.slice(0, 3).map(Math.round).join(',') + ')',
      bg: 'rgb(' + bg.color.slice(0, 3).map(Math.round).join(',') + ')',
      ratio: Math.round(r * 100) / 100,
      need,
      pass: r >= need,
      onImage: bg.hasImg,
      gradientText: s.webkitTextFillColor && s.webkitTextFillColor !== s.color,
    });
  }
  return {
    url: location.pathname,
    title: document.title,
    total: out.length,
    h1: document.querySelectorAll('h1').length,
    failures: out.filter((x) => !x.pass && !x.onImage && !x.gradientText),
    onImage: out.filter((x) => x.onImage).length,
    worst: out.filter((x) => !x.onImage).sort((a, b) => a.ratio - b.ratio).slice(0, 3),
  };
})()
`;

async function cdp() {
  const edge = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ].find((p) => { try { statSync(p); return true; } catch { return false; } });
  if (!edge) throw new Error('未找到 Edge/Chrome 可执行文件');

  const port = 9000 + Math.floor(Math.random() * 900);
  const profile = join(tmpdir(), 'wcag-cdp-' + Date.now());
  const child = spawn(edge, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--hide-scrollbars', '--mute-audio', `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`, `--window-size=${WIDTH},900`, 'about:blank',
  ], { stdio: 'ignore' });

  const base = `http://127.0.0.1:${port}`;
  let targets;
  for (let i = 0; i < 60; i++) {
    try { targets = await (await fetch(base + '/json/list')).json(); if (targets.length) break; } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  if (!targets || !targets.length) throw new Error('CDP 启动超时');

  const page = targets.find((t) => t.type === 'page') || targets[0];
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

  let id = 0;
  const pending = new Map();
  const events = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); return; }
    const q = events.get(msg.method);
    if (q && q.length) q.shift()(msg.params);
  };
  const send = (method, params = {}) =>
    new Promise((res) => { const mid = ++id; pending.set(mid, res); ws.send(JSON.stringify({ id: mid, method, params })); });
  const once = (method) => new Promise((res) => { const q = events.get(method) || []; q.push(res); events.set(method, q); });

  return { child, ws, send, once, profile };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const main = async () => {
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  console.log(`静态服务器 http://127.0.0.1:${PORT}  视口 ${WIDTH}px  页面 ${PAGES.length} 个`);

  const { child, ws, send, once } = await cdp();
  await send('Page.enable');
  await send('Runtime.enable');

  const results = [];
  try {
    for (const p of PAGES) {
      const loaded = once('Page.loadEventFired');
      await send('Page.navigate', { url: `http://127.0.0.1:${PORT}/${p}` });
      await Promise.race([loaded, sleep(15000)]);
      await sleep(450);
      const r = await send('Runtime.evaluate', { expression: PROBE, returnByValue: true, awaitPromise: false });
      const v = r.result?.result?.value;
      if (!v) { console.log(`✗ ${p} 无法求值`); continue; }
      results.push({ page: p, ...v });
      const bad = v.failures.length;
      const mark = bad ? '✗' : '✓';
      console.log(`${mark} ${p.padEnd(34)} 文本节点 ${String(v.total).padStart(4)}  不达标 ${String(bad).padStart(3)}  图片背景 ${String(v.onImage).padStart(3)}  h1×${v.h1}`);
      for (const f of v.failures.slice(0, 6)) {
        console.log(`     ${f.ratio}:1 (需${f.need}) ${f.size}px/${f.weight}  "${f.text}"`);
        console.log(`       ${f.path}  ${f.fg} on ${f.bg}`);
      }
    }
  } finally {
    try { ws.close(); } catch {}
    try { child.kill(); } catch {}
  }

  const totalFail = results.reduce((n, r) => n + r.failures.length, 0);
  const totalText = results.reduce((n, r) => n + r.total, 0);
  const pagesBad = results.filter((r) => r.failures.length).length;
  console.log(`\n汇总：${results.length} 页 / ${totalText} 个可见文本节点 / 不达标 ${totalFail} 处（涉及 ${pagesBad} 页）`);
  const out = arg('json');
  if (out) { writeFileSync(out, JSON.stringify(results, null, 2)); console.log('明细已写入 ' + out); }
  server.close();
  process.exit(totalFail ? 1 : 0);
};

main().catch((e) => { console.error(e); server.close(); process.exit(2); });

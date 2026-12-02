#!/usr/bin/env node
/**
 * 把 landing/index.html（单文件原型）预渲染成 www.dsh.so/market/plugin/ 的两份静态页。
 *
 * 为什么需要这一步：原型是「英文 HTML + JS 换文案」，中文页首字节没有正文；
 * 而 site-architecture.md 的红线是各语言必须是独立 URL、正文在首字节的静态 HTML。
 * 这里用本机 Chrome 跑一遍 JS，把渲染后的 DOM 落盘，原型依旧是唯一文案来源。
 *
 * 为什么不用 chrome --dump-dom：Windows 上 DOM 一大就被管道截断
 * （实测这个 1247 行的页面只吐出 49KB 就断在 mk-search 上），所以走 CDP，
 * 用 Runtime.evaluate 取 document.documentElement.outerHTML。
 *
 * 产物会被再加载一次做运行时体检：注入的 data-locale 若失效，
 * /zh/ 会在浏览器里被 JS 翻回英文——那是快照检查看不出来的坑。
 *
 * 用法：node scripts/build-landing.mjs
 * 产物：dist-landing/market/plugin/index.html（en）
 *       dist-landing/zh/market/plugin/index.html（zh）
 * 这两份文件原样拷进主站仓库 public/ 同名路径即可发布（见 DEPLOY.md）。
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'landing', 'index.html');
const OUT = join(ROOT, 'dist-landing');
const ORIGIN = 'https://www.dsh.so';
const EN_PATH = '/market/plugin/';
const ZH_PATH = '/zh/market/plugin/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'Google', 'Chrome', 'Application', 'chrome.exe'),
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].filter(Boolean);

function findChrome() {
  for (const p of CHROME_CANDIDATES) if (existsSync(p)) return p;
  throw new Error('找不到 Chrome/Edge，请用 CHROME_PATH 指定浏览器可执行文件');
}

async function freePort() {
  return new Promise((res, rej) => {
    const s = createServer();
    s.once('error', rej);
    s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => res(port)); });
  });
}

async function waitForDevtools(port, proc) {
  for (let i = 0; i < 200; i++) {
    if (proc.exitCode !== null) throw new Error('Chrome 提前退出，退出码 ' + proc.exitCode);
    try {
      const r = await fetch('http://127.0.0.1:' + port + '/json/version');
      if (r.ok) return;
    } catch {}
    await sleep(100);
  }
  throw new Error('等不到 Chrome DevTools 端口 ' + port);
}

function cdp(ws) {
  let id = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  };
  return (method, params = {}) => new Promise((res) => {
    const i = ++id;
    pending.set(i, res);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
}

/** 打开一个 URL，跑完 JS 后把 fn(send) 的结果带回来，然后收摊。 */
async function withPage(url, fn) {
  const chrome = findChrome();
  const port = await freePort();
  const profile = join(tmpdir(), 'dsh-market-landing-' + Date.now() + '-' + Math.random().toString(36).slice(2));
  const proc = spawn(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--window-size=1440,2600', '--remote-debugging-port=' + String(port),
    '--user-data-dir=' + profile, 'about:blank',
  ], { stdio: 'ignore' });
  try {
    await waitForDevtools(port, proc);
    const created = await fetch(
      'http://127.0.0.1:' + port + '/json/new?' + encodeURIComponent(url),
      { method: 'PUT' },
    );
    const target = await created.json();
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    const send = cdp(ws);
    for (let i = 0; i < 200; i++) {
      const r = await send('Runtime.evaluate', { expression: 'document.readyState', returnByValue: true });
      if (r.result?.result?.value === 'complete') break;
      await sleep(50);
    }
    // fitMock() 在 200ms 后重算一次面板缩放，等它落定再取值
    await sleep(500);
    const value = await fn(send);
    ws.close();
    return value;
  } finally {
    proc.kill();
    await sleep(200);
    try { rmSync(profile, { recursive: true, force: true }); } catch {}
  }
}

async function evalValue(send, expression) {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true });
  return r.result?.result?.value;
}

async function bakeFromSource(lang) {
  const url = pathToFileURL(SRC).href + '?lang=' + lang;
  const html = await withPage(url, (send) => evalValue(send, 'document.documentElement.outerHTML'));
  if (!html || html.length < 50000) throw new Error(lang + ': 取回的 DOM 太小（' + (html ? html.length : 0) + ' 字符）');
  return '<!doctype html>\n' + html;
}

const L = {
  // marker/other 用不随索引数字变化的固定句式：数字每轮刷新都要改，句式不会。
  // marker/other：静态快照体检用（在 HTML 里必须是不带标签的连续文本）。
  // runMarker/runOther：运行时体检只看 document.body.innerText 的前 600 字，所以必须落在首屏。
  // 都不带数字——索引数字每轮刷新都要改，句子不会。
  en: {
    lang: 'en', marker: 'Questions people ask', other: '常被问到的问题',
    runMarker: 'Install only the ones that', runOther: '只装「跑得起来」',
    canonical: ORIGIN + EN_PATH,
  },
  zh: {
    lang: 'zh-CN', marker: '常被问到的问题', other: 'Questions people ask',
    runMarker: '只装「跑得起来」', runOther: 'Install only the ones that',
    canonical: ORIGIN + ZH_PATH,
  },
};

function visibleOf(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
}

/** 对落盘的产物做静态体检：首字节里有没有该语言的正文、结构化数据、渲染结果。 */
function checkSnapshot(html, lang) {
  const c = L[lang];
  const v = visibleOf(html);
  const bad = [];
  if (!html.startsWith('<!doctype html>')) bad.push('缺少 doctype');
  if (!html.includes('html lang="' + c.lang + '"')) bad.push('html lang 不是 ' + c.lang);
  if (!html.includes('data-locale="' + lang + '"')) bad.push('缺少 data-locale="' + lang + '"');
  if (!v.includes(c.marker)) bad.push('正文里缺少: ' + c.marker);
  if (v.includes(c.other)) bad.push('正文串了另一种语言: ' + c.other);
  if (!/"@type":\s*"SoftwareApplication"/.test(html)) bad.push('JSON-LD 缺 SoftwareApplication');
  if (!/"@type":\s*"FAQPage"/.test(html)) bad.push('JSON-LD 缺 FAQPage');
  const canon = /<link[^>]*rel="canonical"[^>]*href="([^"]+)"/.exec(html);
  if (!canon) bad.push('缺少 canonical');
  else if (canon[1] !== c.canonical) bad.push('canonical 是 ' + canon[1] + '，应为 ' + c.canonical);
  if (!/class="sec"/.test(v)) bad.push('01–07 章节没有渲染');
  if (!/<details/.test(v)) bad.push('FAQ 没有渲染');
  if (!/<article class="mk-card"/.test(v)) bad.push('市场面板卡片没有渲染');
  return bad;
}

/** 对落盘的产物做运行时体检：脚本二次执行后，语言不能被翻回去。 */
async function checkRuntime(file, lang) {
  const c = L[lang];
  const probe = await withPage(pathToFileURL(file).href, (send) => evalValue(send,
    '(function(){var s=Array.prototype.slice.call(document.querySelectorAll(\'script\'));' +
    'return JSON.stringify({lang:document.documentElement.lang,title:document.title,' +
    'text:document.body.innerText.slice(0,600)});})()'
  ));
  const got = JSON.parse(probe || '{}');
  const bad = [];
  if (got.lang !== c.lang) bad.push('运行时 html lang 变成 ' + got.lang);
  if (!(got.text || '').includes(c.runMarker)) bad.push('运行时正文里没有 ' + c.runMarker);
  if ((got.text || '').includes(c.runOther)) bad.push('运行时正文被翻成另一种语言');
  return bad;
}

// 语言 -> 线上路径 / 落盘路径（两者必须一一对应，否则 canonical 会谎报）
const DEST = {
  en: { urlPath: EN_PATH, file: join(OUT, 'market', 'plugin', 'index.html') },
  zh: { urlPath: ZH_PATH, file: join(OUT, 'zh', 'market', 'plugin', 'index.html') },
};

let failed = false;
for (const lang of ['en', 'zh']) {
  let html = await bakeFromSource(lang);
  // data-locale 是给线上脚本看的：它决定重新渲染时用哪本字典。
  html = html.replace('<html lang="' + L[lang].lang + '">', '<html lang="' + L[lang].lang + '" data-locale="' + lang + '">');
  const dest = DEST[lang].file;
  mkdirSync(dirname(dest), { recursive: true });

  const staticBad = checkSnapshot(html, lang);
  if (staticBad.length) {
    failed = true;
    console.error('[' + lang + '] 快照体检不通过：');
    for (const p of staticBad) console.error('  - ' + p);
    continue;
  }

  writeFileSync(dest, html, 'utf8');

  const runtimeBad = await checkRuntime(dest, lang);
  if (runtimeBad.length) {
    failed = true;
    console.error('[' + lang + '] 运行时体检不通过：');
    for (const p of runtimeBad) console.error('  - ' + p);
    continue;
  }

  console.log('[build-landing] ' + lang + ' -> ' + dest + '  ' + (Buffer.byteLength(html) / 1024).toFixed(1) + ' KB  快照+运行时都通过');
}

if (failed) process.exit(1);

console.log('[build-landing] ok  (source landing/index.html ' + (Buffer.byteLength(readFileSync(SRC, 'utf8')) / 1024).toFixed(1) + ' KB)');

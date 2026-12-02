# 落地页怎么发布（www.dsh.so/market/plugin/）

> 决策（2026-11-29，最终）：**不做子域**。落地页挂在主站产品路径下：
> `https://www.dsh.so/market/plugin/`（英文，canonical 自身）+ `https://www.dsh.so/zh/market/plugin/`（中文，canonical 自身）。
> `hreflang` en / zh-CN / x-default（指英文）。中间考虑过独立子域 market.dsh.so 并已跑通，后来撤回——
> 理由：既然流量来自主站首页模块，留在同域能继承主站权重与站内入口，少一套 GSC/sitemap/DNS 维护。

## 分工

| 仓库 | 负责 |
| --- | --- |
| `dsh-market`（本仓库） | 文案与设计：`landing/index.html` 是唯一文案来源；`scripts/build-landing.mjs` 把原型预渲染成两份静态页 |
| `dsh-so-rd/dsh.so` | 发布：静态页放进 `public/`，主站流水线构建时原样拷贝进产物，不改 Astro 路由 |

## 为什么是 `public/` 外挂静态页，不是 `.astro` 页面

原型是一份**完整 HTML 文档**（自带 nav / hero / 页脚 / 内联样式），正文由 JS 从字典渲染。
要变成 `.astro` 页面就得拆成组件、把 Tailwind 换回它的手写 CSS —— 那是重做一遍页面。
放进 `public/` 则是原样直通：Astro 不介入、不套 `Base.astro`、不需要新路由，
同时天然满足 site-architecture.md 的红线（两种语言各自独立 URL、正文与 JSON-LD 都在首字节里）。

## 构建（在 dsh-market 仓库）

```powershell
cd E:\AgentsWs\dsh-so-projects\dsh-market
node scripts/build-landing.mjs
```

产物：

```
dist-landing/market/plugin/index.html      英文
dist-landing/zh/market/plugin/index.html   中文
```

脚本用 CDP 驱动本机 Chrome/Edge 跑完页面 JS，再取 `document.documentElement.outerHTML`
（不用 `--dump-dom`：Windows 上 DOM 一大就被管道截断）。落盘前做两轮体检：

1. **快照**：首字节里有该语言正文、01–09 章节、FAQ、市场卡片、canonical 精确等于目标 URL、两段 JSON-LD；
2. **运行时**：把产物再加载一次，确认脚本二次执行后语言不会被翻回去（`data-locale` 失效时中文页会变英文）。

任一项不过就退出码 1，不写半成品。

## 发布（拷贝 + 提交）

```powershell
$src = 'E:\AgentsWs\dsh-so-projects\dsh-market\dist-landing'
$dst = 'E:\AgentsWs\dsh-so-projects\dsh-so-rd\dsh.so\public'
Copy-Item "$src\market\plugin\index.html"    "$dst\market\plugin\index.html" -Force
Copy-Item "$src\zh\market\plugin\index.html" "$dst\zh\market\plugin\index.html" -Force
```

然后按主站流程走：push 到 `main` → 拿到 preview URL 验收 → `workflow_dispatch` 选 `target=production`。
（定时流水线也会直接上生产，所以别把半成品推到 main。）

`src/data/sitemap-static-pages.ts` 里已经加了 `{ path: '/market/plugin/', ... }`，
`pair()` 会自动产出 en + zh 两条并挂 hreflang —— 不需要新建 sitemap 文件。

## 本地预览

```powershell
cd E:\AgentsWs\dsh-so-projects\dsh-so-rd\dsh.so
pnpm dev   # http://localhost:4321/market/plugin/
```

或者直接打开 `dist-landing/market/plugin/index.html`（`file://` 下语言按钮是原地切换，方便看稿）。

## 与主站其它入口的关系

- `www.dsh.so/market/` 那页是**索引格式说明**，定位不变；只加一行指向 `/market/plugin/` 的入口（未做）。
- 首页推送模块（未做，在 `dsh-so-rd/dsh.so` 里）。
- 主站 `vercel.json` 的 CSP 已能容纳本页：`script-src`/`style-src` 都含 `'unsafe-inline'`；
  页面没有任何外链字体/脚本/图片，只有三个外链 `<a>`（canonical、hreflang、Gitee 仓库）。

## 验收（上线后）

```powershell
curl.exe -sI https://www.dsh.so/market/plugin/
curl.exe -sI https://www.dsh.so/zh/market/plugin/
curl.exe -s https://www.dsh.so/zh/market/plugin/ | Select-String '3 万多个插件'   # 首字节就要有中文
curl.exe -s https://www.dsh.so/market/plugin/ | Select-String '<html lang="en"'
```

再人工确认：两页互相 `hreflang`、语言按钮跳到对方真实 URL、
[Rich Results Test](https://search.google.com/test/rich-results) 对两页无错（SoftwareApplication + FAQPage）。

## 没做的

- [ ] 把两份静态页提交进 `dsh-so-rd/dsh.so`（文件已拷好、sitemap 条目已加，**未 commit**）；
- [ ] `/market/` 页加一行入口；
- [ ] 首页推送模块；
- [ ] push main + 生产部署。

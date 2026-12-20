# 落地页怎么发布（dsh-market-next.dsh.so）

> 决策（2026-12-19，最终，覆盖 2026-11-29 的「不做子域」）：
> 落地页独立部署到子域：`https://dsh-market-next.dsh.so/`（英文，canonical 自身）
> 与 `https://dsh-market-next.dsh.so/zh/`（中文，canonical 自身）。
> `hreflang` en / zh-CN / x-default（指英文）。

## 分工

| 部件 | 负责 |
| --- | --- |
| `dsh-market`（本仓库） | 文案与设计：`landing/index.html` 是唯一文案来源；`scripts/build-landing.mjs` 把原型预渲染成 `dist-landing/` 整个静态站 |
| Vercel 项目 `dsh-market-next-landing` | 静态托管 `dist-landing/`；生产别名 `https://dsh-market-next-landing.vercel.app` |
| Cloudflare DNS（`dsh.so`） | 给子域加一条 CNAME，指向 Vercel 目标 |

主站仓库 `dsh-so-rd/dsh.so` **不再承载**这页：`www.dsh.so/market/plugin/` 仍留着旧版，
后续应在主站做 301 到 `https://dsh-market-next.dsh.so/`（并清掉主站 sitemap 里的 `/market/plugin/`），见文末待办。

## 构建（在 dsh-market 仓库）

```powershell
cd E:\AgentsWs\dsh-so-projects\dsh-market
node scripts/build-landing.mjs
```

产物（每次构建先清空 `dist-landing/`）：

```
dist-landing/index.html         英文，部署在 /
dist-landing/zh/index.html      中文，部署在 /zh/
dist-landing/vercel.json        静态托管配置（源自 landing/vercel.json）
```

脚本用 CDP 驱动本机 Chrome/Edge 跑完页面 JS，再取 `document.documentElement.outerHTML`
（不用 `--dump-dom`：Windows 上 DOM 一大就被管道截断）。落盘前做两轮体检：

1. **快照**：首字节里有该语言正文、01–09 章节、FAQ、市场卡片、canonical 精确等于目标 URL、两段 JSON-LD，且不残留旧路径 `/market/plugin/`；
2. **运行时**：把产物再加载一次，确认脚本二次执行后语言不会被翻回去（`data-locale` 失效时中文页会变英文）。

任一项不过就退出码 1，不写半成品。

## 发布（Vercel CLI）

```powershell
cd E:\AgentsWs\dsh-so-projects\dsh-market
node scripts/build-landing.mjs
vercel deploy dist-landing --prod --yes --project dsh-market-next-landing
```

（也可直接跑 `npm run deploy:landing`，见 `package.json`。）
Vercel CLI 当前登录账号 `ihuajiu`（scope `ihuajius-projects`）；项目 `dsh-market-next-landing` 已创建并完成过生产部署。
每次发布先重新构建，再部署整个 `dist-landing/` 目录（静态文件，无构建步骤）。

## 首次配置（已完成的部分 + DNS）

1. 创建项目：`vercel project add dsh-market-next-landing` — 已完成；
2. 绑定子域：`vercel domains add dsh-market-next.dsh.so dsh-market-next-landing` — 已完成，Vercel 侧显示域名已挂到项目；
3. **Cloudflare DNS（待完成，用户手动或用有权限的 Cloudflare 账号）**：

   | Type | Name | Target | Proxy |
   | --- | --- | --- | --- |
   | CNAME | `dsh-market-next` | `0d47c222e70fdce5.vercel-dns-016.com` | DNS only（灰云） |

   `dsh.so` 的权威 NS 是 Cloudflare：`dean.ns.cloudflare.com` / `paityn.ns.cloudflare.com`。
   加完可用 `vercel domains verify dsh-market-next.dsh.so` 检查；
   或在 Vercel 域名页用 **Domain Connect** 一键写入（需在浏览器登录有 DNS 权限的 Cloudflare 账号）。

   本机 `wrangler` 登录态已过期且 scope 不含 `zone:edit`，所以此步无法脚本代劳。

## 本地预览

```powershell
cd E:\AgentsWs\dsh-so-projects\dsh-market\dist-landing
python -m http.server 4173   # http://127.0.0.1:4173/ 与 /zh/
```

或者直接打开 `dist-landing/index.html`（`file://` 下语言按钮是原地切换，方便看稿）。

## 验收（上线后）

```powershell
curl.exe -sI https://dsh-market-next.dsh.so/
curl.exe -sI https://dsh-market-next.dsh.so/zh/
curl.exe -s https://dsh-market-next.dsh.so/zh/ | Select-String '3 万多个插件'   # 首字节就要有中文
curl.exe -s https://dsh-market-next.dsh.so/ | Select-String '<html lang="en"'
```

再人工确认：两页互相 `hreflang`、语言按钮跳到对方真实 URL（`/` ↔ `/zh/`）、
[Rich Results Test](https://search.google.com/test/rich-results) 对两页无错（SoftwareApplication + FAQPage）。

## 与主站其它入口的关系

- `www.dsh.so/market/` 那页是**索引格式说明**，定位不变；入口链接应改成指向 `https://dsh-market-next.dsh.so/`（待主站侧更新）。
- 主站首页推送模块（未做，在 `dsh-so-rd/dsh.so` 里）。
- `dist-landing/vercel.json` 只设了 `trailingSlash` 与两个基础安全响应头；页面没有任何外链字体/脚本/图片，只有外链 `<a>`（Gitee 仓库、主页等）。

## 待办

- [ ] **Cloudflare 添加 CNAME**：`dsh-market-next` → `0d47c222e70fdce5.vercel-dns-016.com`（DNS only），然后 `vercel domains verify dsh-market-next.dsh.so`；
- [ ] 主站 `www.dsh.so/market/plugin/` 与 `/zh/market/plugin/` 做 301 → 新子域对应页，并从主站 sitemap 移除；
- [ ] 主站 `/market/` 入口与首页推送链接改到新子域；
- [ ] 上线后用上面「验收」命令与浏览器实测一遍。

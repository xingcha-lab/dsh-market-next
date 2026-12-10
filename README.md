<p align="center">
  <img src="icon.svg" alt="DSH.SO 插件市场" width="96">
</p>

<h1 align="center">DSH.SO 插件市场</h1>

<p align="center">
  <a href="https://github.com/xingcha-lab/dsh-market-next"><img alt="DSH" src="https://img.shields.io/badge/DSH-web%20UI-4d6bfe"></a>
  <a href="package.json"><img alt="version" src="https://img.shields.io/badge/version-0.2.1-11151c"></a>
  <a href="https://www.dsh.so"><img alt="catalogue" src="https://img.shields.io/badge/catalogue-37k%20plugins-0f6b4f"></a>
  <a href="https://www.dsh.so/data/"><img alt="data licence" src="https://img.shields.io/badge/data-CC--BY--NC--4.0-a9791a"></a>
  <a href="TESTING.md"><img alt="tests" src="https://img.shields.io/badge/tests-428%20passed-2a46c4"></a>
</p>

> 给 **DeepSeek Harness 加一个不用猜的插件市场**：从三万多个插件里，只把真的跑通过、并且把风险标清楚的那些推给你。装之前先验一遍兼容性，装坏了也不动你的 DSH。

<p align="center">
  ⭐ 顺手留颗 Star，作者能高兴一整天 · <a href="https://github.com/xingcha-lab/dsh-market-next">行，给你一颗 Star</a>
</p>

## 这是什么

**dsh.so 上的插件太多，能装的不多。**

- 想给 DSH 加个能力，搜出来一堆同名插件，不知道哪个真的能跑
- 装完 `dsh web` 起不来，或者侧栏没出现入口，只能手动回滚 `package.json` 和 lockfile
- 仓库半年前就删了、扫描报告里有 critical，装之前完全看不到
- 装完不知道有没有生效：是当场就活了，还是得重启、或者被更高优先级的层盖住了

DSH.SO 插件市场就是想接着做这件事：**左侧栏多一个入口，把三万多条索引收成一份「真的有人跑通过才推荐」的清单**。每个条目都带安全审计、风险等级和逐 DSH 版本的验证记录；装之前做兼容性预检，装完再确认一次它到底生效没有，失败由官方管理器自动回滚。

<p align="center">
  <img src="docs/panel.png" alt="插件市场面板" width="100%">
</p>

面板就两栏：左边那列选去哪儿，右边是搜索框、编辑精选和插件卡片。左边那列的右上角能收成一条 68px 宽的图标条；窗口窄于 1080px 时，它会变成顶部的一排标签，不挡内容。

## ✨ 特性

| 特性 | 说明 |
| --- | --- |
| 🧪 只推荐跑通过的 | 默认只请求 `L5 运行实测 + 插件`：32,347 条在首屏收成 20,847 条，再叠加低风险是 20,075 条（2026-12-02 实测，`node docs/verify-numbers.mjs` 可复现）。L4、L1–L3 和生态条目要主动在漏斗或 URL 里打开 |
| 🗞️ 编辑精选跟着 dsh.so | 首屏那条不是随机洗牌：宿主直接读 dsh.so 发布的[编辑精选数据](https://cdn.dsh.so/data/editor-picks.json)，只留可安装的插件、L5 运行通过、低风险三条同时成立的条目（数据本身不带等级与风险，三道门一律对索引核），推荐理由用编辑原话；这张清单在宿主启动时就预热，过期也先给上次那份、后台再刷新，面板不等网络；「换一换」只在这份清单里换顺序 |
| 🛡️ 每条都有安全审计 | `low / medium / high / critical / unknown` 与验证等级**同时显示**，仓库已删也单独标，互不顶掉 |
| 🔍 装前兼容性预检 | 读候选包的 `package.json`，按 `engines-first / peer-only` 的规则和你当前的 DSH 版本比一遍；同时告诉你它是 bundle 还是普通依赖、装没装过、带不带安装脚本 |
| ⛔ 没有 `dsh.bundle` 直接拦 | 当前 DSH ≥ `0.2.0-rc.2` 且候选包没声明 bundle 时，预检直接判为不可安装、确认按钮置灰——官方管理器本来也会以 `not-bundle` 拒绝并回滚 |
| ↩️ 装失败不留痕 | 安装交给官方管理器，失败自动回滚本次 profile 变更；面板只把四种结果原样告诉你——已生效 / 需重启 / 被覆盖 / 失败，绝不折叠成一句「完成」 |
| 🩺 装后探针 | 先看文件在不在、manifest 解析得到吗、bundle 入口写对了吗，再对照 `listBundles()` 确认它真的列出来、真的启用了 |
| 🏷️ 等级按你这一版算 | 拿运行版本比对逐版本记录：本版通过 / 历史通过 / 本版未通过 / 无通过记录 / 未知，只有「本版通过」才算「可放心安装」 |
| 🔤 AI 中文摘要 + 作者原文 | 按面板语言取 dsh.so 的独立 feed，摘要带 `AI` 标，详情页保留作者原文；语言 feed 缺失时自动回退并如实标记 |
| ⚡ 增量刷新 | 只拉变化的那一段，缓存已经最新时服务器直接回 304，实测 **61.8 秒 → 4.8 秒** |
| 🧭 六个目的地 | 发现 / 工作台 / 榜单 / 已安装 / 更新 / 收藏；收藏、更新检查、深链接都在面板内完成 |
| 🧩 不接管官方 | 只**补缺**地给官方「插件 → 发现 → 自定义插件索引」加两个 dsh.so 源，绝不删你已经配置的源，顺序也不动 |
| 🔌 缓存留在本机 | 索引与详情缓存在 `$DSH_HOME/dsh-market-next/`，浏览器只读 Host 端点；每次安装的成败都往 dsh.so 投一条结果，可关 |

### 和官方 Discover 的分工

面板不替换官方 Discover，也不自己写 profile：**装前多做一步判断，装后多给一次确认**。

| 阶段 | 官方 Discover | 本插件 |
| --- | --- | --- |
| 装前 | 列表 + 安装 | 兼容性预检、缺 bundle 直接拦、风险二次确认 |
| 装中 | 交给管理器 | 一样交给官方管理器，不另起一套安装器 |
| 装后 | 不解释结果 | 装后探针、四种结论、更新与启停闭环 |

## 🚀 怎么用

**入口在哪**：装好后左侧栏底部（设置 / 用户名上方）出现 **「插件市场」**；折叠成图标栏时只显示图标。它不占用顶部的 panel 列表，和内置 Plugins / Discover 并存。

**装完要不要重启**：不用，除非管理器说需要。DSH ≥ 0.2.3 的 profile 默认带热重载（`dsh-hmr`），从应用内「插件 → 添加插件」或本面板的安装按钮装进来，返回 `applied` 就是**当场生效**；只有返回 `restart-required` 时才需要重启，原因会一并给出（`no-hmr` / `package-moved` / `host-module` / `unmanaged-plugin` / `module-comparison`）。Web 界面那一半最坏也只是刷新一次页面（F5），不是重启进程。终端里 `dsh plugin add` 是另一个进程直接改 profile 文件，跑着的宿主不一定看得见——那条路仍然建议重启。

**前提**：电脑上已装好 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)。如果终端提示 `dsh: command not found`，先安装：

```sh
npm install -g @deepseek-ai/dsh     # 全局安装；验证：dsh --version
# 不想全局装？每次命令前加 npx：npx @deepseek-ai/dsh <命令>
```

```sh
# 1. 装插件
dsh plugin --profile web add dsh-market-next

# 2. 启动 dsh web（已经在跑：装完直接刷新页面即可，见上一段）
npx @deepseek-ai/dsh web
```

**桌面版或自定义 profile**：上面的命令默认写 `web`。桌面客户端有自己的 profile，`dsh plugin --profile web add …` 会装进 `profiles/web`，**不会出现在桌面版里**——这种情况请在应用内「插件 → 添加插件」安装；profile 不叫 `web` 的话，把命令里的 `web` 换成宿主实际用的那个。

### 第一次打开

第一次打开时，宿主会先抓一遍全量索引（约 21.8 MB，CDN 压缩后实际传输约 6.5 MB），存进 `$DSH_HOME/dsh-market-next/`；之后只拉增量，缓存超过 12 小时才重新校验。如果是从旧的 `$DSH_HOME/dsh-so-market/` 升级上来的，首次加载会直接把旧目录改名迁过来，不用重新下载。

面板默认中文，宿主明确报告英文时才切英文，其它语言一律落在中文，不会给你半截英文的界面。各语言的索引是单独的文件（约 27.7 MB，比主索引多出来的就是 AI 摘要），切语言只是换读哪一份，两份不会混进同一个缓存。

### 六个目的地

| 目的地 | 干什么 |
| --- | --- |
| 发现 | 默认只看 L5；搜索、按能力分类、排序、更细的筛选都在这里 |
| 工作台 | 只留下客户端类插件（`?domain=client`），地址可以直接分享，打开就是同一个视图 |
| 榜单 | Star 总榜 / 周榜、npm 总榜 / 周榜、新上架、活跃，共六个 |
| 已安装 | 列出 `listBundles()` 里的全部条目，普通依赖单独归一组，可以启用 / 停用 / 卸载 |
| 更新 | 只查从 npm 装的包有没有新版本，确认后交给官方管理器升级 |
| 收藏 | 存在浏览器本地，索引刷新或项目改名都不会丢 |

### 装一个插件会发生什么

1. **详情**：按需拉 dsh.so 的单插件 JSON（24 小时缓存；过期先给你看旧副本，刷新在后台跑）
2. **预检**：宿主读候选包的 manifest，和你的 DSH 版本、bundle 状态对一遍，把结论摆在确认弹窗里
3. **确认**：高风险要勾一下「我了解风险」；被判定不能装的包，按钮直接置灰，没有绕过的入口
4. **安装**：交给官方管理器；带构建脚本时先弹框列出脚本名，勾选后才带着 `approvedBuilds` 重试
5. **探针**：检查目录、manifest、bundle patch，并对照 `listBundles()` 确认它真的生效
6. **上报**：成功和失败都往 dsh.so 投一条结果（失败带截短并脱敏的错误原因，不带版本）；网络不通就先存在本地、之后重试，安装本身不受影响

### 更新与卸载

- **更新**：只对从 npm 安装（`update: "registry"`）的包查新版本，结果写成「当前版本 → 新版本」，确认后才执行；Git 安装的包没有版本列表，不在自动检查范围，页面会直接说明，不会让你以为「没有更新」。
- **卸载**：`link:` 本地开发包要强确认，并写明它指向的本地路径；卸载或停用**本插件自己**会被拦截，引导去「设置 → 插件」，避免入口消失后找不回来。

## 🔍 验证等级怎么读

dsh.so 的 L5 是按 DSH 版本一次一次测出来的，所以面板不把等级字面当成「你这一版能跑」，而是拿宿主报上来的**运行版本**去比对逐版本记录：

| 状态 | 判定 | 显示 |
| --- | --- | --- |
| 本版通过 | 运行版本有通过记录 | 绿色等级徽标，悬停写明 dsh 版本 |
| 历史通过 | 有通过记录，但不是运行版本 | 保留等级徽标，另加中性「本版未测」小标 |
| 本版未通过 | 运行版本的记录未通过 | 保留等级徽标，另加红色「本版未通过」 |
| 无通过记录 | 有记录，但没有一次通过 | 保留等级徽标，另加红色「无通过记录」 |
| 未知 | 拿不到逐版本记录 | 只显示原等级，悬停注明「未标注适用于哪个 dsh 版本」 |

同一发行线算同一版本：`0.2.2-rc.5` 和 `0.2.2` 只差后缀，按本版通过处理，悬停写明实测的是哪个构建。`未知` 不等于「未测」——没记录时面板不补任何版本结论，既不升级也不降级。

详情页把安全等级、安装级别、安装状态、Star、作者放在同一行，安装结论由**安全等级 + 实际证据 + 本机 dsh 版本**一起决定：

<p align="center">
  <img src="docs/detail.png" alt="插件详情" width="72%">
</p>

## ⚠️ 安全（必读）

这些不是装饰，是防止误报和误操作的硬约束：

1. **不谎报生效**。需要重启就写 `restart-required` 并说明原因；被更高优先级的层盖住就写 `overridden`；失败就写 `failed`，带上错误码和诊断。四种结果都不会被折叠成一句「完成」。
2. **构建脚本不自动批准**。`pendingBuilds` 非空时先弹框列出脚本名，用户勾选后才重试。脚本在**当前 profile** 执行，不是隔离的预安装环境。
3. **没有 `dsh.bundle` 的包不会被安装**。dsh.so 从 2026-11-20 起在 L3 就拦截这类包；官方管理器（DSH ≥ `0.2.0-rc.2`）也会以 `not-bundle` 拒绝并回滚。市场在预检确认无 bundle 时直接禁用安装按钮。
4. **高风险必须二次确认**。`high` / `critical` 风险或仓库已删除的条目，安装前必须勾选「我了解风险」。
5. **卸载 `link:` 包要强确认**，并写明它指向的本地路径——这会改动开发目录的 profile 依赖。
6. **不能自毁**。卸载或停用本插件会被拦截，引导到「设置 → 插件」，避免入口消失后无法找回。
7. **不把远端文本当指令**。描述只当纯文本渲染，不解析 HTML / Markdown；外链一律 `noopener noreferrer`。
8. **不动别人的地址栏**。只管理 `#dsh-market-next` 这一段，离开面板就清理干净。
9. **安装上报可关**。成功和**失败**的安装都会上报——失败只带截短并脱敏的错误原因、不带版本，`file:` / `link:` 等本机安装不上报；`DSH_MARKET_SUBMIT_URL` 设成 `off` 之类即可完全关闭。
10. **收录不等于背书**。L5 和安全等级只代表「跑通过 + 扫描结论」，不是人工逐行审计；插件始终是第三方代码，装之前仍要自己判断来源。

## 🩹 常见问题（别踩的坑）

| 现象 | 原因与解决 |
| --- | --- |
| 侧栏看不到「插件市场」 | 先刷新页面（F5）；还在就确认装进的是 `web` profile（`dsh plugin --profile web add …`，桌面版要在应用内装）；终端装法要重启 `dsh web` 让宿主读 profile；结果是 `restart-required` 时按它给的 `restartReason` 处理 |
| 第一次打开很慢 / 一片空白 | 宿主正在下载全量索引（约 21.8 MB）。打开 `/dsh-market-next/api/status` 能看到缓存状态和是否正在下载；之后就只拉增量 |
| 安装按钮是灰的 | 预检直接拦下了：候选包没声明 `dsh.bundle`，当前 DSH 会以 `not-bundle` 拒绝并回滚。如果项目自己提供了别的安装方式，按它的说明来 |
| 装完 `dsh web` 起不来 | DSH 的启动是全有全无，一个插件加载失败整个进程就停。先在终端执行 `dsh plugin --profile web remove dsh-market-next`，再移除最近装的那个包，回到能启动的状态再逐个排查 |
| 装完界面没变化 | 结果是 `applied` 就刷新一次页面（新面板随 Web 入口热加载，最坏情况 F5）；`restart-required` 才重启 `dsh web`，不是每个插件都要重启；`overridden` 表示被更高优先级的层覆盖，去「设置 → 插件」看层级 |
| 弹窗让我勾构建脚本 | `pendingBuilds`：带原生依赖的包（node-pty / koffi 等）会被 pnpm 先忽略构建脚本；勾选后重试，脚本在当前 profile 执行 |
| 高风险包为什么还能装 | 风险是警告不是阻断：`high` / `critical` / 仓库删除要勾「我了解风险」；只有缺 `dsh.bundle` 是硬阻断 |
| 更新页说没有新版本 | 只查 `update: "registry"` 的包；Git 安装没有版本列表，不在自动检查范围内 |
| 摘要是 AI 写的吗 | 是。dsh.so 用 AI 生成一句话摘要，面板给它 `AI` 标；详情页保留作者原文，判断以原文和仓库为准 |
| 中文摘要没出来 | 语言 feed 取不到时回退主索引，`/api/status` 的 `language.fallback` 为 `true`；下次刷新或下次打开面板会自动重试 |
| 卸载本插件没反应 | 有意拦截：先引导去「设置 → 插件」，避免入口消失后找不回来 |
| 卸载后官方 Discover 里还有 dsh.so 索引 | 有意为之：那两个源写的是**你的**索引列表，不是本插件的数据，卸载不删 |
| 收藏丢了 | 收藏在浏览器 `localStorage`（键 `dsh-market-next:favorites:v1`），换浏览器或清站点数据会丢；索引刷新不会丢 |
| 头像显示成色块 | 索引没有 icon 字段，头像从 GitHub owner 推导；没有 owner 或加载失败就回退首字母色块 |

## 🗂 数据从哪来

面板上的每个数字、徽标和文案，都能沿这条链追到上游：dsh.so 的 feed → Host 抓取与缓存 → 浏览器渲染；安装结果再回流给 dsh.so。

<p align="center">
  <img src="docs/data-source-map.png" alt="插件市场的数据来源" width="100%">
</p>

- **上游**：`cdn.dsh.so` 的索引、delta、榜单与单插件详情；候选包的 manifest 来自 npm registry / jsDelivr / GitHub。浏览器不直连 CDN。
- **宿主那一半**：抓取、校验、按语言选索引、谈增量、整体替换缓存；对外提供检索、详情、预检、探针、刷新和上报的接口。
- **本机事实**：运行中的 DSH 版本、`listBundles()`、profile 的直接依赖、安装副本的 `package.json`——这些只从本机读，不凭远端猜。
- **编辑精选**：首屏的推荐位跟随 dsh.so 发布的 [编辑精选数据](https://cdn.dsh.so/data/editor-picks.json)（CC BY-NC 4.0，与 dsh.so 首页那条精选 rail 同一份人工清单，不是按指标排序；schema 见 [editor-picks.schema.json](https://cdn.dsh.so/data/editor-picks.schema.json)）。一份 JSON 同时供中英两语：每条带 `reason.zh` / `reason.en`，宿主按面板语言取那句原话。数据是**策展**不是**验证**——它同时列生态应用，也不带验证等级与风险字段，所以**可安装的插件 + L5 运行已验证 + 低风险**这三道门一律对索引核（生态应用、L3/L4 与高风险条目由索引侧剔除）；卡片上的推荐理由用编辑写的那句原话，不是 AI 摘要。「换一换」只在编辑清单内部换顺序，不会退回整个目录随机抽。过期也先给上次那份、后台再刷新；只有首次运行就抓不到时才退到内置快照，首屏不会变空。

### 缓存与合规

- 页脚固定署名 `dsh.so — DSH Plugin Registry` 与索引的 `generatedAt`；缓存超过 24 小时未更新会标「可能已过期」。
- 所有指向 dsh.so 的站外链接统一追加 `utm_source=xingcha-lab@dsh-market-next`；数据端点不加，以免改变缓存键。
- 缓存只留在本地个人 profile，**不对外提供索引端点**（CC BY-NC 4.0 的非商业再分发条款）。
- 不预抓全部详情：只拉当前打开的那一条，24 小时 TTL，最多 500 条。

## 🗂 架构

| 位置 | 说明 |
| --- | --- |
| `constants.js` | 两边共用的标识和上限：面板 id、API 前缀、缓存目录、各语言索引的地址 |
| `index.js` | Host 入口：装配服务、挂路由、启动预热 |
| `host/feed.js` | 抓取、校验、按语言选索引、增量协商、整体替换缓存 |
| `host/query.js` | 清洗、建索引、筛选、排序（三万多条约 8 毫秒） |
| `host/detail.js` | 详情代理与缓存（24 小时过期、最多 500 条、同一请求会合并） |
| `host/report.js` | 安装上报：按约定构造请求、失败落盘、可以安全重试 |
| `host/api.js` | HTTP 端点 |
| `src/api/` | 客户端：请求封装、类型、查询状态、安装状态整理 |
| `src/plugin/` | 面板本身：导航、编辑精选、卡片、收藏、更新检查、详情、已安装、对话框、地址同步 |
| `src/styles/` | 面板配色（`--dshm-*`，明暗两套）和两栏外壳的样式 |
| `scripts/` | 构建与校验 |

## 🛠 开发

```sh
npm install            # 仅构建期依赖（esbuild / typescript / react 类型）
npm run build          # 生成 client.js
npm run check          # 只校验能否构建
npm test               # 236 项 client + 178 项 host
npm run validate       # 静态契约校验（--live 连真实端点）
npx tsc --noEmit       # 类型检查
```

还有三个值得单独跑的脚本：

```sh
node scripts/test-cordis.mjs   # 在真实 Cordis 运行时里激活插件（最关键）
node scripts/smoke-client.mjs  # 加载真实 bundle，按真实服务契约跑 apply
node scripts/check-css.mjs     # 每个选择器都必须落在面板作用域内
```

为什么要用真实的 Cordis：随手写的替身（stub）什么都会接受，会漏掉「读了 `inject` 里没声明的服务」这类错误——而那种错误会让插件**整个启动失败**，宿主只给你一行 `1 entry did not activate`，很难查。

本地联调（worktree 直接挂载，改完重载生效）：

```sh
dsh plugin --profile web add link:<本仓库的绝对路径>
```

`client.js` 是**构建产物但也是提交物**：profile 以 `link:` 挂载本目录，宿主直接读它。包图标 `icon.svg` 与面板品牌标是同一个 LOGO，换图标只改这一个文件。

更细的测试计划见 [TESTING.md](TESTING.md)、[TESTING-RUN.md](TESTING-RUN.md)，需求与端点契约见 [REQUIREMENTS.md](REQUIREMENTS.md)，视觉规范见 [design.md](design.md)。

## 📄 许可与数据

- **代码**：MIT，见 [LICENSE](LICENSE)。
- **数据**：来自 dsh.so，自 2026-12-06 起按 **CC BY-NC 4.0** 授权，署名 `dsh.so — DSH Plugin Registry (https://www.dsh.so)`，保留新鲜度标记（generatedAt / asOf / checkedAt）。商业用途需事先书面许可（hello@dsh.so），组织内部评估免费；2026-12-06 之前发布的快照仍为 CC BY 4.0。面板显示的是 feed 自报的那个 id，所以旧快照仍显示旧许可。
- **站点限定**：安全扫描与动态审计都是自动化的，不是人工审计；dsh.so 是独立社区注册表，与 DeepSeek AI 无关联、未获其背书。

**有问题？欢迎反馈**：遇到 Bug、有想法、想提需求，可以发邮件到 [hello@dsh.so](mailto:hello@dsh.so)，或到 [GitHub Issues](https://github.com/xingcha-lab/dsh-market-next/issues) 提交 Issue 🙏

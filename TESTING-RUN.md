# DSH.SO 插件市场 · 测试执行记录

执行日期：2026-11-20  
执行环境：Windows 11 / DSH 0.2.2-rc.5 / web profile / Chrome headless + preview fixture  
代码版本：0439022 之后的当前工作树

## 1. 自动化结果

    node scripts/validate.mjs --live --skip-build
    Validation PASSED — 15/15 stages

| 层级 | 结果 |
| --- | --- |
| TypeScript | 通过 |
| Build | 通过（前一次完整 validate 已执行） |
| Client checks | 195 passed |
| Host checks | 123 passed |
| CSS / 设计 / bundle / source 检查 | 全部通过 |
| Live API contract | 7/7 通过 |

Live 覆盖：status、search（L5+plugin）、featured、rank、dependencies、preflight、probe-install。

说明：首次 live 执行时 rank 断言失败，原因是验证脚本错误地要求 Host 返回客户端展示顺序；已改为检查六个榜单齐全，产品代码无需修改。

## 2. 已执行的 UI 用例

证据都在 .scratch/preview/（本地设计夹具，不随包发布）。

| 用例 | 结果 | 证据 |
| --- | --- | --- |
| 1432 三列与精选布局 | 通过 | shot-board-order.png / shot-favorites-heart.png |
| 1024 布局 | 通过；侧栏收起为顶部导航，网格变窄 | shot-manual-1024.png |
| 720 布局 | 通过；移动导航、单列卡片 | shot-manual-720.png |
| 深色 LOGO | 通过；浅底深字 | shot-logo-dark.png |
| 浅色 LOGO | 通过；深底浅字 | 既有 1432 截图 |
| 收藏红心 | 通过；红色实心 | shot-favorites-heart.png |
| 已安装/已停用标签 | 通过；两个标签、计数、空状态 | shot-installed-enabled.png / shot-installed-disabled.png |
| 官方/社区分组 | 通过；社区在前，官方在后，普通依赖单独组 | shot-installed-enabled.png |
| 榜单顺序 | 通过；Star 总榜→Star 周榜→Npm 总榜→Npm 周榜→新上架→活跃 | shot-board-order.png |
| 榜单头像 | 通过；GitHub owner 头像，失败回退 | shot-rank-avatars.png |
| 编辑精选换一换 | 通过；按钮存在，点击触发新 seed | 代码 + 手工检查 |
| 设置三标签 | 通过；网络/语言/关于 | shot-settings-language.png / shot-settings-about.png |
| 语言切换 | 通过；面板即时切 English | shot-settings-language.png |
| 关于页 | 通过；版本、包名、官网、仓库、数据来源 | shot-settings-about.png |
| 安装队列关闭后保留 | 通过；顶部保留「安装中 1」 | shot-queue.png |
| no-bundle 预检警告 | 通过；警告可见，确认按钮可点击 | shot-auto-accel.png / shot-preflight.png |
| 详情页安装确认层级 | 通过；确认弹窗在详情之上 | shot-detail-confirm.png |
| 安装验证历史展开/点外部关闭 | 通过 | shot-version-closed.png |

## 3. 包级 smoke（临时 profile）

为了不碰个人 profile，新建并只使用：

    $DSH_HOME\profiles\market-validation

执行：

    dsh plugin --profile market-validation add link:<repo>
    dsh plugin --profile market-validation add @liustack/modlens
    dsh plugin --profile market-validation remove @liustack/modlens

结果：

- 新包名 dsh-market-next 安装成功；
- link 指向本仓库；
- @liustack/modlens 安装为 3.27.5，bundle=true；
- remove 后 node_modules 条目消失；
- 个人 web profile 未修改。

## 4. 真实 GUI 隔离验证

为避免碰个人 profile，使用独立 profile：

    $DSH_HOME\profiles\market-validation

给该 profile 增加基础 bundle：

    @deepseek-ai/dsh-base
    @deepseek-ai/dsh-web-app
    dsh-market-next

然后启动独立 GUI：

    dsh --profile market-validation --port 3090 --no-open

通过 Chrome DevTools Protocol 驱动真实浏览器（不是 preview fixture）。

### 通过

| 用例 | 结果 | 证据 |
| --- | --- | --- |
| 侧栏底部入口 | 通过；设置/账号上方显示「插件市场」 | shot-real-after.png |
| 打开市场 | 通过；真实索引 35,820 条 | shot-real-market.png |
| 搜索 modlens | 通过；结果与默认 L5/plugin 筛选正确 | DOM |
| 安装确认 | 通过；预检显示 bundle、兼容、无约束 | shot-real-install-dialog.png |
| 真实 npm 安装 | 通过；@liustack/modlens 3.27.5 写入测试 profile | profile package.json |
| 装后探针 | 通过；安装进度 DOM 出现「安装后检查通过」 | 安装完成 DOM |
| no-bundle 检测 | 通过；提示官方会 not-bundle 拒绝并回滚 | shot-real-nobundle.png |
| no-bundle 按钮 | 通过；警告存在但仍可点击 | DOM disabled=false |
| no-bundle 回滚 | 通过；PicGo 未留在 package.json / node_modules | 测试 profile |
| 设置三标签 | 通过；下载与网络 / 语言 / 关于 | shot-real-settings.png |
| 语言即时切换 | 通过；English 后整个市场英文 | DOM |
| 语言持久化 | 通过；reload 后 localStorage=en，市场仍英文 | DOM |
| 关于页 | 通过；版本、包名、官网、仓库、数据来源 | shot-real-settings.png |
| 安装队列 | 通过；安装中顶部出现「安装中 1」 | 安装中 DOM |

### 仍未执行

1. **构建脚本审批**：尚未在测试 profile 安装 dsh-browser 这类带原生依赖的包，pendingBuilds 弹窗和批准重试未真实验证。
2. **市场内更新/卸载**：尚未通过真实 UI 对已安装插件执行 update/remove。
3. **浅色主题全页**：真实 GUI 只查看了默认主题，未切换到明确的浅色全页检查。
4. **队列关闭/重开**：真实 GUI 只看到「安装中 1」，未在真实安装中关闭再打开进度。

## 5. 结论（2026-11-20）

- 自动化、静态契约、Live API：**通过**。
- 真实 GUI 安装、装后探针、no-bundle 回滚、设置/语言/关于：**通过**。
- 剩余风险集中在构建脚本审批、更新/卸载、浅色全页和队列重开。

当前状态：**主要发布路径已验证，但还不能宣称所有手工回归完成**。

## 6. 双语摘要与按语言取数（2026-11-25）

执行环境：Windows 11 / 当前工作树 / preview fixture（真实面板组件 + fixture API）+ CDN 实测。

### 自动化

    node scripts/validate.mjs
    Validation PASSED — 15/15 stages

| 层级 | 结果 |
| --- | --- |
| typecheck / build | 通过 |
| Client checks | 208 passed（新增 summary copy 4 条） |
| Host checks | 166 passed（新增语言 feed / 回退 / API 路由 9 条） |
| CSS / 设计 / bundle / source | 全部通过 |
| Cordis 激活（`test-cordis.mjs`） | 通过（顺带修正脚本里过时的 `sidebar.panellist` 断言） |

### CDN 实测

14:1x 时：

- `plugins-index.zh.json` / `plugins-index.en.json`：**HTTP 404**——官方文档已在 2026-11-24 发布说明，但文件尚未上线。
- `plugins-index.json`：200，21,791,888 B，`generatedAt = 2026-11-24T09:28:19Z`，条目里没有 `summary`。

17:5x 时（同一天稍后）：

| URL | 结果 |
| --- | --- |
| `plugins-index.zh.json` | 200，27,726,389 B，37,068 条，35,401 条带 `summary`，`generatedAt 2026-11-25T01:18:57Z` |
| `plugins-index.en.json` | 200，27,833,714 B，37,068 条，35,795 条带 `summary`，同一 `generatedAt` |

### 真实 CDN 端到端（FeedStore + 临时缓存目录）

```
zh 首次拉取     200  37,068 条  27,726,389 B  4.4 s  35,401 条摘要  served=zh  fallback=false
条件重验         304  0 B  195 ms
切到 en          200  37,068 条  27,833,714 B  英文摘要
切回 zh          0 请求（直接读盘缓存）
摘要检索         q=数字生命 命中 4 条（摘要文本参与检索）
主索引缓存清理   提升为语言 feed 后 canonical 的 index/identity 文件被删除（Host 单测断言）
```

运行中的 Host 也已经是新代码：`$DSH_HOME/dsh-market-next/de5831c96e9b8ada.identity.json` 记录
`"language":"zh","fallback":true`、`savedAt 2026-11-25T07:49:50Z`（15:49 +08:00），即当时语言 feed 还是 404，Host 按设计回退并如实落盘。

### 预览夹具（真实面板组件）

| 用例 | 结果 | 证据 |
| --- | --- | --- |
| 卡片 / 主推 / 副推显示摘要 + `AI` 标 | 通过 | `.scratch/preview/shot-ai-summary.png` |
| 无摘要条目回退作者原文、无 `AI` 标 | 通过 | 同图 `dsh-market` 卡 |
| 详情：摘要 + 「作者原文」两段并存 | 通过 | `.scratch/preview/shot-ai-detail.png` |
| 设置 → 语言：AI 说明 + 回退说明 | 通过 | `.scratch/preview/shot-ai-language-settings.png` |

### 剩下的一步

- 15:49 落盘的回退缓存还指向主索引，需要一次刷新才会换成语言 feed。为此客户端补了一条：面板打开时若 `status.language.fallback === true`，静默补一次 `/refresh`（每个面板生命周期一次）。客户端是热加载的，**刷新页面后打开插件市场**即可看到摘要与 `AI` 标。
- Live 契约（含 LIV-08：`/status?lang=en`）仍未在真实 Host 上跑过：`/dsh-market-next/api` 需要登录 Cookie，agent 浏览器未登录该 Host（会停在「连接到此 Host」页），因此无法从测试侧直接请求；由 Host 侧日志/端到端 FeedStore 运行代替。
## 7. 作者原文优先的描述策略补回（2026-12-21）

需求：卡片 / 列表 / 作者页 / 详情显示「读者能读的那一份」——作者的 `description` 若正是面板当前语言就直接用原文，只有作者没写这门语言时才用该语言 feed 的 `summary` 补位，补位才挂 `AI` 标。

### 改动

| 文件 | 改动 |
| --- | --- |
| `src/plugin/blurb.ts` | `blurbOf(entry, lang = getLang())`：`descriptionLanguages(description)[lang]` 为真时返回作者原文（`ai: false`）；否则摘要补位（`ai: true`）；两者都没有时回退 `description`；原文与摘要都做 trim |
| `src/plugin/detail.tsx` | 只显示原文时不再渲染空的「作者原文」段：`entry.description.trim() !== ''` 才渲染，且输出 trim 后的文本 |
| `scripts/client-checks.ts` | 新增 6 条取文测试：同语言用原文、跨语言用摘要、双语原文不被替换、默认跟随 `getLang()`、描述语言识别（含 URL 中立）、无摘要与空摘要回退 |
| `design.md`、`REQUIREMENTS.md`(FR-51)、`TESTING.md`(FEED-03 / 04 / 04b / 09)、`README.md` / `README.en.md` / `README.ja.md`、`RECOVERY.md`、`src/styles/market.css` 注释 | 把「摘要优先」的旧表述统一改成「作者原文优先 + 摘要只补缺失语言」 |

### 自动化

```
node scripts/validate.mjs
typecheck / build     通过（client.js 976.2 KiB）
Client checks         299 passed, 0 failed
Host checks           232 passed, 0 failed
static-css / design / bundle / source  通过
Validation            15/17 stages（source-health、static-cloud-contract 失败见下）
```

两个失败与本次改动无关：`source-health` 断言的是 CDN 当日条目计数（33258 条 vs 断言里的 30161 条健康条目），属线上数据漂移；`static-cloud-contract` 是 dsh-market 与 dsh.so 站点两份 `src/shared/*` 副本已漂移（install-command / share-card-render / 分享页缺安装块），属既有问题。

### 行为对照

| 条目 | zh 面板 | en 面板 |
| --- | --- | --- |
| 中文原文 + 中文摘要 | 作者原文，无 `AI` 标 | 英文摘要补位，带 `AI` 标，详情页下方保留「作者原文」 |
| 英文原文 + 英文摘要 | 中文摘要补位，带 `AI` 标 | 作者原文，无 `AI` 标 |
| 中英双语原文 + 任意摘要 | 作者原文 | 作者原文 |
| 只有原文、没有摘要 | 原文（有该语言时）/ 原文兜底 | 同左 |

## 8. 头像 owner 兜底补回（2026-12-21）

需求：`@cheso-ai-platform/dsh-cheso-design` 这类**只有 npm 作用域、没有 `source`** 的条目，卡片和详情页一直是首字母色块，头像不跟随包发布者更新。

### 原因

`host/query.js` 的 `avatarOwner(source, installSpec)` 只认两处 owner：`source` 仓库 URL，或 `github:` 开头的安装串。该条目的 feed 里 `source` 为空、安装串是不带作用域的 `dsh plugin --profile web add dsh-cheso-design`，两个分支都不命中，于是 `avatarOwner` 返回 `null`，`PluginAvatar` 落到首字母色块。

### 改动

| 文件 | 改动 |
| --- | --- |
| `host/query.js` | `avatarOwner(source, installSpec, alias)` 增加第三参数与末位兜底：依次用 `alias`、`installSpec` 匹配 `/^@([^/\s]+)\//`，取作用域作为 owner；`normalize()` 传入 `alias`（空串传 `null`） |
| `scripts/test-host.mjs` | 3 条用例：带作用域别名的无 source 条目有 owner（`@cheso-ai-platform/dsh-cheso-design` → `cheso-ai-platform`）；不带作用域时无 owner；`source` 仓库优先于 npm 作用域 |
| `design.md`、`TESTING.md`(RNK-03)、`README.md` / `README.en.md` / `README.ja.md` | 把「头像只从 GitHub owner 推导」补成「`source` 仓库 → `github:` 安装串 → 作用域包名」的顺序 |

### 自动化

```
node scripts/validate.mjs
typecheck / build     通过（client.js 992.3 KiB，未变化）
Client checks         300 passed, 0 failed
Host checks           235 passed, 0 failed
Validation            15/17 stages（source-health、static-cloud-contract 失败，与第 7 节同因、与本次改动无关）
```

另做了端到端核对：直接拿本机缓存的两份真实 feed（`%USERPROFILE%\.dsh\dsh-market-next\{781c394e250003f3,95517d442e50c284}.index.json`，zh/en 各 25.2 MB）过一遍 `normalize()`，`@cheso-ai-platform/dsh-cheso-design` 的 `avatarOwner` 输出 `cheso-ai-platform`。缓存存的是原始条目、`buildIndex()` 每次重建时才 `normalize()`，所以**不需要清缓存**，重启 DSH 让 Host 侧加载新代码即可。
## 9. 已安装页 / 更新页头像：包名 → Host 清单（2026-12-21）

需求：已安装页的插件图标一直是首字母色块（用户报「已安装页面的插件图标没有成功加载头像」），接着补充「更新页也有同样的问题」。

### 原因

`BundleInfo` 没有 repository 字段：`installed.tsx` 的 `ownerOfBundle()` 只能从 `source`、`github:` 安装串或包名作用域里找 owner，而市场装的包是 `dsh-ego-browser@0.9.13` 这种非作用域串，三处都不命中，`InstalledAvatar` 直接渲染首字母块 —— 即使索引里明明白白写着 `avatarOwner`（同一台机器上，发现页的 dsh-ego-browser 卡片头像是 `omdsh-dev`，已安装行却没有 `<img>`）。更新页更彻底：`UpdatesView` 的行只用 `PluginTile`，从来没有 owner 通路。

### 改动

| 文件 | 改动 |
| --- | --- |
| `host/installed.js` | 新增 `AVATAR_BATCH_LIMIT = 60` 与 `installedOwners(names)`：逐个校验包名、复用既有的 `installedPackage()` 读安装副本，返回 `{ 小写包名: author }`（`authorOf`：npm 作用域优先，其次 manifest `repository` 的 owner） |
| `host/api.js` | 新增 `GET /avatars?names=a,b,c`：先拿清单结果，再用索引的 `avatarOwner` 覆盖（索引里有这个包时以索引为准），空名单直接回 `{owners:{}}` |
| `index.js` | deps 注入 `installedOwners`（带 `profileDir`） |
| `src/plugin/data.ts` | `useEntriesByNames` 删除，换成 `useInstalledOwners(names)`：读 `/avatars`，返回小写包名 → owner 的 Map；`/avatars` 不可用（旧 Host 还在跑）时 `readOwners()` 退回 `/entries?names=`，只丢清单那一层；空/失败共用同一个空 Map，不触发重渲染 |
| `src/plugin/installed.tsx` | 新增 `ownerOfPackage` / `ownerOfNpmScope` / `ownerOfName`；`ownerOfInstalledBundle` 变成「自己的 source 优先，其次 owner 表」 |
| `src/plugin/panel.tsx` | 一份 owner 表同时喂给 `InstalledView` 和 `UpdatesView`（`installedNames` → `useInstalledOwners`） |
| `src/plugin/market-ui.tsx` | 更新行从 `PluginTile` 换成 `PluginAvatar`，owner 取 `ownerOfName(item.name, avatars)`（行上只有包名，所以先解作用域再查表） |

### 优先级

安装源（`github:someone/fork`）> 索引 `avatarOwner` > 安装副本 manifest。理由：市场上一个包只有一个身份，清单里的 `repository` 可能写的是它 fork 自谁（本机实测 dsh-ego-browser 的清单是 `fisfzy`，索引与卡片都是 `omdsh-dev`）；清单那一层的价值在于覆盖索引没有的包 —— 官方 `@deepseek-ai/*`、git 装的、以及被索引删掉的（dsh-image-gen、dsh-media-desk）。

### 自动化

```
node scripts/build.mjs
Client checks         311 passed, 0 failed（含 ownerOfPackage 大小写、作用域行、UpdatesView 静态标记）
Host checks           246 passed, 0 failed（含 /avatars 名单校验、清单 owner、索引覆盖、批量上限）
```

另用真实索引 + 真实 profile 跑了一遍 `/avatars`：16 个已安装包里 12 个有 owner（`dsh-ego-browser`→`omdsh-dev` 由索引覆盖清单的 `fisfzy`；`dsh-image-gen`→`shanliuling`、`dsh-media-desk`→`woniuniuniu` 来自清单）；剩下 3 个官方 `@deepseek-ai/*` 由作用域在客户端兜底，`rea` 本机没有目录、索引也没有，保持首字母块。

浏览器实测（`http://127.0.0.1:3080`）：已安装页 16 行 13 个头像全部加载成功、0 破图（第 3 个无 owner 的是 `rea`）；更新页 11 行里 8 行出发头像请求，其余 3 行（`dsh-image-gen`、`@furongjun1999/dsh-memory`、`dsh-context`）保持首字母块 —— `dsh-image-gen` 要等 Host 重启后才会用清单里的 owner，另外两个如设计所述。

注意：Host 侧是 node 常驻代码，改完必须重启 DSH 才生效；客户端在旧 Host 上会走 `/entries` 兜底，所以重启前后都不会退回「全无色块」。

## 10. 详情页关闭按钮「有时候无效」（2026-12-22）

需求：用户报「详情页关闭按钮有时候会无效」。

### 原因

关闭只有 `onClick`：click 要求 press 与 release 落在同一个元素上。详情 head 在打开之后还会重排 —— 版本记录 `pluginVersion` 晚到（`kind !== 'unknown'` 才渲染版本 chip）、`updatedAt` 补上、语言切换后重读详情 —— 按下那一刻 X 在 36px 的格子里，松手时指针已经落在 head 或正文上，于是这次 click 根本不派发，按钮看上去「这一次没反应」。在本机 `http://127.0.0.1:3080` 上用真实指针序列复现：在 X 上按下、移动 75px 进 sheet 内部再松手 → 详情不关；只按下不移动 → 正常关闭，所以是「有时候」。

用探针确认过补法：Chrome 里 `pointerdown` 上 `preventDefault()` 不能抑制后续 click；而在 `pointerdown` 里 `setPointerCapture(pointerId)` 之后，即使指针拖到 140px 外再松开，`pointerup` 与随后的 `click` 仍然派发给按钮。

### 改动

| 文件 | 改动 |
| --- | --- |
| `src/plugin/detail.tsx` | 关闭按钮 `onPointerDown` 里 `setPointerCapture(event.pointerId)`，`onClick={onBack}` 保留（键盘 Enter / Space 走 click）：按下后指针滑出那 36px，click 依然算在按钮上 |
| `src/plugin/detail.tsx` | 新增 deps 为 `[versionMenu, onBack]` 的 Escape 监听：版本下拉展开时只关下拉并 `event.preventDefault()`；确认弹窗 / 安装进度面板（`.dsh-market-next__overlay`、`.dsh-market-next__modal-overlay`）在 DOM 里时不动详情；都没有才 `onBack()`。用 DOM 探测而不是加 prop，是因为这两个层是面板的兄弟节点、只在打开时存在 |
| `src/plugin/detail.tsx` | 原版本下拉 effect 里的 Escape 分支删掉，统一到上面一处，避免同一次按键连关两层 |
| `src/plugin/panel.tsx` | 详情遮罩 `onPointerDown`：`event.target === event.currentTarget` 时 capture —— 在遮罩上按下、滑到 sheet 上再松手也仍然关闭（原来松手命中 sheet 就什么都不关） |
| `src/plugin/panel.tsx` | 深链 effect 在 `query.peekId === ''` 而仍有 `detailEntry` 时清掉遮罩：哈希是「有详情打开」的唯一所有者，别的写入者清空哈希后遮罩不会残留 |
| `TESTING.md` | DET-05（按下后滑开仍然关闭）、DET-06（Escape 分层） |

### 自动化

```
node scripts/build.mjs --check-only   bundle ok (1098.7 KiB)
node scripts/validate.mjs            typecheck / build / unit-client / unit-host / bundle-smoke /
                                     static-css / static-design / bundle-badges 通过；
                                     bundle-infinite 失败（既有问题，见下）
```

`bundle-infinite` 与本次改动无关：`scripts/check-infinite.mjs:26` 断言 bundle 里有字面量 `shouldLoad(hasMore, loading, visible.current)`，而当前源码是 `shouldLoad(hasMore, loading, visible)` + `shouldLoad(current3.hasMore, current3.loading, near())`，是上一条 fix(feed) 提交留下的断言漂移。把 `detail.tsx` / `panel.tsx` 还原到 HEAD 重新 build 后该 stage 同样失败，确认与本次改动无关。

### 浏览器实测（`http://127.0.0.1:3080`，重建 client.js 后刷新，嵌入面板）

| 操作 | 修复前 | 修复后 |
| --- | --- | --- |
| 在 X 上按下，移动 75px 进 sheet 再松手 | 详情不关 | 关闭，hash 回列表 |
| 在 X 上按下，拖到 sheet 外松手 | 关闭 | 关闭 |
| 普通点击 X | 关闭 | 关闭 |
| 键盘：聚焦 X 按 Enter | 关闭 | 关闭 |
| 点 sheet 正文 | 不关 | 不关 |
| 点遮罩 | 关闭 | 关闭 |
| 无弹层时按 Escape | 不关（完全没有监听） | 关闭，hash 回列表 |
| 展开版本下拉后按 Escape | 只关下拉 | 只关下拉，详情不动；再按一次关详情 |
| 确认弹窗打开时按 Escape | 只关弹窗 | 只关弹窗（新增的监听让位） |

深链（`#dsh-market-next/entry?id=…`）刷新后仍能直接打开详情。

一条没能在本机跑通的用例：外部把哈希改回列表地址后遮罩是否消失。嵌入面板里宿主并不把外部 hash 变化派发进面板（`installHashNavigation` 的 `window.location.hash === lastWritten` 让「改回面板自己写过的地址」被忽略），所以这条路径在这里既无法复现也无法反证；该分支只是把状态对齐到哈希，正常路径（点 X、点遮罩、Escape、深链）不受影响。

# dsh-market-next 官方站点 · 落地页文案定稿（v1，中英双语）

> 状态：文案稿，不含实现。承接 `docs/landing-page-plan.md` 的 C → B → A 顺序，先定文字。
> 2026-11-26：01–06 章节、Quick start、FAQ、CTA 与页脚已按本文实现于 `landing/index.html`（中英双语，数据驱动）。
> 已定：英文默认 `https://www.dsh.so/market/plugin/`，中文镜像 `https://www.dsh.so/zh/market/plugin/`；品牌写法 `DSH.so 插件市场` / `DSH.so Plugin Marketplace`；版本 `v0.1.0`。
> **身份红线（2026-11-26 修正）**：它是 **DSH 插件**，不是应用。禁止「app / 应用 / 独立客户端 / 下载安装包」；正确说法是「一行 `dsh plugin add`，侧栏底部多一个入口」。路径已定为 `/market/plugin/`（原 `/market/app/` 作废）。
> 下图与正文中英并列，**英文是默认语言**（根路径），中文只出现在 `/zh/`。
> 数字口径：截至 2026-12-02（本机缓存索引 32,347 条，`generatedAt` = 2026-12-02T00:01Z，刷新于 04:49Z）。收录 **32,347**；**默认视图 20,847 条**（= L5 运行实测 + 插件，宿主首屏的实际请求口径）；再叠加低风险是 **20,075 条**（编辑精选/推荐的三道门）。`kind` 字段实际只有 `ecosystem-app / ecosystem-plugin / none`，页面统一说「插件」（`kind` 里没有 plugin 这个值，别把内部过滤条件写上去）。旧稿的 22,492 是 11-25 的「L5 总数」，31,764 / 20,384 / 19,612 分别是 11-30 快照的收录、默认视图、低风险推荐，均已过期。**2,391「动态审计记录」在索引里无法复现（`security` 只有 status/riskLevel），暂不上首屏。** 所有数字在页面上必须带 as-of，不得写成「实时」；可用 `node docs/verify-numbers.mjs` 复现。

---

## 0. 写作纪律（先于文案）

1. **标题必须是结论句**，脱离上下文也能读懂；不写「强大」「一站式」这类空词。
2. **每个数字带口径**：是收录数、运行实测数、还是 npm 累计下载，写清楚；不把下载量说成安装量。
3. **禁用词**：最安全、100% 安全、零风险、官方认证、永久免费、革命性。
4. **形容词每句最多一个**，能用动词就不用形容词。
5. **诚实三件套**必须出现：AI 摘要带标、审计是自动化非人工、数据是 CC BY-NC 4.0 且非背书。
6. 英文：短句、主动语态、句首大写、不用感叹号；数字用 `30,000+`，中文用「3 万多个」。

---

## 1. 全局

| 位置 | 中文 | English |
| --- | --- | --- |
| 品牌 | DSH.so · 插件市场 | DSH.so Plugin Marketplace |
| 导航① | 它是什么 | What it is |
| 导航② | 装前预检 | Preflight |
| 导航③ | 装后探针 | Probe |
| 导航④ | 快速开始 | Get started |
| 导航⑤ | 常见问题 | FAQ |
| 顶部 CTA | 安装 | Install |
| 页脚 · 数据 | 数据：dsh.so — DSH Plugin Registry（CC BY-NC 4.0）· 索引截至 2026-11-30 | Data: dsh.so — DSH Plugin Registry (CC BY-NC 4.0) · index as of 2026-11-30 |
| 页脚 · 免责 | 扫描与动态审计均为自动化，不是人工审计，也不构成对任何插件的背书。 | Scans and dynamic audits are automated, not human-reviewed, and are not an endorsement of any plugin. |
| 页脚 · 其它 | 仓库 · 版本 v0.1.0 · 安装报告可关闭 | Repository · v0.1.0 · install reports can be turned off |

**SEO / OG**

- EN（默认）title：`DSH.so Plugin Marketplace — install only the plugins that run`
- 中文 title（`/zh/`）：`DSH.so 插件市场 — 3 万多个插件，只装跑得起来的`
- 中文 description：`默认只展示 L5 运行实测的 DSH 插件；安装前预检兼容性，安装后探针确认，安装、更新、启停都在一个面板里。`
- EN description：`Only L5 run-tested DSH plugins by default. Compatibility is checked before install and verified after, with install, update and enable in one panel.`
- OG 图：预检卡被拦截的一帧（红色 L3 拦截条 + 禁用的确认按钮），右下角小字 `as of 2026-11-30`。

---

## 2. Hero

**眉标**
- 中：`v0.1.0 · 与官方 Discover 并存`
- 英：`v0.1.0 · Runs alongside the official Discover`

**主标题（两行，第二行的重点词做衬线强调）**
- 中：`3 万多个插件。` / `只装「跑得起来」的那些。`
- 英：`30,000+ plugins.` / `Install only the ones that *run*.*`
> 中文强调落在「跑得起来」四字，用衬线或加粗，不要斜体。英文强调 `run`，用衬线斜体。

**副文案**
- 中：`dsh.so 收录了 3 万多个 DSH 插件。它本身也是一个 DSH 插件——在侧栏里加一个市场面板，默认只给你 L5 运行实测的，装之前先验兼容性，装完再确认它真的进去了。`
- 英：`dsh.so indexes 30,000+ DSH plugins. This is a DSH plugin, not another app: it puts a market panel in your sidebar, shows only L5 run-tested plugins by default, checks compatibility before install, and confirms the package actually landed.`

**动作**
- 主：命令框 `dsh plugin --profile web add dsh-market-next`，右侧按钮 `复制` / `已复制`（Copy / Copied）。
- 次：`看它怎么拦下一次坏安装` / `See it stop a bad install` → 锚到 Live artifact。

**信任行**
- 中：`32,347 条收录 · 20,847 条 L5 运行实测（默认视图）· 20,075 条低风险推荐 · 浏览器不直连 CDN`，行末小字 `截至 2026-12-02`。
- 英文同序，t2 的口径必须点明「默认视图」，否则读者会以为 20,847 是全部运行实测数。
- 英：`32,347 indexed · 20,847 L5 run-tested · the default view · 20,075 L5 run-tested at low risk · 0 CDN calls from the browser` + `as of 2026-12-02`。

---

## 3. Live artifact（可交互面板）

这一块是页面最重要的信任状，文案要短到能贴在控件上。

### 3.1 外壳
| 元素 | 中文 | English |
| --- | --- | --- |
| 窗口标题 | 插件市场 — 发现 | Plugin market — Discover |
| 标签 | 发现 / 工作台 / 榜单 / 已安装 / 更新 / 收藏 | Discover / Workbench / Ranks / Installed / Updates / Favorites |
| 搜索占位 | 搜索 3 万多个插件，按名字、能力或发布者 | Search 30,000+ plugins by name, capability or publisher |
| 角标 | 演示数据 | Demo data |

### 3.2 演示脚本（三步，必须 15 秒内看完）
1. 默认态：`精选 + 卡片网格`，上方浮一条提示 `点任意一张卡片的「安装」，看预检说什么` / `Hit Install on any card to see the preflight`。
2. 坏包态：用户点了一个未声明 `dsh.bundle` 的生态包 → 预检卡变红：
   - 标题：`已拦截 · 未声明 dsh.bundle` / `Blocked · no dsh.bundle declared`
   - 说明：`官方管理器会以 not-bundle 拒绝并回滚这次安装。确认按钮已禁用。` / `The official manager would reject this install as not-bundle and roll it back. The confirm button is disabled.`
   - 次动作：`去仓库看它的安装方式` / `See how its repo asks you to install`
3. 好包态：换一张 L5 卡片 → 安装完成 → 探针逐项打勾：`node_modules` / `manifest` / `bundle patch · main · bin` / `listBundles()`，末行 `探针 4/4 通过，bundle 已列出并启用` / `Probe 4/4 passed — bundle listed and enabled`。

### 3.3 安装对话框（与真实安装页一致）

点「安装」后不是一个字段表，而是一张确认对话框，从上到下四层：

| 层 | 中文 | English |
| --- | --- | --- |
| 标题 | `安装 @Ebony-Vinyl/dsh-our-free-model?` | `Install @Ebony-Vinyl/dsh-our-free-model?` |
| 说明句 | `宿主将把 <code>github:…#v2.9.0</code> 安装到当前 profile。` | `The host will install <code>…</code> into the current profile.` |
| 风险提示 | `风险等级：低风险（自动扫描，非人工审计）。第三方插件会以当前 profile 的权限运行。` | 同义英文 |
| 加速提示 | 仅 `github:` 定位符显示：`GitHub 加速未启用；可在安装设置中打开。` | `GitHub acceleration is off; turn it on in install settings.` |

**安装前检查盒**（一个描边圆角框）：

- 标题行：`安装前检查` + 右侧状态 chip：`通过`（绿）/ `拦截`（红）/ `安装中` / `完成`；
- `包：<name>@<version> · 插件 bundle`（生态包写「普通依赖」）；
- `定位符：<完整 spec>`；
- `DSH 版本约束：>= … · 当前 0.2.3-alpha.2`，没有约束时写「未声明」；
- 拦截时追加一行 `dsh.bundle：未声明 — 官方管理器会拒绝这次安装并回滚`。

**按钮**：`取消` / `安装`；拦截态安装按钮置灰但保留（不消失），用户仍能看到原因。

点安装后，四条进度（解析包身份 → 下载并校验 → 写入 web profile → 对已安装副本做探针）出现在同一检查盒内，状态 chip 变 `安装中`，结束变 `完成` 并给出 `4/4 通过`。

### 3.4 详情浮层（与真实插件详情一致）

卡片标题 / 「详情」/ 精选「查看详情」都打开同一张详情浮层，结构固定：

| 区块 | 内容 |
| --- | --- |
| 头部 | 包名 18px + 版本 chip（mono 10.5）+ 发布者 · 分类 · 更新于 |
| AI 摘要 | `AI` 标 + 当前语言的一句话 |
| 作者原文 | 标签「作者原文 / AUTHOR ORIGINAL」+ **永远英文原文**，与摘要之间虚线分隔 |
| 五格统计 | 安全等级（A 低风险）· 安装级别（L5 运行通过）· 安装量 · GitHub Star · 作者（头像 + 名字） |
| 验证双卡 | **安全验证**：A 低风险 + `0 critical / 0 high / 2 warnings` + 动态审计已覆盖 + 扫描时间 + 查看安全报告 ↗；**安装验证**：L5 运行通过 + dsh 版本 + 插件版本 + 日期 + 查看版本历史 ↗ |
| 信任条 | 绿「可放心安装」/ 琥珀「需手动安装」+ 右侧 `DSH.so 查看插件详情 ↗` |
| 它做什么 | 两到三条能力清单，绿色勾 |
| 页脚 | 许可证 · 数据来源 dsh.so ↗；右侧：已安装时给「卸载」开关 + `安装验证 dsh 0.2.3-alpha.2 L5 ▾` |

规则：**摘要随语言变，作者原文不随语言变**；拦截态只换信任条颜色与文案，不改按钮位置。

---

## 4. 数字带

| 中文 | English |
| --- | --- |
| 3 万+ 条收录 | 30,000+ indexed |
| 2.08 万 条 L5 运行实测（默认视图） | 20,847 L5 run-tested · the default view |
| 6 个目的地 | 6 destinations |
| 4 套徽标 | 4 badge families |
| 2 种语言摘要 | 2 summary languages |
| 0 次浏览器直连 CDN | 0 CDN calls from the browser |

整条下方一行注释：`数字截至 2026-11-30，随索引刷新变化。` / `As of 2026-11-30; these move as the index refreshes.`

---

## 5. 九个编号章节（01–09）

### 01 DEFAULT / 默认
- 小标签：`01 · 默认视图` / `01 · The default`
- 标题：`默认，只给跑得通的。` / `By default, only what has run.`
- 正文：`同一份索引，两种视图。全量 32,347 条是原料；默认视图只留同时满足 L5 运行实测与插件的 20,847 条。L4、L1–L3 和生态条目没有消失，它们在漏斗里，等你主动打开。` / `One index, two views. All 32,347 entries are the raw material; the default view keeps the 20,847 that are both L5 run-tested and plugins. L4, L1–L3 and ecosystem entries are still there — behind the funnel, one click away.`
- 证据图注：`漏斗：验证等级 · 安全风险 · 类型 · 仅看可安装 · 重新校验索引` / `Funnel: verification level · risk · type · installable only · revalidate index`
- 角落小注：`20,847 / 32,347` `默认 = L5 + 插件`

### 02 EDITOR'S PICK / 编辑精选（2026-11-29 新增）
- 小标签：`02 · 编辑精选` / `02 · Editor's pick`
- 标题：`首屏不是随机洗牌，是挑过的。` / `The first screen is chosen, not shuffled.`
- 正文：`宿主直接读 dsh.so 发布的「编辑精选」数据，只留在三条同时成立的条目：可安装的插件、L5 运行通过、低风险。` / `The host reads dsh.so's published editor-pick data and keeps only entries where three things hold at once: an installable plugin, an L5 run test, and low risk.`
- 证据：三个亮起的筛子 `L5 运行实测` / `可安装插件` / `低风险`，后面三个灰掉的 `生态` / `L3/L4` / `高风险`。
- 三条要点：推荐理由是编辑原话不是 AI 摘要；「换一换」只在清单内换序；过期也先给上次那份、后台再刷新，首次运行断网才用内置快照，首屏不会空。
- 新增理由：首屏推荐从「按索引排序」改成了「跟随 dsh.so 编辑精选」，这是 v0.1.0 之后最显眼的行为变化，旧稿没写。

### 03 SIX DOORS / 六个目的地
- 小标签：`03 · 六个目的地` / `03 · Six doors`
- 标题：`逛，是六个地方，不是一张列表。` / `Browsing is a place, not one list.`
- 正文：`发现回答「哪些跑得起来」，工作台回答「哪些能改客户端」，榜单回答「别人在用哪些」。已安装、更新、收藏，管的是你自己的那些。` / `Discover answers “what runs”, Workbench answers “what can change the client”, Ranks answers “what everyone else is using”. Installed, Updates and Favorites are the ones you own.`
- 要点：`工作台 = 目录收窄到客户端类插件（domain=client），筛选条件写进地址 hash，链接发出去打开就是同一屏` / `榜单六个榜：Star 总榜/周榜、npm 总榜/周榜、新上架、活跃；每榜 200 条，滚动续读；npm 总榜写累计下载，其余写周下载` / `已安装列出 listBundles() 全部条目（普通依赖单独一组）、更新只查 npm 装、收藏在浏览器本地`
- 证据：六格目的地卡（工作台与榜单高亮）+ 六个榜名 chip + 一行说明 `npm 总榜写累计下载，其余五个榜写周下载`。
### 04 PREFLIGHT / 装前
- 小标签：`03 · 装之前` / `03 · Before install`
- 标题：`装之前，先替你验一遍。` / `Checked before it reaches your machine.`
- 正文：`点安装，先看一张预检卡：包的身份、是 bundle 还是普通依赖、要求哪个 DSH 版本、你是不是已经装过。对不上就当场拦住——不是装完失败再回滚。` / `Install opens a preflight card first: package identity, bundle or plain dependency, required DSH version, whether you already have it. If it does not line up, it stops there — not after a failed install and a rollback.`
- 证据：`当前 DSH 0.2.3-alpha.2` → `要求 >= 0.2.0-rc.2` → `未声明 dsh.bundle` → `L3 拦截`；末行 `官方管理器会以 not-bundle 拒绝并回滚。市场把这句话摆在按钮前面。` / `The official manager would reject this as not-bundle and roll it back. The market puts that on screen before you click.`

### 05 AFTERMATH / 装后
- 小标签：`04 · 装之后` / `04 · After install`
- 标题：`装完不猜：它到底进没进去。` / `Installed is not the same as working.`
- 正文：`安装成功不等于装对了。探针会逐项检查包是否落在 node_modules、manifest 能不能读、bundle 的 patch/main/bin 在不在，再对照官方列表确认它真的被列出。` / `A success toast is not proof. The probe checks that the package landed in node_modules, that its manifest reads, that the bundle patch/main/bin exist, then cross-checks the official list to confirm it is actually listed.`
- 证据：四行清单 `node_modules` / `manifest` / `bundle patch · main · bin` / `listBundles()`，每行右侧一个勾。
- 补充：`安装队列不随面板关闭而消失；失败可重试，日志还在。` / `The install queue survives closing the panel; failures can be retried with the log intact.`

### 06 LOCAL FIRST / 本地
- 小标签：`05 · 本地优先` / `05 · Local first`
- 标题：`3 万多条，搜一个词 17 毫秒。` / `30,000+ entries, a search in 17 ms.`
- 正文：`索引在你的机器上，不在浏览器里。Host 抓全量、校验、落盘、按 delta 续订；面板只读本地端点。所以搜索是检索，不是等几十 MB 下载完。` / `The index lives on your machine, not in the browser. The host fetches, validates, caches and renews by delta; the panel only reads local endpoints. Search is a lookup, not a tens-of-MB download.`
- 单位口径（2026-12-02 实测，31,764 条缓存索引，进程内 query）：`q=design` 中位 **16.6 ms**、`domain=knowledge` **7.3 ms**、无过滤首页 **0.01 ms**、`buildIndex` 118 ms。**17 毫秒指一次搜索**；`4.8 秒`指增量刷新（拉 delta + 校验 + 落盘），两者不是同一件事，标题不得混用。
- 证据：`全量 21.8 MB（线上实际约 6.5 MB）→ 本地缓存` / `增量刷新实测 61.8 秒 → 4.8 秒` / `切语言 = 换一份 feed，不叠三份` / `断网也能翻已缓存目录`

### 07 SECURITY / 安全验证
- 小标签：`06 · 安全验证` / `06 · Security`
- 标题：`跑得起来，不等于安全。` / `Running is not the same as safe.`
- 正文：`L5 只说明它跑得起来；安全是另一条线：全库静态扫描，加上只针对需注意条目的模型动态审计。有动态结论时以它定档，可上调也可下调。` / `L5 only says it runs. Security is a separate line: a static scan across the index, plus a model-driven audit only for entries that need attention. A dynamic finding sets the tier, up or down.`
- 证据卡：`A · 低风险` / `0 critical · 0 high · 2 warning · 0 info` / `扫描于 2026-11-22 · 动态审计已覆盖`
- 免责声明**不进章节正文**，只作为页脚最后一行小字（10.5px、浅灰）：`扫描与动态审计均为自动化，不是人工审计，也不构成对任何插件的背书。`

### 08 HONESTY / 诚实
- 小标签：`07 · 数字有出处` / `07 · Numbers with provenance`
- 标题：`每个数字，都能指回它的出处。` / `Every number points back to its source.`
- 正文：`验证等级原样转述，安全风险单独成徽标，生态条目标紫，下载量写的是 npm 累计下载而不是安装数。中文摘要前面有 AI 标，详情页永远保留作者原文。` / `Verification levels are quoted verbatim, security risk is its own badge, ecosystem entries are marked purple, and the download figure is npm cumulative downloads — not installs. Chinese summaries carry an AI mark; the author's own words stay on the detail page.`
- 证据：`L5 · 运行实测` / `风险 · low` / `生态 · 未挂载插件能力` / `npm 累计下载 1.2 万`
- 角标：`四套徽标互不替代，不合并、不改写、不美化。` / `Four badge families, never merged, rewritten or rounded up.`

### 09 BOUNDARY / 边界
- 小标签：`08 · 边界` / `08 · Boundaries`
- 标题：`它不接管你的 DSH。` / `It does not take over your DSH.`
- 正文：`只往官方 Discover 补两个索引源，只补缺、不删、不排序；卸载本插件也不会把它们带走。安装失败不会留下半装状态；成功和失败都投一条匿名安装报告（失败只带脱敏原因、不带版本），而且可以关掉。` / `It adds two index sources to the official Discover — only where missing, never deleting or reordering. Uninstalling the plugin does not remove them. A failed install leaves nothing half-written, and every attempt — success or failure — sends one anonymous report (a failure carries only a de-localized error and no version), which you can turn off.`
- 证据：`只补缺` / `不改已有索引顺序` / `卸载不删索引` / `DSH_MARKET_SUBMIT_URL=0 关闭上报`

---

## 6. Quick start

- 标题：`三步，一条命令。` / `Three steps, one command.`

| # | 中文 | English |
| --- | --- | --- |
| 1 | **装进 web profile**：`dsh plugin --profile web add dsh-market-next` | **Add it to the web profile**: same command |
| 2 | **打开 `dsh web`（只有提示才重启）**。0.2.3 起会热应用 profile 变更：应用内安装当场挂载宿主半，刷一次页面就够；命令行安装则重启一次让运行中的宿主读到 profile。 | **Open `dsh web` (restart only if it says so).** Since 0.2.3 profile changes apply live: installed from inside the app the host half mounts right away and a refresh is enough; installed from the CLI, restart once so the running host reads the profile. |
| 3 | **左侧栏底部 →「插件市场」**。搜索，点安装，让预检先说话。 | **Bottom of the sidebar → Plugin market.** Search, hit install, let the preflight talk. |

结尾小字：`装不上或索引一直空？看 FAQ 第 3 条。` / `Install or empty index? See FAQ 3.`

---

## 7. FAQ

**Q1 和官方「插件 → 发现」是什么关系？**
并存，不接管。市场只往自定义插件索引里补两个源——全量市场与六大榜单精选——你已经配置的源原样保留、顺序不动；两个源都在时一条 Settings 都不写。
*How is this different from the official Discover?* It sits alongside it. The plugin adds two sources — the full market and the six-board selection — only where they are missing; existing sources keep their order, and nothing is written if both are already there.

**Q2 会不会上传我的插件列表？**
不会。收藏与已安装状态都在本地；每次安装尝试（成功或失败）发一条匿名报告——失败只带截短并脱敏的错误原因，不带版本——设备级 id，可关闭；本机路径、`link:`、本地 tarball 这类安装根本不上报。
*Does it upload my installed list?* No. Favorites and install state are local. Every install attempt sends one anonymous report — a failure carries only a shortened, de-localized error and no version — with a device-level id, and reports can be turned off; local-path, `link:` and local-tarball installs are never reported.

**Q3 数据从哪来，多久更新一次？**
dsh.so 公开索引，CC BY-NC 4.0（2026-12-06 起；更早发布的快照仍是 CC BY 4.0）。商业用途需事先书面许可，组织内部评估免费。首次全量、之后按每日 delta 续订；页面上的数字都带 as-of，不假装实时。索引一直空，通常是 Host 半没挂载——先刷新页面，还是空再重启一次 `dsh web`。
*Where does the data come from?* The public dsh.so index, CC BY-NC 4.0 (since 2026-12-06; snapshots published earlier stay CC BY 4.0). Commercial use needs written permission; internal evaluation is free. One full fetch, then daily deltas. Every figure carries an as-of date; nothing pretends to be live. An empty index usually means the host half never mounted — refresh the page first, then restart `dsh web` if it stays empty.

**Q4 为什么有些 L4 / 生态插件不让我装？**
未声明 `dsh.bundle` 的包挂不上插件能力，官方管理器会以 `not-bundle` 拒绝并回滚。市场在点击前就拦下，并告诉你去仓库看它自己的安装方式。
*Why are some L4 and ecosystem entries blocked?* Packages without `dsh.bundle` cannot mount plugin capabilities; the official manager rejects them as `not-bundle` and rolls back. The market blocks the click and points you to the repo's own install instructions.

**Q5 中文摘要是谁写的？和作者原文冲突怎么办？**
是 dsh.so 发布的模型摘要，前面带 AI 标。详情页摘要在上、作者原文在下；冲突时以原文为准，搜索同时匹配两者。
*Who writes the Chinese summaries?* dsh.so publishes them; they carry an AI mark. The detail page shows the summary above the author's original text; when they disagree, the original wins. Search matches both.

**Q6 支持哪些 DSH 版本？**
预检按你当前运行的 DSH 版本对照候选包的要求。版本对不上给警告，仍可继续；只有缺少 `dsh.bundle` 才是硬阻断。
*Which DSH versions are supported?* Preflight compares the package's requirement against the DSH you are running. A mismatch warns but still lets you continue; only a missing `dsh.bundle` is a hard block.

**Q7 安全结论是怎么来的？**
两层：全库静态扫描（依赖、权限、密钥、供应链）；模型驱动的动态审计只覆盖需要关注的条目，有结论时以它定档。豁免只能人工手写，脚本不能自己豁免。整套是自动化的，不是人工审计。
*Where does the security verdict come from?* Two layers: a static scan across the whole index, plus a model-driven dynamic audit only for entries that need attention; a dynamic finding sets the tier. Exemptions are written by hand, never by scripts. It is automated, not a human audit.

---

## 8. 结尾 CTA

- 中：`别再猜了。装一个会先替你验一遍的市场。` + 复制命令按钮 + 次链接 `看源码` / `How it works`
- 英：`Stop guessing. Add a market that checks first.` + copy command + `Read the source`

---

## 9. 待确认（不影响继续出视觉）

1. 域名与品牌是否就用 `market.dsh.so` / `DSH.so · 插件市场`；
2. Hero 的数字行要不要保留「2,391 条动态审计」（它偏生态叙事，可能削弱「只装跑得通的」这一句）；
3. 英文主标题的 `run` 是否接受衬线斜体（中文侧无斜体，两侧节奏会略不对称）；
4. 是否加一条「从旧版 `dsh-so-market` 目录自动迁移」的说明——它是真实的迁移成本优势，但会拉长首屏。
# DSH 插件市场面板 — 需求梳理（v3，全部 P1 转 v1，未实现）

> 状态：需求稿，**代码仍未开始**。v3 依用户 2026-11-11 追加指令，把三项 P1 全部并入 v1。
> 目标运行时：DSH `0.2.2-rc.1`，profile `web`，Web GUI `http://127.0.0.1:3080`。
> 数据源：dsh.so 插件索引（`plugins-index.json` + 当日 delta）+ 按需 per-plugin 详情。
> 工作区：`<repo>`

---

## 0. 已锁定的决策

| # | 决策项 | 结论 |
| --- | --- | --- |
| 1 | 身份与入口 | 面板 id / 侧栏 id = **`dsh-market-next`**；文案「插件市场 / Market」；`order: 1`（内置 `plugins`=0 之后、`schedules`=10 之前） |
| 2 | 仓库健康条目 | **默认不隐藏**（2,862 条全展示），但必须叠加**安全风险呈现**：`repoHealth` 徽标 + 风险徽标 + 改名跳转 |
| 3 | 缓存位置 | **`$DSH_HOME/dsh-market-next/`**（理由见 §5.3.1） |
| 4 | 「已安装」范围 | **凡已安装的都管**：`listBundles()` 全量列出，含 `link:` 本地包，按 `removable`/`updatable` 能力逐条给动作 |
| 5 | ~~P1 暂缓~~ → **v3 改为全部进 v1** | ① 启用/禁用开关 ② UI 状态写 URL ③ 详情按需补拉 per-plugin JSON —— **三项都做** |
| — | 能力范围（前轮） | **安装 + 卸载 + 更新管理**（非只读） |
| — | 与既有市场关系（前轮） | **独立侧栏面板，与内置 Plugins/Discover、已装 `dshmarket` 并存**，不占用他人 slot |
| — | 数据新鲜度（前轮） | **全量一次 + 每日 delta 增量同步** |

---

## 1. 背景与约束（已核实的事实）

### 1.1 索引数据（实测于 2026-11-11 22:0x +08:00）

| 资源 | 字节 | 说明 |
| --- | --- | --- |
| `https://cdn.dsh.so/plugins-index.json` | 15,400,729（≈14.7 MiB） | 全量「检索投影」，2.87 万条 |
| `https://cdn.dsh.so/plugins-index.slim.json` | 13,874,654（≈13.2 MiB） | 只省 10%，**无 description，不能做关键词搜索** |
| `https://cdn.dsh.so/plugins-index.delta.json` | 当日增量（stable key） | 变更条目 + removed 列表 |
| `https://cdn.dsh.so/plugins-index.delta.index.json` | 1,518 | 归档清单，当前 1 条（2026-11-10） |
| `https://cdn.dsh.so/plugins-index.delta.2026-11-10.json` | 726,104 | 用户点名的当日增量样本 |

- 全量 header：`generatedAt = 2026-11-10T00:22:34.421Z`，`count = 28,650`。
- CDN 头：`Access-Control-Allow-Origin: *`、`ETag`、`Cache-Control: max-age=300`。

### 1.2 条目字段（投影全集，实际存在）

```
id, alias, name, description(≤300), stars, topics[], install, kind?,
source?, download?, url, verification{level,label}, security{status,riskLevel}, repoHealth?{status,renamedTo}
```

**索引里不存在**（v3 起由 §1.7 的按需详情补上）：`lastVerifiedAt`、`scannedAt`、`security.counts`、`filesScanned`、`forks`、`lastCommitAt`、`capability`、`byDshVersion`。

### 1.3 数据分布（决定筛选器与徽标设计）

| 维度 | 分布 |
| --- | --- |
| 可安装性 | 27,067 条有 `install`；1,583 条 `install=null`（`kind=ecosystem-app`） |
| kind | plugin 22,567 / ecosystem-plugin 4,500 / ecosystem-app 1,583 |
| 验证等级 | L5 22,253、L4 4,013、L3 1,952、L2 312、L1 120 |
| 安全状态 | audited 27,775 / pending 875 |
| 风险 | low 26,250 / medium 1,186 / high 322 / critical 17 / unknown 875 |
| topics | 20 个固定取值 |
| 仓库健康 | deleted 1,805 / renamed 771 / merged 224 / topic-removed 62（**v1 不隐藏**） |
| 空描述 | 2,229 条 |
| 同名不同源 | 1,204 组 → **必须用 `id`/`alias` 作主键** |
| install 命令形态 | 27,067 条**全部**为 `dsh plugin --profile web add <spec>`，5,267 条带版本号 |
| `@deepseek-ai/*` 官方条目 | 仅 1 条（install 为 null） |

### 1.4 delta 机制的关键实测结论（实现约束）

2026-11-10 那份 delta：`since = 2026-11-08 / 28,621`，`now = 2026-11-10 / 28,650`；而当前 CDN 全量身份 = `2026-11-10T00:22:34.421Z / 28,650` = **delta.now**。

规则：

1. `delta.since` 与当前全量**不匹配** → 必须丢弃该 delta、回退全量。对当前缓存套用没有意义。
2. delta 只在「本地缓存的是上一版全量」时有价值 → 缓存的身份三元组（`generatedAt`/`count`/字节 sha256）必须落盘。
3. 归档 delta 是相对某一具体全量的**单步补丁，不是可回放链**；落后超过一版必须重下全量。
4. 常态增量入口是 stable key `plugins-index.delta.json`；dated 文件仅作固定样本/兜底。

### 1.5 合规约束

- 许可 **CC BY-NC 4.0**（自 2026-12-06 起）：必须署名 `dsh.so — DSH Plugin Registry (https://www.dsh.so)`；2026-12-06 之前发布的快照仍为 CC BY 4.0。
- 必须**保留新鲜度标记**（`generatedAt` / `asOf` / `checkedAt`），不得包装成"实时 feed"。
- 非商业目录/索引/文档可列出单条记录并回链；**商业用途**（付费或广告支撑的产品、客户交付物、公开镜像、批量导出、转售）**需事先书面许可 hello@dsh.so**；任何组织的内部评估（含商业组织）免费，属于叠加在 CC BY-NC 4.0 之上的额外许可 → 本面板只在本地个人 profile 内缓存，**不对外暴露索引端点**。
- 面板显示的许可 id **以 feed 自报的 `license.spdx` 为准**（主索引 21 MB 的发布节奏慢于 delta，字节里可能仍是 CC-BY-4.0）；只有 feed 未自报时才回退到当前许可。
- 诚实规则：站点明确声明「扫描与动态审计都是自动化的，不是人工审计」「不是背书」→ 本面板**原样转述**这些限定，不得改写为"已通过安全审计"。

### 1.6 平台能力（已用 inspect / 源码核实）

- Host `ctx.pluginManager`（`@Remote`）：`listBundles`、`listPlugins`、`inspect`、`listVersions`、`updateBundle`、`installBundle`、`removeBundle`、**`setBundleEnabled`**、**`setPluginEnabled`**、`registries`、`waitForInstall`、`cancelInstall`。返回 `ChangeResult { changed, application: applied|restart-required|overridden|failed|cancelled, stage, target, warnings?, pendingBuilds?, error? }`。
- Host `ctx.pluginMarket` 是**另一套格式**（format-1，profile 配的是 `cdn.dsh.so/market/*.json`），**读不了** `plugins-index.json` → 本插件自带抓取/缓存/检索。
- Host `ctx.webServer.register({ kind, path, handler })` 可挂自有 HTTP 端点（`inject: ['webServer']`）。
- Client 槽位：`sidebar.panellist`（list，`id`/`order`/`label`）+ `main`（keyed，`key`）；`ctx.layout.selectPanel(id)`。
- Client 调宿主：`ctx.remote.pluginManager.*`；事件 `ctx.remote.$on('plugin-manager/changed', …)`、`('plugin-manager/install-state', …)`、`('plugin-manager/install-log', …)`、`('plugin-manager/update-state', …)`。shipped 管理页注入清单含 `'remote'`、`'remote.pluginManager'`、`'layout'`。
- 已有 `main` 占用：`conversation`、`plugins`、`schedules`、`session-insights`、`taskisland` → 本插件 key **`dsh-market-next`**，无冲突。

### 1.7 per-plugin 详情端点（v3 新增，已实测）

| 端点 | 状态 | 内容 |
| --- | --- | --- |
| `https://cdn.dsh.so/plugin/<alias>.json` | 200，2.7–7.6 KB | registry（license/status/indexedAt/updatedAt/tags）、verification（`lastVerifiedAt`、**`byDshVersion[]`**）、security（`scannedAt`、`counts{critical,warning,info}`、`filesScanned`）、`install.command`、**`capability.declared/verified`**、health（`stars`、**`forks`**、**`lastCommitAt`**、`repoHealth`）、links |
| `https://www.dsh.so/artifact/<alias>.json` | 200，3.4 KB | 扫描明细：`counts`、`criticalByCategory`、`filesScanned`、`scannedAt`、`findings[]`、`commitSha`/`latestCommitSha`、`badge.state`、`asOf`、`faq[]` |
| `https://www.dsh.so/data/install/<alias>.json` | 200，1.3 KB | 安装验证记录 `installTest{state,level}` |
| `https://www.dsh.so/plugin/<alias>.json` | **404** | 已实测不可用；scoped 包与当前目录只发布在 CDN 路径 |
| 不存在的 alias | **404** | 需显式处理 |

实测要点：

- `Access-Control-Allow-Origin: *`（含带 `Origin` 的请求）→ 浏览器可直连，但**本插件仍走 Host 代理**（理由见 §5.5）。
- 单次延迟 273–772 ms（5 次采样，共 2.33 s）→ 详情需骨架屏，不能阻塞列表。
- 全部 28,650 条 `alias` 均匹配 `^@[^/]+/[^/]+$`，无异常字符；构造 URL 前仍做 `encodeURIComponent(alias)`。
- `Cache-Control: public, max-age=0, must-revalidate` → 站点要求回源校验，本地缓存需带自己的 TTL 语义。

### 1.8 宿主 URL 能力（决定 §3.6 的实现方式，已核实）

- 前端主 bundle（951,974 B）中 `pushState` = **0**、`replaceState` = **0**、`react-router`/`useSearchParams` = **0**。
- layout 客户端（38,872 B）中 `location` = **0**、`history.` = **0**；面板选中为纯内存 store（`panelInfo: { activePanelId: null }`）。

**结论**：宿主没有路由器，也没有任何 URL ↔ UI 状态的约定。刷新页面后回到默认 Conversation 面板，当前面板不会被记住。因此本插件的 URL 状态必须**自持**（§3.6），不能寄望宿主。

---

### 1.9 语言 feed 与双语摘要（2026-11-25 核实）

| 端点 | 状态（2026-11-25 18:0x 实测） | 内容 |
| --- | --- | --- |
| `https://cdn.dsh.so/plugins-index.zh.json` | 200，27,726,389 B，37,068 条，35,401 条带摘要 | 主索引全部字段同值，逐条多 `summary{text,kind,fresh}` |
| `https://cdn.dsh.so/plugins-index.en.json` | 200，27,833,714 B，37,068 条，35,795 条带摘要 | 英文摘要 |

- 官方说明：`https://www.dsh.so/data/plugins-index/` 的「Changed 2026-11-24」；三份文件同一 `generatedAt`（实测 `2026-11-25T01:18:57.130Z`），主索引不受影响。
- 语言 feed 比主索引多约 6 MB（摘要本身）；CDN 边缘 brotli 后真实传输约 6.5 MB，落盘是解码后的 JSON（约 27.7 MB/份）。
- `description` 保持作者原文（关键词检索语义不变）；`summary` 是**该语言的显示文案**，站点要求标注为 AI 生成、不是作者原文。
- 条目没有 `summary` = 该语言没有合格摘要 → 回退 `description`；反过来，作者的 `description` 本身就是该语言时直接用作者原文，不换成摘要（作者原文优先，见 FR-51）。
- 2026-11-25 17:5x 之前这两个文件是 404；「语言 feed 不可用」仍必须按**正常状态**处理：回退主索引、如实上报，不报错，也不让市场不可用，并在下一次刷新 / 面板打开时重试。

## 2. 目标 / 非目标

### 2.1 目标

1. 左侧栏一个市场入口（展开态显文字，折叠态显 tooltip），点击进入独立主面板。
2. 面板内完成 浏览 → 搜索/筛选/排序 → 详情 → **安装 / 卸载 / 更新 / 启用停用** 的闭环。
3. 索引数据 Host 侧抓取与缓存，支持全量 + delta 增量，断网可用缓存并显式标注陈旧。
4. 安装状态与本地 profile 真实对齐，**所有已装 bundle（含 `link:`）纳入管理视图**。
5. 严格转述 dsh.so 的验证、风险、仓库健康、扫描证据与官方限定声明。
6. 面板状态可分享/可刷新还原（URL），详情可深链。

### 2.2 非目标

- 不替换/不侵入内置 Plugins 页与 `dshmarket` 的 slot。
- 不做索引服务端镜像、不对外 API、不批量导出。
- **不预抓**全部 28,650 个 per-plugin JSON（只按需拉当前打开的那一条）。
- 不做用户评分/评论/上传/发布。
- 不做多 profile 切换（只作用于当前 profile）。
- 不做静默安装/静默停用（每次改动都需用户在面板内确认）。

---

## 3. 功能需求

标记：**P0** = v1 必须，**P1** = v1 之后。

### 3.1 入口与导航

- **FR-1 (P0)** `sidebar.panellist` 注册 `id: 'dsh-market-next'`，`order: 1`，`label` 经 `ctx.locale` 动态取。
- **FR-2 (P0)** `main` 注册 `key: 'dsh-market-next'` 的面板组件；面板用 `usePanelInfo` 判断 active。
- **FR-3 (P0)** 市场 / 已安装 两个视图切换；从详情返回列表时保留搜索词、筛选、滚动位置。

### 3.2 列表

- **FR-4 (P0)** 分页列表，每页 50 条，「加载更多」追加；首屏只渲染首屏页。
- **FR-5 (P0)** 卡片显示：标题、alias、单行描述、stars、**插件版本（右对齐在「发布者 · 分类」行末）**、验证等级徽标、风险徽标、`repoHealth` 徽标、topics 标签、安装状态徽标、行内主操作。
- **FR-6 (P0)** **不隐藏** `repoHealth` 条目（决策 2）：
  - `deleted` → 错误色「仓库已删除」+ 详情警告条，`source` 可点但标注可能 404；
  - `renamed` / `merged` → 警告色徽标 + `renamedTo` 可点链接；
  - `topic-removed` → 中性徽标。
  - 风险徽标**始终独立显示**，`repoHealth` 不得覆盖或替代 `security`。
- **FR-7 (P0)** 无描述条目（2,229 条）显示 `—`，不留空白卡片。

### 3.3 搜索与筛选

- **FR-9 (P0)** 关键词搜索（防抖 250ms），匹配 `name`、`alias`、`description`、`topics`；排序 exact alias/name > 前缀 > 词项命中。
- **FR-10 (P0)** 筛选器：验证等级 L1–L5、风险等级 5 类、安全状态 2 类、kind 3 类、topic 20 值（AND）、仓库健康 5 态（**默认全选**）、仅看可安装。
- **FR-11 (P0)** 排序：相关度（有搜索词时默认）、stars↓、名称↑、验证等级↓、风险↑、可更新优先。

### 3.4 安装状态与管理

- **FR-13 (P0)** 加载时调 `pluginManager.listBundles()` **全量**纳入（决策 4）：
  - `availability: 'installation'` → `provided`（DSH 内置，不可卸载）
  - `availability: 'profile'` + 版本一致 → `installed`；版本不符 → `different-version`
  - `update-available` 由 `listVersions` 得出，**仅对已装包按需/单个触发**
  - `link:` 本地包 → 「本地链接」标签，卸载需二次强确认（FR-30）
- **FR-14 (P0)** 对齐键：从 `install` 解析 `<name>@<version>` 取 `name`，与 `BundleInfo.name` 精确比对；**不按 `name` 字段模糊匹配**（1,204 组同名）。
- **FR-15 (P0)** 监听 `plugin-manager/changed` 重算状态，不重拉索引。
- **FR-16 (P0)** 「已安装」视图 = `listBundles()` 全量 ∪ 索引命中；索引里没有的（如 `dshmarket`、`modlens`）照样列出，标「索引未收录」。
- **FR-17 (P0)** 对齐失败时显示「已安装但市场无法管理」及原因，不给安装/卸载按钮。

### 3.5 启用 / 停用（v1 新增）

- **FR-34 (P0)** 「已安装」视图每行提供**启用/停用开关**：
  - bundle 级：`setBundleEnabled(name, enabled)`
  - 行级：`setPluginEnabled(entryId, enabled)`（仅在 bundle 内有多行时展开）
- **FR-35 (P0)** 开关为乐观更新 + 回滚：先切 UI，`ChangeResult` 失败或 `overridden` 时回滚并提示「被更高优先级层覆盖」。
- **FR-36 (P0)** **禁止停用本插件自身**（`@local/dsh-market-next`）与其所在 bundle，拦截并说明「停用后入口会消失，请到 设置 → 插件 操作」。
- **FR-37 (P0)** `restart-required` 时开关保持新状态但标注「重启后生效」，不得显示为已生效。
- **FR-38 (P1)** 停用后 `fiberPhase` 为 `failed` 的行给出诊断文本与「查看原因」。

### 3.6 URL 状态（v1 新增，需自持）

- **FR-39 (P0)** 面板把可分享状态写入 URL hash，命名空间**自持**，形如：
  ```
  #dsh-market-next?view=market&q=quote&level=5&risk=low&kind=plugin&topics=ai,memory&sort=stars&offset=0
  #dsh-market-next/entry?id=<plugin-id>
  ```
  写入用 `history.replaceState`（不产生历史堆栈爆炸），仅在状态实际变化时写。
- **FR-40 (P0)** **启动时读取 hash**：在 `apply()` 内（早于面板挂载）解析 hash；若指向本插件，调用 `ctx.layout.selectPanel('dsh-market-next')` 使面板挂载。这是刷新后能还原的唯一途径——宿主**没有路由器**（§1.8），不会自动恢复面板。
- **FR-41 (P0)** 监听 `popstate` / `hashchange`：浏览器前进后退时同步面板状态（搜索/筛选/详情）。
- **FR-42 (P0)** 离开本面板（切到 Conversation 或其它面板）时**清除**自身 hash 段，不留孤儿参数；不触碰其它插件的 hash 内容。
- **FR-43 (P0)** hash 解析必须容错：未知 key 忽略、非法值回退默认、超长截断，**绝不因 URL 内容抛错**。
- **FR-44 (P1)** hash 里编码 `offset` 时若页码越界，回落到第 0 页并在页脚提示。

### 3.7 详情（含按需补拉，v1 新增）

- **FR-18 (P0)** 详情页基础区（来自索引，无需额外请求）：标题 + **插件版本徽标**、alias、id、完整描述、stars、topics、`verification{level,label}`、`security{status,riskLevel}`、`repoHealth` 警告条与 `renamedTo`、`source`/`download`、`install` 完整命令（可复制）、dsh.so 详情页外链（新发展开、`rel="noopener noreferrer"`）、索引快照 `generatedAt`。
- **FR-19 (P0)** 详情页操作区：安装 / 已安装 / 更新 / 卸载 / 启用停用（按 §4 语义）。
- **FR-20 (P0)** 风险 `high`/`critical`（339 条）或 `repoHealth.status === 'deleted'` 时，安装确认框内强制风险横幅 + 「我了解风险」勾选。
- **FR-45 (P0)** **打开详情时按需拉 `https://cdn.dsh.so/plugin/<alias>.json`**（经 Host 代理，§5.5），补充展示：
  - 安全扫描：`scannedAt`、`counts{critical,warning,info}`、`filesScanned`
  - 兼容性：`verification.lastVerifiedAt`、`byDshVersion[]`（逐 DSH 版本的 level/status/checkedAt，标注哪个是 `current`）。结果列必须按梯级措辞：**L5 → 运行通过、L4 → 安装通过、failed → 未通过、unknown → 未验证**，不得把 L4 与 L5 都写成「验证通过」；L4 用蓝色（accent），不借 L5 的绿色。
  - 仓库健康：`forks`、`lastCommitAt`
  - 能力标签：`capability.declared[]`（标注 `taxonomy` 与 `source`，`verified` 为空时明说「尚未验证 ≠ 无能力」）
  - registry：`license`、`status`、`indexedAt`、`updatedAt`
- **FR-46 (P0)** 详情请求三态：加载中显示骨架；404 显示「该插件在 dsh.so 无详情记录」且不报错；网络失败显示原因 + 重试。
- **FR-47 (P0)** **必须原样转述站点限定**，不得改写为背书：
  - 「扫描与动态审计都是自动化的，不是人工审计」；
  - 「dsh.so 是独立社区注册表，与 DeepSeek AI 无关联、未获其背书」；
  - 静态扫描可能误报/漏报。
  这些文本在详情页固定位置展示，并链到 `https://www.dsh.so/verification/`。
- **FR-48 (P0)** 详情结果缓存见 §5.5；重复打开同一条不重复请求。
- **FR-49 (P1)** 可选补拉 `/artifact/<alias>.json` 展示 `findings[]` 明细列表（v1 只显示 counts 汇总）。
- **FR-56 (P0)** **版本必须显示，且必须注明来源**。索引没有版本字段，版本按可信度依次取自：已安装副本 → 安装 spec → 详情记录里最近实测的插件版本。固定了版本显示 `v1.2.3`（git 的 `#desktop-v0.0.19` 取其中的 semver）；未固定显示「最新版」并说明装的是发布方最新版；带 commit sha 的 git spec 显示「最新版」并在悬停写出 ref，不拿 sha 冒充版本；三者都没有时卡片不显示、详情显示「版本未知」。**不得**把占位符、range 或 dist-tag 渲染成版本号。
- **FR-55 (P0)** **验证结论按「本机运行的 DSH 版本」定档，不按等级字面定档**。dsh.so 的 L1–L5 是逐 DSH 版本测出来的，`L5 · 运行实测` 只对记录里的那个版本成立：
  - Host 在 `/status` 返回运行版本（`dshVersion`，取自实际会被加载的 `@deepseek-ai/dsh` 包，无法解析时为 `null`）。
  - 面板拿 `verification.byDshVersion[]` 与运行版本比对，得五态之一：**本版通过 / 本版未通过 / 历史通过 / 无通过记录 / 未知**；`status: unknown` 的行不参与判定（只说明测过，不说明结果）。
  - **只有「本版通过」写「可放心安装」（绿勾）**。历史通过写「可安装」并用**中性信息样式**（灰蓝 ⓘ）：不得用绿勾（会把「别人验过」读成「已经验过」），也不得用琥珀/「请谨慎安装」（会劝退正常安装，升级后本版未测是常态）；副标题写出最近通过的 dsh 版本与日期，并说明安装前会检查兼容性。本版/最新记录未通过才降级为「本版运行测试未通过」/「最新验证未通过」（红/警告）。L4（只验证了安装）→ 「可安装，运行未验证」，结论条使用与 L4 等级格相同的主色（accent），不得用琥珀或红色。
- **同一发行线等同验证**：记录版本与本机版本仅 prerelease/build 后缀不同（`0.2.2-rc.5` vs `0.2.2`）时，按「本版通过」处理，悬停写明实测的具体构建；数值版本不同（`0.2.2` vs `0.2.3`）仍是历史通过。
  - **未知 ≠ 未测**：拿不到逐版本记录时不补任何版本结论，也不改等级，只显示 dsh.so 原等级并在悬停里注明「未标注适用于哪个 dsh 版本」。
  - **证据优先于聚合等级**：索引的 `level` 是聚合值，会滞后于失败的实测（实例：dsh-amphoreus 索引标 L5，最新记录 dsh 0.2.1-rc.5 为 L4 未通过）。详情页的「安装级别」单元格与安装结论改由**最新一条记录**决定（运行版本有记录时由那条决定），索引值只用于悬停解释差异；失败时该格显示红色 `L4` + 「未通过」，结论降为「最新验证未通过，请谨慎安装」。
  - 详情页版本历史默认选中**运行版本**那一行，「你的版本」只标在这一行；dsh.so 自己的最新版另标「最新测试版」，不得混称「你的版本」。
  - 详情页「安装级别」单元格是页面唯一的等级口径，文字按证据走：本版通过 → 运行通过；**通过但不在本版 → 历史通过（同样绿色，不得写「运行通过」）**；本版/最新记录失败 → 未通过（红）；无记录 → 转述索引标签。**颜色只表示结果（绿=通过、红=未通过），适用范围只由文字表达** —— 不得用琥珀/红色渲染「本版未测」这类正常状态。悬停写明最近通过的版本与日期。
  - 列表页要显示版本结论，索引条目需带与详情文档同形的 `verification.byDshVersion`；Host 已按该字段归一化为 `dshRecords`（缺失为 `null`，不是空数组），索引补齐前列表只显示原等级。

### 3.8 数据刷新

- **FR-24 (P0)** 首次进入：无缓存 → 拉全量并显示进度（"下载 14.7 MB"）；有缓存 → 立即渲染，后台静默校验。
- **FR-25 (P0)** 手动刷新触发 §5.3 的 delta 协商；成功后页脚更新 `generatedAt` 与「刚刚同步」。
- **FR-26 (P0)** 刷新失败保留旧缓存，页头错误条 + 重试，不阻塞浏览。
- **FR-27 (P1)** 缓存超 24h 未更新时页脚标「数据可能过期（N 天前）」。

### 3.9 语言与双语摘要（v1 新增）

- **FR-50 (P0)** 目录类请求必须携带面板当前语言（`lang=zh|en`，缺省 `zh`），Host 据此选 `plugins-index.<lang>.json`。语言偏好存在浏览器里，Host 不得自行猜测。
- **FR-51 (P0)** 取文顺序固定为「作者原文优先」：`description` 写的是面板当前语言时，卡片、列表、作者页与详情一律显示作者原文，不挂 `AI` 标、也不换摘要；只有当作者没写这门语言时，才用该语言 `summary` 补位，并在每处渲染标 `AI`（悬停说明「AI 生成，不是作者原文」）。`description` 原样保留：搜索同时匹配两者；用了摘要时详情页在摘要下方保留「作者原文」一段，只显示原文时不再重复该段。
- **FR-52 (P0)** 语言 feed 不可用时回退主索引：`/status.language = { requested, served: 'canonical', fallback: true }`，设置 → 语言写明「当前语言的 AI 摘要暂未发布，正在显示作者原文」；下一次刷新重试语言 feed，面板打开时若仍是回退状态也补一次刷新（一次面板生命周期一次），成功即自动切回。
- **FR-53 (P0)** 每种 feed 一份缓存（按 URL 分文件）；切换语言丢弃内存索引与 facet 计数；**delta 只对主索引生效**，语言 feed 不拉 delta。
- **FR-54 (P1)** 空串 / 纯空白 / 非字符串的 `summary` 视同没有摘要，不得渲染空行。

---

## 4. 安装 / 卸载 / 更新 / 启停语义

### 4.1 操作映射

| 面板动作 | 宿主调用 | 前置条件 |
| --- | --- | --- |
| 安装 | `pluginManager.installBundle(spec, { registry?, requestId, approvedBuilds? })` | 条目有 `install`；`spec` = 解析出的 `name@version` |
| 卸载 | `pluginManager.removeBundle(name)` | `availability === 'profile'` 且 `removable` |
| 更新 | `pluginManager.updateBundle(name, version, { requestId })` | 已装 + `updatable` + registry 有更新（`link:` 永不更新） |
| 启用/停用 | `setBundleEnabled(name, enabled)` / `setPluginEnabled(entryId, enabled)` | 非本插件自身（FR-36） |
| 查版本 | `listVersions(name)` | 单个、详情页展开时调用 |
| 取消 | `cancelInstall(requestId)` | 安装进行中 |

### 4.2 结果必须如实呈现

- **FR-28 (P0)** `application` 四态：`applied` → 成功并刷新；`restart-required` → **明示需要重启**（列 `restartReason`），不得说"已生效"；`overridden` → 「被更高优先级层覆盖」；`failed`/`cancelled` → 显示 `error.code` + `diagnostic` + 重试。
- **FR-29 (P0)** `pendingBuilds` 非空 → **先**弹确认框列出脚本名，用户明确勾选后才以 `approvedBuilds` 重试；**默认不自动批准**。
- **FR-30 (P0)** 卸载 `link:` 本地包需二次强确认，写明包名与 `link:` 目标路径（会改动开发目录的 profile 依赖）。
- **FR-31 (P0)** 卸载/停用目标等于**本插件自身** → 拦截并引导到「设置 → 插件」。
- **FR-32 (P0)** 安装中显示进度（`install-state`/`install-log`）并可取消；同一 requestId 不重复发起。

### 4.3 安装前确认信息

- **FR-33 (P0)** 确认框展示：标题、alias、目标版本、source、验证等级、风险等级、`repoHealth` 状态、install spec、registry（若有）、**第三方信任声明与「非人工审计」限定**、`ecosystem-app` 的「无安装命令」说明（1,583 条只给 source/download）。

---

## 5. 架构与数据契约

### 5.1 两半分工

```
Host 半 (index.js)                          Client 半 (client.js)
├─ 抓取 CDN 全量 / delta                     ├─ sidebar.panellist 入口 (id: dsh-market-next, order 1)
├─ 校验 + 落盘缓存 (身份三元组)               ├─ main[key=dsh-market-next] 面板
├─ 内存索引 (Map by id) + 检索/筛选/排序      ├─ 市场 / 已安装 / 详情 三视图
├─ 详情代理 + 磁盘缓存                       ├─ URL hash 状态自持 (apply 内 selectPanel)
├─ webServer 自建端点                        ├─ ctx.remote.pluginManager 做安装/卸载/更新/启停
└─ 失败降级为旧缓存                          └─ ctx.locale 文案 + 主题 token 样式
```

- 索引数据**只经 Host**：面板不直接 fetch 14.7 MB。
- 安装管理等**走 Client 的 `ctx.remote.pluginManager`**（shipped 管理页已如此用）。
- **详情也走 Host 代理**（§5.5），理由：能落盘缓存、避免依赖远端 CORS 演进、与索引共用一套错误处理。

### 5.2 Host 端点

```
GET  /dsh-market-next/api/status?lang=zh|en   → { cachedAt, generatedAt, count, identity, stale, error?, language{requested,served,fallback,url} }
GET  /dsh-market-next/api/search?q&level&risk&status&kind&topics&health&installable&sort&offset&limit&lang=zh|en
GET  /dsh-market-next/api/entry?id=&lang=zh|en
GET  /dsh-market-next/api/detail?alias=<alias>&refresh=0|1   → 代理 cdn.dsh.so/plugin/<alias>.json
POST /dsh-market-next/api/refresh?lang=zh|en  → { ok, mode: 'delta'|'full', counts, generatedAt, language }
```

规则：GET 只读；POST 同源校验（`Origin` host === `Host`）；`cache-control: no-store`；body 上限 64 KiB；错误统一 `{ ok:false, error, code? }`；风格对齐 `session-insights` 的 `webServer.register` 用法。

### 5.3 缓存与增量协商

**5.3.1 位置 → `$DSH_HOME/dsh-market-next/`**

1. **数据集与 profile 无关**：同一份 CDN feed 面向所有 profile，放 profile 目录会每个 profile 各存 14.7 MB。
2. **profile 重建不丢**：`package.json`/`node_modules` 在安装失败回滚或 profile 重装时会被改写，`$DSH_HOME` 不受影响。
3. **与既有实践一致**：`session-insights` 用 `$DSH_HOME/session-insights/`。
4. **按 URL 分文件**：文件名取 URL 的 sha256 前 16 位（`dsh-plugin-finder` 做法），改 URL 不串数据。
5. **旧目录迁移**：升级时若存在旧身份目录 `$DSH_HOME/dsh-so-market/` 且新目录不存在，Host 在注册路由前一次性原子重命名，保留索引、详情缓存与待上报队列。

```
$DSH_HOME/dsh-market-next/
  <urlHash>.index.json         全量条目（内部投影）
  <urlHash>.identity.json      { generatedAt, count, sha256, savedAt, url }
  details/<sha256(alias)>.json { fetchedAt, payload }
```

**5.3.2 刷新算法**

```
1. GET delta (stable key)                    // since / now / plugins / removed
2. if delta.kind === 'plugins-index-delta' && schemaVersion ∈ {1, 2}
      && delta.since.{generatedAt,count,sha256} 全等于本地 identity:
       按 id 覆盖/插入 delta.plugins，按 removed 删除
       assert 条目数 === delta.now.count
       原子写盘；identity := delta.now
   else:
       GET full；校验 schema + count；整体替换；identity := full.identity
3. 任一环节失败 → 保留旧缓存，返回 error，**不半写**
```

delta 从 2026-12 起发布 `schemaVersion: 2`（多了 `generated`、`counts`、`npmDownloads`、`delta`/`full` 源地址等发布元数据），补丁契约与 v1 相同（`since`/`now`/`plugins`/`removed`），因此 v1、v2 都接受；未知版本仍回退全量，不猜字段语义。

语言 feed 与主索引各占一份 `<urlHash>`（同一套文件布局）；identity 里额外记录 `url` / `language` / `fallback`，回退期间主索引的 ETag 也从它读取，保证条件请求仍然免下载。语言 feed 只走条件请求，**不套 delta**（delta 的身份是主索引的 sha256，条目也不带 `summary`）。语言 feed 成功写入缓存后，冗余的主索引缓存文件被删除（三份约 77 MB → 两份约 55 MB，单语言约 28 MB）；主索引缺失时按需重下，只影响回退那一次。

- **NFR-1** 磁盘上任何时刻都是「完整可用」的一份缓存（临时文件 + rename 原子写）。
- **NFR-2** `kind` 不符 / `count` 不符 / 解析失败 → 判无效，回退全量。

### 5.4 内存模型

- 主键 `id`；`alias`、`name` 建二级索引（仅用于搜索，**不用于唯一性**）。
- 派生字段：`riskRank`、`levelNum`、`installable`、`baseName`、`specVersion`、`healthStatus`、`searchText`（预拼小写）。
- 28,650 条 → 预计常驻 40–80 MB；首次查询时构建，空闲 10 分钟可释放并可重建。

### 5.5 详情缓存策略（v1 新增）

- 代理请求：Host 用 Node `fetch` 拉 `https://cdn.dsh.so/plugin/<encodeURIComponent(alias)>.json`。
- 缓存：`details/<sha256(alias)>.json`，TTL **24h**；`refresh=1` 绕过并覆盖。
- **缓存优先（stale-while-revalidate）**：24h 内直接回磁盘副本，不发网络请求；超过 24h 仍**先回缓存**并在响应里带 `stale: true`，同时后台发起一次刷新（与 in-flight 合并）。客户端先渲染缓存，收到 `stale` 后再发一次 `refresh=1` 取回新副本并替换，读者不会为刷新等待。
- **面板内存副本**：客户端按 alias 记住最近一次文档（上限 120 条，LRU），重开同一插件先立即绘制，再等 Host 的答复覆盖。
- 边界：详情缓存最多 **500** 条，超出按 `fetchedAt` 淘汰最旧（LRU 近似）。
- 失败：**不缓存**错误；404 单独记为 `not-found`（缓存 1h，避免反复打点），UI 显示「无详情记录」。
- 404 与网络错误必须区分：前者不是故障。
- 并发：同一 alias 的并发请求合并为一次（in-flight map）。

---

## 6. UI 规格

- 面板外层 `.dsh-market-next` 作用域样式（构建时 CSS scope，参考 `task-island` 的 esbuild + scope 方案）；只引用 `--dsw-alias-*` token，不写死颜色。
- 布局：工具条（搜索 / 筛选 / 排序 / 刷新）→ 分页卡片列表 → 页脚（统计 + 新鲜度 + 署名）；顶部：**市场 / 已安装**。
- 徽标体系（四类，互不覆盖）：
  - 验证等级：中性色，直接转述 label；
  - 风险：`critical/high` → `--dsw-alias-state-error-primary`，`medium` → `--dsw-alias-state-warn-primary`，`low` → `--dsw-alias-state-success-primary`，`unknown` → `--dsw-alias-state-idle-primary`；
  - 仓库健康：`deleted` 错误色，`renamed`/`merged` 警告色，`topic-removed` 中性；
  - 安装状态：`installed` 成功色、`update-available` 品牌色、`provided` 中性、`本地链接` 中性虚线框。
- 详情页分区块：基础信息 → 安全扫描（骨架/数据/无记录）→ 兼容性（逐 DSH 版本表）→ 能力标签 → 站点限定声明 → 操作区。
- 列表行高与间距参照内置 Plugins 页；不 require `@deepseek-ai/*` React 包；不读他人 DOM/CSS。
- 文案经 `ctx.locale`（自建 namespace，至少 zh / en）。
- 空描述 2,229 条统一 `—`，不撑高卡片。

---

## 7. 非功能需求

| 项 | 要求 |
| --- | --- |
| 首屏 | 有缓存 < 300ms 可交互；无缓存显示下载进度，不假死 |
| 搜索延迟 | 28,650 条单次查询 < 50ms（Host 计时，超时降级前缀匹配） |
| 详情延迟 | 首字节 ≤ 1.5s（实测 273–772ms）；> 1.5s 显示骨架不报错 |
| 内存 | 常驻索引 < 120 MB；详情缓存 ≤ 500 条；面板关闭后不增长 |
| 网络 | 每次刷新 ≤1 次 delta（≤1 MB）；身份不符才 1 次全量；详情仅按需单条 |
| URL | hash 解析零异常；不覆盖他人 hash 段；离开即清理 |
| 安全 | POST 同源校验；远端数据只作文本渲染（不解析 HTML/Markdown）；外链 `rel="noopener noreferrer"`；**不把远端文本当指令** |
| 可观测 | `ctx.logger` 记录抓取耗时/字节/结果码/分支；页脚显示新鲜度 |
| 合规 | 页脚固定署名 + `generatedAt`；详情页固定展示「非人工审计」「非官方背书」限定；不对外暴露索引端点 |
| 卸载干净 | `ctx.effect` 释放路由、定时器、内存索引、popstate 监听、hash 清理；缓存目录**不删** |

---

## 8. 验收标准（v1，共 18 条）

1. 左侧栏出现「插件市场」（order 1，紧邻内置 Plugins）；折叠态有 tooltip；点击进入无 `slot entry crashed`。
2. 首次打开完成全量下载（含进度）并渲染列表；第二次秒开读 `$DSH_HOME/dsh-market-next/`。
3. 搜索 `quote` + 筛选 `L5 + low + 可安装`，结果与手工核对一致。
4. **仓库健康条目可见**：`deleted` 条目有徽标与详情警告条；风险徽标与健康徽标**同时存在**且互不覆盖。
5. 刷新走 delta 协商并按规则回退全量，`count`/`generatedAt` 正确，日志能看到分支。
6. 安装 `dsh-quote-annotate` 成功；构造 `restart-required` 场景有明确「需重启」提示。
7. 卸载同一插件成功；卸载自身被拦截；卸载 `link:` 包有二次强确认并写明路径。
8. 「已安装」列出 `listBundles()` 全量，含 `dshmarket`/`modlens` 等索引未收录项与 `link:` 包，标注正确。
9. **启用/停用开关**对某个 bundle 生效；`overridden` 场景回滚并提示；尝试停用本插件被拦截。
10. **URL 深链**：打开 `#dsh-market-next?q=quote` 并刷新，面板自动挂载且搜索词还原（验证 §1.8 的自持方案有效）。
11. **URL 前进后退**：在 `quote` → 清空搜索 之间按浏览器后退，状态正确回退。
12. 离开面板后 hash 被清理，不影响其它插件 hash。
13. **详情补拉**：打开一条详情，展示扫描计数、`filesScanned`、`scannedAt`、`byDshVersion` 表、`forks`、`lastCommitAt`、`capability`。
14. 打开一个**无详情记录**的条目显示「无详情记录」而非报错；断网时详情显示原因 + 重试。
15. 详情页固定展示「自动化非人工审计」与「非官方背书」限定 + `verification` 链接。
16. 卸载本插件后 `sidebar.panellist`、`main`、popstate 监听与 hash 全部清理，无残留。
17. **双语摘要**：切换语言后目录、卡片、精选、作者页与详情都换成该语言的摘要并带 `AI` 标；语言 feed 404 时回退主索引、页面不报错，`/status.language.fallback` 为 `true`；语言 feed 上线后下一次刷新自动切回（无需重启或升级）。
18. **每周推荐跟随 dsh.so**：首屏推荐区（UI 名为「每周推荐」）取 dsh.so 发布的编辑精选数据 `https://cdn.dsh.so/data/editor-picks.json`（CC BY-NC 4.0，与首页 rail 同一份人工清单；一份 JSON 带 `reason.zh`/`reason.en`）。数据本身只是策展：不带验证等级、风险与安装命令，所以**可安装的插件 + L5 运行已验证 + 低风险**三条一律对索引核；卡片仍带「编辑推荐」标与编辑原话理由；**首屏推荐区 3 等列、5 张卡**——深色主推卡跨 2 行占左列，右侧 2 列各 2 张副推卡；卡片宽度不足时优先舍弃更新时间与下载数；容器宽度 ≤900px 回退为通栏主推 + 2×2，≤620px 单列；`/featured` 不接受任何过滤参数，`seed` 只换顺序不换集合、同 seed 可复现；上游 404/超时/非 JSON/条目为空时先给磁盘缓存（过期也先给、后台再刷新），首次运行才退到内置快照，首屏不为空。

---

## 9. 风险登记

| 风险 | 影响 | 处置 |
| --- | --- | --- |
| 索引 14.7 MB / 2.87 万条 | 首开慢、内存高 | Host 缓存 + 分页 + 惰性构建；不用 slim（省 10% 丢搜索） |
| `install` 全是 `--profile web` | 别的 profile 不适用 | 解析包名+版本交 `installBundle`，**不执行命令串** |
| 1,204 组同名条目 | 装错对象 | 以 `id`/`alias` 为键；安装一律 `name@version` |
| 2,862 条仓库健康异常可见 | 用户装到死链 | 四态徽标 + 详情警告条 + `deleted` 强制风险确认 |
| 高风险 339 条 | 安全 | 强制风险确认 + 错误色徽标 + 非人工审计声明 |
| **宿无路由器** | URL 深链刷新后不还原 | `apply()` 内读 hash + `selectPanel`（FR-40）；验收 10/11 专门覆盖 |
| **hash 与其它插件冲突** | 相互覆盖 | 单命名空间段 `#dsh-market-next...`；离开即清理；只增删自己的段 |
| **详情 28,650 次潜在请求** | 被站点限流 | 只拉当前打开的一条 + 24h 缓存 + 500 条上限 + in-flight 合并 |
| 详情 404 | 误判为故障 | 区分 `not-found` 与网络错误；404 缓存 1h |
| `pendingBuilds` 需人工批准 | 静默失败 | 确认框 + 显式 `approvedBuilds` |
| HMR/重启语义 | 假成功 | 严格按 `application` 呈现 |
| `link:` 包被误删 | 毁开发环境 | 二次强确认 + 显示 link 路径 |
| delta 身份易被忽略 | 缓存错乱 | 三方 sha256 校验 + 失败回退全量 + 原子写 |
| 停用自身 | 入口消失无法恢复 | FR-36 拦截 + 引导到设置页 |
| 与 `dshmarket` 并存 | 用户困惑 | 入口文案区分；不接管其 slot |
| CC BY-NC 4.0 | 合规 | 署名 + 保留新鲜度；非商业用途，商业需书面许可；不对外暴露端点 |
| 语言 feed 未上线 / AI 摘要质量 | 显示作者原文或 AI 文案 | 回退主索引 + 每处 `AI` 标 + 详情保留作者原文 |
| 两种语言各存一份缓存 | 磁盘增长（每份约 20 MB） | 按 URL 分文件、原子写；语言 feed 比主索引小（约 6.5 MB 传输） |

---

## 10. 剩余待确认（1 项，不阻塞 M1）

**包名**：建议 `@local/dsh-market-next`（与侧栏 id 一致）。默认按此开工。

---

## 11. 里程碑

| 阶段 | 内容 | 产出 |
| --- | --- | --- |
| M1 | 包骨架（`package.json` / `cordis.patch.yml` / `index.js` / `client.js` 构建链 / 图标 / locale） | 可装入、空面板可见 |
| M2 | Host 抓取 + 缓存 + delta 协商 + `status`/`search`/`entry`/`refresh` + **`detail` 代理与缓存** | `curl` 可验证 |
| M3 | 列表 + 搜索 + 筛选 + 排序 + 详情（含按需补拉与站点限定） | 只读闭环 |
| M4 | 安装 / 卸载 / 更新 / **启停** + 确认框 + 结果呈现 + 已安装视图 | 管理闭环 |
| M5 | **URL hash 自持**（写/读/前进后退/清理）+ 校验脚本 + 浏览器实测 + 署名 | 验收 18 条逐项勾选 |

---

*本文档只描述需求，不含实现代码。*

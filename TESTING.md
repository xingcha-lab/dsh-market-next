# DSH.so 插件市场 · 测试计划、测试用例与验证系统

版本：0.2.8  
包名：dsh-market-next  
适用运行时：DSH Web 0.2.2-rc.5（Host + Client）  
文档状态：可执行基线

## 1. 测试目标

在每次功能提交和发版前，证明以下四件事：

1. **能安装**：数据、安装目标、预检、安装队列、官方管理器、构建脚本审批、装后探针形成闭环。
2. **能打开**：侧栏入口、Plugins 标签、五个目的地、详情、作者页、设置两个面都能到达并回退。
3. **能看懂**：中英文文案完整，收藏、榜单、安装状态等术语一致，空状态和错误状态不误导。
4. **不越权**：不绕过官方 installBundle，不执行远端文本，不修改别人的 hash，不伪造数据。

## 2. 范围

### 覆盖

- Host：索引抓取、缓存、delta、检索、排序、榜单、精选、详情代理、依赖读取、预检、装后探针、刷新、自动检查。
- Client：侧栏入口、主面板、搜索/筛选、卡片、精选、榜单、详情、作者页、已安装/已停用、更新、收藏、设置、顶栏语言/主题、关于。
- 安装链路：npm-first、jsDelivr 同包确认、GitHub 多通道自动加速、官方安装器、pendingBuilds 审批、失败回滚、装后探针、安装队列持久化。
- 非功能：深色/浅色、响应式、焦点与 aria、长文本、空数据、网络失败、构建体积。
- 合规：UTM、数据署名、CC BY-NC 4.0（含 feed 自报 id 优先于当前常量、旧快照仍显示 CC BY 4.0）、同源刷新、不提供远端索引端点。

### 不覆盖

- DSH 官方插件管理器自身的行为实现；本计划只验证市场是否正确调用和呈现它。
- dsh.so 服务端的发布审核、排序权重生成和 CDN 可用性。
- 操作系统原生目录选择器、DSH 桌面壳、第三方插件自身的运行逻辑。
- 真实付费/账号体系；本项目没有账号体系。

## 3. 测试环境

| 项 | 基线 |
| --- | --- |
| 操作系统 | Windows 11 x64 |
| Node | DSH 自带的 22.x |
| DSH | 0.2.2-rc.5，web profile |
| 浏览器 | Chrome / Edge 最新稳定版 |
| 视口 | 1432×975、1024×768、720×900 |
| 数据 | 已缓存索引 + 离线 fixture；live 用例另开 |
| 安装 | 只使用测试 profile；不得在个人主 profile 做破坏性用例 |

测试数据分三类：

- **fixture**：scripts/../.scratch/preview/data.json，确定性 UI/逻辑。
- **live cache**：本机 DSH Host 的缓存索引，只读查询。
- **live install target**：公开 npm 包或公开 GitHub 仓库；禁止使用私有源。

## 4. 质量门槛

### 准入

- 依赖已安装，client.js 可构建。
- 数据库字段与 API 类型已更新。
- 没有已知 P0 缺陷。

### 准出

- node scripts/validate.mjs 全部 15 个 stage 通过。
- 195 项 client、123 项 host 测试全部通过（以当前基线为准，新增用例只增不减）。
- 发版前额外执行 node scripts/validate.mjs --live，7 个 live API contract 全部通过。
- 手工 UI 用例按第 7 节完成，P0/P1 缺陷清零。
- 深色、浅色各截一张全页图存档；1024/720 各检查一次。

## 5. 测试分层

| 层 | 名称 | 内容 | 执行 |
| --- | --- | --- | --- |
| V0 | 静态与构建 | tsc、bundle build、CSS token、设计规则 | validate.mjs |
| V1 | 单元/集成 | client checks、host checks | validate.mjs |
| V2 | 契约 | bundle/source 结构断言 | validate.mjs |
| V3 | Live API | status/search/featured/rank/dependencies/preflight/probe | validate --live |
| V4 | UI 手工 | 布局、主题、交互、语言、关于 | 浏览器 |
| V5 | 发布回归 | 安装/卸载/更新/审批/探针 | 测试 profile |

## 6. 验证系统设计

### 6.1 结构

    scripts/validate.mjs
      preflight: Node、TypeScript、依赖存在
      stage: typecheck
      stage: build
      stage: unit-client
      stage: unit-host
      stage: static-css
      stage: static-design
      stage: bundle-badges / bundle-infinite
      stage: source-rank-ux / featured / health / quality / sort / toolbar / topic
      optional stage: live-api

每个 stage 是一次可超时的子进程；stdout/stderr 各保留最后 4 KB；失败不会中断后续 stage，方便一次拿到完整问题面。

### 6.2 命令

    node scripts/validate.mjs
    node scripts/validate.mjs --live
    node scripts/validate.mjs --skip-build
    node scripts/validate.mjs --only=unit-client,static-css
    node scripts/validate.mjs --json
    node scripts/validate.mjs --base=http://127.0.0.1:3080

npm 快捷入口：

    npm run validate
    npm run validate:live
    npm test

### 6.3 报告

写入 .scratch/validation/report.json：

    {
      "schema": 1,
      "ok": true,
      "environment": { "node": "v22.x", "platform": "win32", "arch": "x64" },
      "summary": { "total": 15, "passed": 15, "failed": 0 },
      "stages": [
        { "id": "unit-client", "status": "pass", "durationMs": 390, "code": 0 }
      ]
    }

退出码：

- 0：全部通过
- 1：至少一个 stage 失败
- 2：环境缺少依赖

### 6.4 Live API 契约

--live 依次验证：

1. /status：cached 为布尔、count 为数字。
2. /search?level=5&kind=plugin：条目全部 level=5、kind=plugin。
3. /featured：返回数组；每条 `kind=plugin`、`level=5`、`riskLevel=low`，带 `editorial.reason` 与 `editorial.rank`，`seed=0` 顺序即 dsh.so 编辑清单顺序。
4. /rank?board=all：boards 首项为 stars；每行 `riskLevel=low`（榜单只收录低风险的插件，不按验证等级过滤）。
5. /dependencies：dependencies 与 entries 都是数组。
6. /preflight?spec=@liustack/modlens：compatibility.state 存在。
7. /probe-install?name=@liustack/modlens：installed 为布尔。

### 6.5 扩展方式

新增一个自动化用例：

1. 在 scripts/ 写一个退出码 0/非 0 的检查脚本。
2. 在 validate.mjs 的 commands 和 stages 增加一行。
3. 在本文第 7 节登记用例 ID 与预期。
4. 在 CI 或发版清单里保留该 stage。

## 7. 测试用例

### 7.1 构建与静态（BLD）

| ID | 场景 | 步骤 | 预期 | 自动化 |
| --- | --- | --- | --- | --- |
| BLD-01 | TypeScript | validate typecheck | 0 错误 | typecheck |
| BLD-02 | 生产构建 | validate build | client.js 生成 | build |
| BLD-03 | 颜色 token | validate static-css | 无越界颜色 | static-css |
| BLD-04 | 设计规则 | validate static-design | 通过 | static-design |
| BLD-05 | 包名 | 读取 package.json | dsh-market-next | manual |
| BLD-06 | UTM | 检查 links.ts | xingcha-lab@dsh-market-next | source |

### 7.2 数据与检索（QRY）

| ID | 场景 | 步骤 | 预期 | 自动化 |
| --- | --- | --- | --- | --- |
| QRY-01 | 默认筛选 | 打开发现页 | 只请求 level=5、kind=plugin | client |
| QRY-02 | L4 隐藏 | 默认列表 | 无 L4 卡片 | client |
| QRY-03 | 生态隐藏 | 默认列表 | 无生态条目 | client |
| QRY-04 | 手动打开 L4 | 漏斗选择 L4+ | L4 条目出现 | manual |
| QRY-05 | 搜索 | 输入插件名/作者 | 结果相关，空结果有空状态 | manual |
| QRY-06 | 分类 | 点击能力分类 | 计数与筛选一致 | manual |
| QRY-07 | 排序 | 切换五种排序 | 顺序变化且 URL 保留 | manual |
| QRY-08 | 分页 | 滚动到底 | 自动加载下一页，不重复 | manual |
| QRY-09 | 空筛选 | 清空全部筛选 | 返回全量 | manual |
| QRY-10 | 错误 | Host 停止 | 显示失败与重试，不白屏 | manual |

### 7.3 榜单（RNK）

| ID | 场景 | 步骤 | 预期 | 自动化 |
| --- | --- | --- | --- | --- |
| RNK-01 | 榜单顺序 | 打开榜单 | 全部、Star 总榜、Star 周榜、Npm 总榜、Npm 周榜、新上架榜、活跃榜 | client |
| RNK-02 | 行号 | 切换各榜 | 从 1 开始 | manual |
| RNK-03 | 头像 | 打开榜单 | 按顺序取 GitHub owner：`source` 仓库 → `github:` 安装串 → 作用域包名，失败回退首字母 | manual |
| RNK-04 | 切换不闪 | 快速切换榜单 | 旧行保留到新页返回 | source-rank-ux |
| RNK-05 | 分页 | 滚到底 | 200 条上限内继续加载 | live |
| RNK-06 | npm 总量 | npm 总榜 | 显示累计下载或桶 | manual |
| RNK-07 | 收录门槛 | 逐个切换榜单 | 只出现低风险的插件（L3/L4 的低风险条目也在，中高风险不在）；门槛后的空榜显示说明而不是错误 | source-rank-ux |

### 7.4 每周推荐（FEA）

| ID | 场景 | 步骤 | 预期 | 自动化 |
| --- | --- | --- | --- | --- |
| FEA-01 | 主推卡 | 打开发现 | 3 列 5 卡：主推卡跨 2 行占左列，右侧 2 列 × 2 行共 4 张副推卡（顶部小标签为「每周推荐 · 分类」） | manual |
| FEA-02 | 换一换 | 点击右上角 | 重新取 seed，五张卡只在编辑精选数据清单内换顺序，不跳转 | manual |
| FEA-03 | 不与网格重复 | 对比每周推荐与首屏 | 无重复 | source-featured |
| FEA-04 | 分类联动 | 选择分类 | 每周推荐跟随分类，空分类隐藏 | manual |
| FEA-05 | 数据源 | `node scripts/check-featured.mjs` | 0 号 seed 的整表顺序与 `cdn.dsh.so/data/editor-picks.json` 一致，理由为编辑原话 | check-featured |
| FEA-06 | 三道门 | 同上，逐条审计 | 只出现 `kind=plugin` + `level=5` + `riskLevel=low` + 可安装 + 健康；生态应用与 L3/L4 条目被剔除 | check-featured / source-featured |
| FEA-07 | 降级 | 断网后重启宿主 | 先用最近一次列表（1 小时内读缓存；超过 1 小时也先给旧列表、后台再抓；宿主启动时预取会重验一次），抓不到才退到内置快照，首屏不为空 | editorial picks（host 用例） |

### 7.5 详情与作者（DET/AUT）

| ID | 场景 | 步骤 | 预期 | 自动化 |
| --- | --- | --- | --- | --- |
| DET-01 | 打开/关闭 | 点卡片/关闭 | 覆盖层打开、关闭，hash 同步 | manual |
| DET-02 | 验证历史 | 展开版本下拉 | 只列 passed/failed，当前行标记 | manual |
| DET-03 | 点外部关闭 | 展开后点正文 | 下拉关闭 | manual |
| DET-04 | 作者入口 | 点作者 | 打开作者页，返回恢复来源 | manual |
| DET-05 | 按下后滑开 | 在关闭按钮上按下，指针移到头部或正文再松开 | 仍然关闭详情，hash 回到列表 | manual |
| DET-06 | Escape 分层 | 详情按 Escape；展开版本下拉后再连按两次 | 无弹层时一次关详情；下拉展开时第一次只关下拉、详情不动，第二次才关详情；确认弹窗在时只关弹窗 | manual |
| AUT-01 | 作者聚合 | 打开作者页 | 插件数/Star/下载/L4+ 正确 | manual |
| AUT-02 | 作者筛选 | 全部/普通/生态 | 结果与计数一致 | manual |

### 7.6 安装（INS）

| ID | 场景 | 步骤 | 预期 | 自动化 |
| --- | --- | --- | --- | --- |
| INS-01 | npm 优先 | 安装有 npm 的 GitHub spec | 走 npm，不 clone | host |
| INS-02 | jsDelivr 同包 | 仓库 manifest/npm 元数据不一致 | 拒绝 npm，走 Git | host |
| INS-03 | 自动加速顺序 | 默认设置（GitHub 加速已开） | ghproxy→gh-proxy→ghfast→直连 | host |
| INS-04 | 预检兼容 | 已知 engines 不满足 | 警告但允许继续 | client/manual |
| INS-05 | no-bundle | 生态条目 | 警告，按钮可点击，官方拒绝并回滚 | manual |
| INS-06 | 构建脚本 | dsh-browser 等 | pendingBuilds 弹窗立即出现，批准后重试 | manual |
| INS-07 | 装后探针 | 安装成功 | 检查包、patch、main、bundle 列表 | host/manual |
| INS-08 | 普通依赖 | link/registry 依赖 | 只显示已有依赖，不伪造安装 | manual |
| INS-09 | 取消 | 进行中取消 | 状态 cancelled，队列保留 | manual |
| INS-10 | 失败回滚 | 制造 fetch 404 | 官方回滚，提示原因 | manual |
| INS-11 | 已安装 | 已装插件 | 显示已安装，不重复安装 | manual |
| INS-12 | 更新 | 有 registry 更新 | 显示更新，确认后替换 | manual |
| INS-13 | 热应用 | 在 DSH 0.2.3 的 web profile 里装一个 bundle（`include:hmr` 为 active） | 结果为 `applied`，不重启即生效；新面板随 Web 图热加载，最多刷新一次页面；返回 `restart-required` 时才提示重启并给出 `restartReason` | host/manual |

### 7.7 安装队列（QUE）

| ID | 场景 | 步骤 | 预期 | 自动化 |
| --- | --- | --- | --- | --- |
| QUE-01 | 关闭进度 | 安装中按 X / Esc / 点遮罩 | 只是收起面板，安装继续，顶部仍显示安装中，可点开重开 | client |
| QUE-02 | 后台运行按钮 | 安装中点「后台运行」 | 与关闭等价：面板收起、任务继续、队列保留 | manual |
| QUE-03 | 切换侧栏 | 安装中切换目的地 | 队列状态保留 | manual |
| QUE-04 | 离开面板 | 安装中切到 DSH 其它页面 | 市场面板卸载后窗口右上角出现 dock，显示同一队列；点它回到市场并打开进度 | manual |
| QUE-05 | 并发 | 同时安装两个 | 各自日志、取消互不串；运行中的排在最前 | manual |
| QUE-06 | 完成后移除 | 关闭已完成任务 | 队列减少 | client |
| QUE-07 | 页面刷新 | 刷新页面 | Host 继续，实时日志无法恢复 | manual |
| QUE-08 | 批量安装 | 分享清单点安装 | 一条任务里逐条装：显示「当前包名 3/7」与进度轨；某条失败继续其余并汇总原因；队列只有一条 | manual |
| QUE-09 | 批量取消 | 批量安装中取消 | 当前条结束后停止，剩余不装，状态 cancelled | manual |

### 7.8 界面与主题（UI）

| ID | 场景 | 步骤 | 预期 | 自动化 |
| --- | --- | --- | --- | --- |
| UI-01 | 网格列数 | 默认打开面板；再同时收起 DSH 侧边栏与插件 rail | 默认 3 列；两个侧栏收起后 4 列（内容区 ≥1500）；任一展开回到 3 列；<900 两列；不出现第 5 列 | manual |
| UI-02 | 1024/720 | 缩窄窗口 | 2/1 列，移动导航 | manual |
| UI-03 | 深浅主题 | 连点顶栏主题按钮 | 跟随系统 → 亮色 → 暗色 → 跟随系统；只换面板 token、不动 DSH 外壳；刷新后保持；亮色钉在暗 Host 上仍为亮色 | manual |
| UI-04 | LOGO | 深色 | 浅底深字；浅色深底浅字 | manual |
| UI-05 | 收藏图标 | 侧栏 | 红色实心红心 | manual |
| UI-06 | 插件图标 | 卡片/榜单 | 头像加载前显示首字母 | manual |
| UI-07 | 字体/长文本 | 超长名称 | 截断/换行，不溢出 | manual |
| UI-08 | 侧栏入口 | 底部 | 设置/用户名上方「插件市场」 | manual |
| UI-09 | Plugins 标签 | Plugins 页 | 显示「插件市场」 | manual |
| UI-10 | 状态徽标 | 等级/风险/健康 | 颜色不互相覆盖 | manual |
| UI-11 | 语言切换 | 点顶栏语言按钮 | 中文 ⇄ English 立即切换并记住；设置页不再有语言标签卡 | manual |
| UI-12 | 点 Star 入口 | 点顶栏最右「点个 Star」 | 新窗口打开 GitHub 仓库，不弹窗；≤720px 收成 36px 星标图标 | manual |

### 7.9 已安装/已停用（INS-V）

| ID | 场景 | 步骤 | 预期 | 自动化 |
| --- | --- | --- | --- | --- |
| IV-01 | 双标签 | 打开已安装 | 已安装/已停用分开 | manual |
| IV-02 | 社区优先 | 两个标签 | 社区在官方前 | manual |
| IV-03 | 官方识别 | @deepseek-ai/ 包 | 即使 official=false 也归官方 | client |
| IV-04 | 普通依赖 | 已有依赖 | 只在已安装标签，单独分组 | manual |
| IV-05 | 搜索 | 切换标签 | 搜索条件保留 | manual |
| IV-06 | 空状态 | 无停用 | 显示对应空状态 | manual |

### 7.10 设置、顶栏语言与关于（SET/LNG）

| ID | 场景 | 步骤 | 预期 | 自动化 |
| --- | --- | --- | --- | --- |
| SET-01 | 两个标签 | 打开设置 | 下载与网络/关于 | manual |
| SET-02 | 网络保存 | 修改镜像并保存 | 写入浏览器设置，立即生效 | manual |
| SET-03 | 测试连接 | 点击测试 | 镜像/通道结果正确 | manual |
| SET-04 | 加速默认开启 | 新浏览器（无 localStorage）打开设置 | npm 开关为开且镜像为 npmmirror、GitHub 开关为开；直接安装走加速 | manual |
| LNG-01 | 切英文 | 点顶栏语言按钮 | 面板即时英文 | client/manual |
| LNG-02 | 持久化 | 切语言后刷新 | 保留选择 | manual |
| LNG-03 | 范围 | 切语言 | 只影响市场，不影响 DSH 壳 | manual |
| LNG-04 | 缺键 | 任意页面 | 不出现裸 key | check-keys |
| LNG-05 | Favorites | 英文收藏 | 使用 Favorites 而非 Saved | client |
| ABT-01 | 关于 | 点关于 | 版本/包名/链接/数据来源；品牌标为与 rail 一致的 D 方块（不是店铺图标）；一行说明品牌名与包名 dsh-market-next 的关系 | manual |
| ABT-02 | 外链 | 点官网/仓库 | 新标签打开，dsh.so 带 UTM | manual |

### 7.11 安全与合规（SEC/UTM）

| ID | 场景 | 步骤 | 预期 | 自动化 |
| --- | --- | --- | --- | --- |
| SEC-01 | 同源刷新 | 跨源 POST refresh | 403 | host |
| SEC-02 | 远端文本 | 描述含 HTML | 纯文本渲染 | manual |
| SEC-03 | 自毁 | UI 卸载本插件 | 被拦截 | manual |
| SEC-04 | UTM | 所有 dsh.so 外链 | 带 utm_source=xingcha-lab@dsh-market-next | client |
| SEC-05 | 数据端点 | 索引/详情 | 不加 UTM | client |
| SEC-06 | 索引再分发 | 公开 /api/status | 不暴露全量索引文件 | manual |

### 7.12 语言 feed 与双语摘要（FEED）

| ID | 场景 | 步骤 | 预期 | 自动化 |
| --- | --- | --- | --- | --- |
| FEED-01 | 按语言取数 | zh 面板打开目录 | 请求带 `lang=zh`，Host 读 `plugins-index.zh.json` | host |
| FEED-02 | 切换语言 | 顶栏语言按钮 → English | 列表/精选/详情换成英文摘要，请求带 `lang=en` | client/manual |
| FEED-03 | 作者原文优先 | 条目的 `description` 是当前语言，同时带 `summary` | 卡片与详情显示作者原文，没有 `AI` 标，也不出现摘要 | client |
| FEED-04 | 摘要补位 | 条目的 `description` 不是当前语言，带 `summary` | 显示该语言摘要，行首有 `AI` 标；详情页下方保留「作者原文」一段 | client/manual |
| FEED-04b | 无摘要回退 | 条目无 `summary` | 显示作者原文，没有 `AI` 标 | client |
| FEED-05 | 语言 feed 不可用 | CDN 404 | 回退主索引，`status.language.fallback=true`，页面不报错，显示作者原文并在下次打开时自动补刷 | host/manual |
| FEED-06 | 自动切回 | 语言 feed 上线后再刷新 / 再打开面板 | 下一次刷新（或面板打开时的补刷）切到语言 feed，无需重启或升级 | host/manual |
| FEED-07 | delta 隔离 | 语言 feed 已缓存 | 刷新不请求 delta | host |
| FEED-08 | 缓存隔离 | 切语言再切回 | 第二次读本地缓存，不重复下载 | host |
| FEED-11 | 缓存清理 | 回退后语言 feed 上线并刷新 | 主索引缓存被删除，只留语言 feed | host |
| FEED-09 | 详情原文 | 打开摘要补位的详情 / 打开原文即当前语言的详情 | 前者摘要 + 「作者原文」两段都在；后者只有原文一段，不重复 | manual |
| FEED-10 | 搜索 | 搜只有摘要里出现的词 | 命中该条目 | host |

### 7.13 Live 契约（LIV，--live）

| ID | 端点 | 预期 | 自动化 |
| --- | --- | --- | --- |
| LIV-01 | /status | cached/count 类型正确 | live-api |
| LIV-02 | /search | 默认 level/kind 生效 | live-api |
| LIV-03 | /featured | 返回数组 | live-api |
| LIV-04 | /rank | boards 包含六个固定榜单；每行 level=5 且 riskLevel=low；展示顺序由客户端 orderBoards 保证 | live-api |
| LIV-05 | /dependencies | 双数组 | live-api |
| LIV-06 | /preflight | compatibility.state | live-api |
| LIV-07 | /probe-install | installed 布尔 | live-api |
| LIV-08 | /status?lang=en | language.requested=en，fallback 为布尔 | live-api |

## 8. 缺陷分级

| 级别 | 定义 | 处理 |
| --- | --- | --- |
| P0 | 数据损坏、安装破坏 profile、越权、安全漏洞 | 立即停止发版 |
| P1 | 主流程不可用（无法搜索/安装/打开面板） | 发版前修复 |
| P2 | 局部功能错误、文案误导、布局破损 | 计划内修复 |
| P3 | 轻微视觉/文案/边角 | 可延后 |

每条缺陷至少保留：复现步骤、预期/实际、环境、截图或日志、影响范围、关联用例 ID。

## 9. 发版检查清单

1. git status 干净，改动已提交。
2. node scripts/validate.mjs 通过。
3. npm run validate:live 通过（Host 已重启）。
4. 深色/浅色截图各一张。
5. 1432/1024/720 三档检查。
6. 安装一个 npm 包、一个 GitHub 包、一个 no-bundle 条目，确认提示与回滚。
7. 检查 UTM 与数据署名。
8. 确认侧栏入口、Plugins 标签、设置两个标签都在：装完先只刷新页面（0.2.3 的热重载会把宿主半带起来），只有返回 `restart-required` 时才重启 DSH 再确认。

<p align="center">
  <img src="icon.svg" alt="DSH.SO 插件市场" width="96">
</p>

<h1 align="center">DSH.SO 插件市场</h1>

<p align="center">
  简体中文 · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://github.com/xingcha-lab/dsh-market-next"><img alt="DSH" src="https://img.shields.io/badge/DSH-web%20UI-4d6bfe"></a>
  <a href="package.json"><img alt="version" src="https://img.shields.io/badge/version-0.2.3-11151c"></a>
  <a href="https://www.dsh.so"><img alt="catalogue" src="https://img.shields.io/badge/catalogue-38k%2B%20entries-0f6b4f"></a>
  <a href="https://www.dsh.so/data/"><img alt="data licence" src="https://img.shields.io/badge/data-CC--BY--NC--4.0-a9791a"></a>
  <a href="TESTING.md"><img alt="tests" src="https://img.shields.io/badge/tests-537%20passed-2a46c4"></a>
</p>

> **DSH 插件市场**：dsh.so 可信层先帮你把插件装一遍、跑一遍、查一遍，确认安全才上架；再用 GitHub / npm 榜单告诉你大家都在用什么——不是“啥都敢上”的插件列表，而是“看完就敢装”的精选市场。

<p align="center">
  ⭐ 顺手留颗 Star，作者能高兴一整天 · <a href="https://github.com/xingcha-lab/dsh-market-next">行，给你一颗 Star</a>
</p>

## 这是什么

**DSH 插件索引已有 38,000+ 条，但到底能不能装、装完会不会让 dsh 跑不起来，多数时候没人说得清。**

- 想给 DSH 加个能力，搜出来一堆同名插件，不知道哪个真的能跑
- 装完 `dsh web` 起不来，或者侧栏没出现入口，只能手动回滚 `package.json` 和 lockfile
- 仓库半年前就删了、扫描报告里有 critical，装之前完全看不到
- 装完不知道有没有生效：是当场就活了，还是得重启、或者被更高优先级的层盖住了
- 换了台电脑，上次辛苦调好的插件环境要照着清单一个个重装
- 想把自己的一套插件发给同事，截图、列名字都容易漏版本

DSH.SO 插件市场就是想接着做这件事：**左侧栏多一个入口，把三万八千多条索引、三万三千多个插件收成一份「真的有人跑通过才推荐」的清单**。每个条目都带安全审计、风险等级和逐 DSH 版本的验证记录；装之前做兼容性预检，装完再确认一次它到底生效没有，失败由官方管理器自动回滚。

<p align="center">
  <img src="assets/panel.png" alt="插件市场面板" width="100%">
</p>

面板就两栏：左边那列选去哪儿，右边是搜索框、编辑精选和插件卡片。左边那列的右上角能收成一条 68px 宽的图标条；窗口窄于 1080px 时，它会变成顶部的一排标签，不挡内容。

## 🆕 最近更新

### 云同步：换个电脑，整套插件装回来

- **账号与同步**：面板新增「账号」目的地。支持 GitHub 登录与邮箱魔法链接；登录令牌只保存在本机 `$DSH_HOME/dsh-market-next/auth.json`（权限 0600），不进浏览器存储。
- **逐条确认的清单同步**：同步前先把本机与云端的差异列出来——新增、版本不同、启用/停用、收藏变化——勾哪几条就同步哪几条；冲突时会给出三路差异，确认后才重试。
- **自动同步默认关闭**：可以打开「安装完成后自动同步」，关闭时后台零请求。
- **设备可管理**：最多 5 台已登录设备，随时可以看到并下线；公共电脑登录 7 天后需要重新登录。
- **只同步能带走的东西**：`link:` / `file:` / `workspace:` 等本机专用安装和 `pendingBuilds` 不会上传；可导出账号全部数据为 JSON，也可二次确认后注销账号（云端清理，本机插件不动）。
- **云服务地址可覆盖**：默认使用官方地址；自建或本地服务可在「设置 · 下载与网络」里改，登录、设备、同步与分享都会发往该地址，两套环境不共用会话。

### 分享：一条链接，对方一键装回同一套环境

- **多分享链接**：每个账号最多保留 10 条，每条独立冻结快照（含 DSH 版本、插件名、版本、启用状态）；支持重命名、更新分享（重新冻结、修订号 +1）、另存为新链接、关闭、重新开启、删除。
- **短码与多行安装命令**：每条分享生成 8 位短码，链接 `/s/<code>` 与分享页等价；照装命令逐行都是可直接执行的 `dsh plugin add <name>@<version>`。
- **导入分享**：在市场里粘贴分享链接、短码，或一段多行安装命令；会先展示清单与本机差异（已装同版 / 未装 / 版本不同 / 清单外不会被卸载），确认后才会安装，支持「全部安装」或「只装缺少的」。剪贴板里发现分享内容时只给提示，绝不自动安装。
- **分享卡**：在浏览器里用 canvas 直接生成 1080×1440 PNG，可带二维码（离线生成，内容为分享链接），支持多页、逐页下载或全部下载；微信内可长按图片保存。
- **分享统计**：分享列表显示「浏览 N 次 / 安装成功 M 次」，只记录分享 ID、事件类型和日期，不记录 IP 或身份；关闭分享后页面与分享卡立即失效，重新开启会生成新短码，旧链接永久失效。

### 其他改进

- **后台安装**：下载弹窗时可以点「后台安装」，关闭弹窗后继续安装，进度固定在右上角；可随时展开队列查看、取消，并可一键复制安装日志给 AI 排查。
- **安装来源更透明**：区分 npm 源、GitHub、本地目录与 DSH 内置；GitHub 装不了时可配置 GitHub 加速代理改走压缩包。
- **卡片显示最近更新时间**：插件卡片、编辑精选和详情页统一显示由 dsh.so 记录维护的更新时间。
- **头部更新提醒与反馈入口**：有可用更新时在头部直接提示；反馈与需求可以直接从面板进入。
- **市场插件不再混入卡片列表**：与 dsh.so 的方针保持一致，插件市场条目从普通卡片列表中收拢。

## ✨ 特性

| 特性 | 说明 |
| --- | --- |
| 🧪 只推荐跑通过的 | 浏览时默认只请求 `L5 运行实测 + 插件`：32,347 条在首屏收成 20,847 条，再叠加低风险是 20,075 条（2026-12-02 实测，`node docs/verify-numbers.mjs` 可复现）。L4、L1–L3 和生态条目要主动在漏斗或 URL 里打开；**在搜索框输入后默认自动放宽到 `L3 及以上`**——按名字找插件不该取决它有没有运行记录，漏斗随时能把等级收回去 |
| 🗞️ 编辑精选跟着 dsh.so | 首屏那条不是随机洗牌：宿主直接读 dsh.so 发布的[编辑精选数据](https://cdn.dsh.so/data/editor-picks.json)，只留可安装的插件、L5 运行通过、低风险三条同时成立的条目（数据本身不带等级与风险，三道门一律对索引核），推荐理由用编辑原话；这张清单在宿主启动时就预热，过期也先给上次那份、后台再刷新，面板不等网络；「换一换」只在这份清单里换顺序 |
| 🛡️ 每条都有安全审计 | `low / medium / high / critical / unknown` 与验证等级**同时显示**，仓库已删也单独标，互不顶掉 |
| 🏷️ 名字用你真正装的那个 | 默认沿用索引里的名字，`@作者/仓库` 照原样显示，榜单行也保留 dsh.so 的手写标题。唯一的例外是 `dsh-cheso-design`：它在 dsh.so 上登记为 `@cheso-ai-platform/dsh-cheso-design`，而安装命令真正装的包是 `dsh-cheso-design`，所以卡片头、详情标题、作者页、已安装列表与分享文案都显示包名，与安装命令、`listBundles()` 保持一致（例外表在 `src/plugin/package-name.ts`） |
| 🔍 装前兼容性预检 | 读候选包的 `package.json`，按 `engines-first / peer-only` 的规则和你当前的 DSH 版本比一遍；同时告诉你它是 bundle 还是普通依赖、装没装过、带不带安装脚本 |
| ⛔ 没有 `dsh.bundle` 直接拦 | 当前 DSH ≥ `0.2.0-rc.2` 且候选包没声明 bundle 时，预检直接判为不可安装、确认按钮置灰——官方管理器本来也会以 `not-bundle` 拒绝并回滚 |
| ↩️ 装失败不留痕 | 安装交给官方管理器，失败自动回滚本次 profile 变更；面板只把四种结果原样告诉你——已生效 / 需重启 / 被覆盖 / 失败，绝不折叠成一句「完成」 |
| 🩺 装后探针 | 先看文件在不在、manifest 解析得到吗、bundle 入口写对了吗，再对照 `listBundles()` 确认它真的列出来、真的启用了 |
| 🏷️ 等级按你这一版算 | 拿运行版本比对逐版本记录：本版通过 / 历史通过 / 本版未通过 / 无通过记录 / 未知，只有「本版通过」才算「可放心安装」 |
| 🔤 作者原文优先 + AI 摘要补位 | 作者用你正在看的语言写过描述，就直接显示原文、不挂 `AI` 标；作者没写这门语言时，才用 dsh.so 该语言的 AI 摘要补位，补位才带 `AI` 标，详情页保留作者原文；语言 feed 缺失时自动回退并如实标记 |
| ⚡ 增量刷新 | 只拉变化的那一段，缓存已经最新时服务器直接回 304，实测 **61.8 秒 → 4.8 秒** |
| 🧭 七个目的地 | 发现 / 工作台 / 榜单 / 已安装 / 更新 / 收藏 / 账号；收藏、更新检查、深链接都在面板内完成 |
| ☁️ 账号与同步 | GitHub / 邮箱登录，插件清单与收藏跨电脑同步，设备管理、数据导出与账号注销；令牌只存本机 |
| 🔗 分享与导入 | 最多 10 条冻结快照分享，短码 + 多行命令 + 浏览器 canvas 分享卡（可带二维码）；导入前先看差异，确认后才装 |
| 📥 后台安装 | 关闭安装弹窗后继续安装，右上角进度与任务队列，支持取消与复制安装日志 |
| 🧩 不接管官方 | 只**补缺**地给官方「插件 → 发现 → 自定义插件索引」加两个 dsh.so 源，绝不删你已经配置的源，顺序也不动 |
| 🔌 缓存留在本机 | 索引与详情缓存在 `$DSH_HOME/dsh-market-next/`，浏览器只读 Host 端点；每次安装的成败都往 dsh.so 投一条结果，可关 |

### 和官方 Discover 的分工

面板不替换官方 Discover，也不自己写 profile：**装前多做一步判断，装后多给一次确认**。

| 阶段 | 官方 Discover | 本插件 |
| --- | --- | --- |
| 装前 | 列表 + 安装 | 兼容性预检、缺 bundle 直接拦、风险二次确认 |
| 装中 | 交给管理器 | 一样交给官方管理器，不另起一套安装器；支持后台安装与任务队列 |
| 装后 | 不解释结果 | 装后探针、四种结论、更新与启停闭环、可选的清单同步 |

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

### 七个目的地

| 目的地 | 干什么 |
| --- | --- |
| 发现 | 浏览默认只看 L5，输入搜索后默认放宽到 L3 及以上；搜索、按能力分类、排序、更细的筛选都在这里 |
| 工作台 | 只留下客户端类插件（`?domain=client`），地址可以直接分享，打开就是同一个视图 |
| 榜单 | Star 总榜 / 周榜、npm 总榜 / 周榜、新上架、活跃，共六个；只收录低风险的插件 |
| 已安装 | 列出 `listBundles()` 里的全部条目，普通依赖单独归一组，可以启用 / 停用 / 卸载 |
| 更新 | 只查从 npm 装的包有没有新版本，确认后交给官方管理器升级 |
| 收藏 | 存在浏览器本地，索引刷新或项目改名都不会丢 |
| 账号 | GitHub / 邮箱登录，查看设备、同步本机与云端清单、管理分享链接、导出或注销账号 |

### 同步与分享怎么用

**同步插件清单**：打开「账号」→ 用 GitHub 或邮箱登录 → 在「清单同步」里查看本机与云端的差异，勾选要应用的条目后确认。登录令牌只落本机文件（0600），不写 `localStorage`；冲突时先展示两边差异和推荐方向，不会背着你覆盖。要换电脑时，在新电脑登录同一账号，勾选云端条目即可逐条装回。

**分享整套环境**：在「账号 → 分享」里点「生成新链接」，选择要分享的插件、可选名称和封面宣言，就会得到一条带 8 位短码的链接和一张分享卡。对方可以在市场里粘贴链接 / 短码 / 多行安装命令导入，先看与本机的差异再决定安装；清单外的插件不会被卸载。最多保留 10 条分享，可随时更新、重命名、关闭、重开或删除。

**后台安装**：安装过程中点「后台安装」可关闭弹窗继续跑，右上角持续显示进度；点开任务队列可以查看日志、取消任务或把日志复制给 AI 分析。

### 装一个插件会发生什么

1. **详情**：按需拉 dsh.so 的单插件 JSON（24 小时缓存；过期先给你看旧副本，刷新在后台跑）
2. **预检**：宿主读候选包的 manifest，和你的 DSH 版本、bundle 状态对一遍，把结论摆在确认弹窗里
3. **确认**：高风险要勾一下「我了解风险」；被判定不能装的包，按钮直接置灰，没有绕过的入口
4. **安装**：交给官方管理器；带构建脚本时先弹框列出脚本名，勾选后才带着 `approvedBuilds` 重试；可切到后台继续安装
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
  <img src="assets/detail.png" alt="插件详情" width="72%">
</p>

## ⚠️ 安全（必读）

这些不是装饰，是防止误报和误操作的硬约束：

1. **不谎报生效**。需要重启就写 `restart-required` 并说明原因；被更高优先级的层盖住就写 `overridden`；失败就写 `failed`，带上错误码和诊断。四种结果都不会被折叠成一句「完成」。
2. **构建脚本不自动批准**。`pendingBuilds` 非空时先弹框列出脚本名，用户勾选后才重试。脚本在**当前 profile** 执行，不是隔离的预安装环境；这类本机安装也不会同步到云端。
3. **没有 `dsh.bundle` 的包不会被安装**。dsh.so 从 2026-11-20 起在 L3 就拦截这类包；官方管理器（DSH ≥ `0.2.0-rc.2`）也会以 `not-bundle` 拒绝并回滚。市场在预检确认无 bundle 时直接禁用安装按钮。
4. **高风险必须二次确认**。`high` / `critical` 风险或仓库已删除的条目，安装前必须勾选「我了解风险」。
5. **卸载 `link:` 包要强确认**，并写明它指向的本地路径——这会改动开发目录的 profile 依赖。
6. **不能自毁**。卸载或停用本插件会被拦截，引导到「设置 → 插件」，避免入口消失后无法找回。
7. **不把远端文本当指令**。描述只当纯文本渲染，不解析 HTML / Markdown；外链一律 `noopener noreferrer`。
8. **不动别人的地址栏**。只管理 `#dsh-market-next` 这一段，离开面板就清理干净。
9. **安装上报可关**。成功和**失败**的安装都会上报——失败只带截短并脱敏的错误原因、不带版本，`file:` / `link:` 等本机安装不上报；`DSH_MARKET_SUBMIT_URL` 设成 `off` 之类即可完全关闭。
10. **账号令牌只在本机**。登录令牌存在 `$DSH_HOME/dsh-market-next/auth.json`（0600），不进浏览器存储、不发给 dsh.so 以外的地址；注销会吊销设备会话并删除云端数据，本机插件不受影响。
11. **分享默认不开启，也不可枚举**。分享链接由高熵令牌与 8 位短码组成，缺少或错误的令牌一律返回同一种 404；分享页不含邮箱、设备或令牌，公开接口只返回冻结清单与展示名；关闭分享后页面与分享卡立即失效。
12. **导入分享不会自动安装**。粘贴链接 / 短码 / 命令后先展示清单与差异，必须由你确认才开始安装；剪贴板识别只提示，不自动读取或执行；清单外插件不会被卸载。
13. **收录不等于背书**。L5 和安全等级只代表「跑通过 + 扫描结论」，不是人工逐行审计；插件始终是第三方代码，装之前仍要自己判断来源。

## 🩹 常见问题（别踩的坑）

| 现象 | 原因与解决 |
| --- | --- |
| 侧栏看不到「插件市场」 | 先刷新页面（F5）；还在就确认装进的是 `web` profile（`dsh plugin --profile web add …`，桌面版要在应用内装）；终端装法要重启 `dsh web` 让宿主读 profile；结果是 `restart-required` 时按它给的 `restartReason` 处理 |
| 第一次打开很慢 / 一片空白 | 宿主正在下载全量索引（约 21.8 MB）。打开 `/dsh-market-next/api/status` 能看到缓存状态和是否正在下载；之后就只拉增量 |
| 安装按钮是灰的 | 预检直接拦下了：候选包没声明 `dsh.bundle`，当前 DSH 会以 `not-bundle` 拒绝并回滚。如果项目自己提供了别的安装方式，按它的说明来 |
| 装完 `dsh web` 起不来 | DSH 的启动是全有全无，一个插件加载失败整个进程就停。先在终端执行 `dsh plugin --profile web remove dsh-market-next`，再移除最近装的那个包，回到能启动的状态再逐个排查 |
| 装完界面没变化 | 结果是 `applied` 就刷新一次页面（新面板随 Web 入口热加载，最坏情况 F5）；`restart-required` 才重启 `dsh web`，不是每个插件都要重启；`overridden` 表示被更高优先级的层覆盖，去「设置 → 插件」看层级 |
| 弹窗让我勾构建脚本 | `pendingBuilds`：带原生依赖的包（node-pty / koffi 等）会被 pnpm 先忽略构建脚本；勾选后重试，脚本在当前 profile 执行 |
| 安装到一半想关弹窗 | 点「后台安装」，弹窗关闭但任务继续跑，进度在右上角；也可在安装任务队列里查看日志、取消或复制日志 |
| 高风险包为什么还能装 | 风险是警告不是阻断：`high` / `critical` / 仓库删除要勾「我了解风险」；只有缺 `dsh.bundle` 是硬阻断 |
| 更新页说没有新版本 | 只查 `update: "registry"` 的包；Git 安装没有版本列表，不在自动检查范围内 |
| 摘要是 AI 写的吗 | 是，但它只在作者没写你能读的语言时补位，补位时才带 `AI` 标；详情页保留作者原文，判断以原文和仓库为准 |
| 中文摘要没出来 | 语言 feed 取不到时回退主索引，`/api/status` 的 `language.fallback` 为 `true`；下次刷新或下次打开面板会自动重试 |
| 收藏丢了 | 收藏在浏览器 `localStorage`（键 `dsh-market-next:favorites:v1`），换浏览器或清站点数据会丢；索引刷新不会丢；登录账号并开启同步后可随账号走 |
| 同步时有些插件显示「本机专用」 | `link:` / `file:` / `workspace:` 等本地路径安装无法在另一台电脑复现，不会上传云端，也不会同步到别的电脑 |
| 同步提示冲突 | 本机和云端自上次同步后都变了，面板会列出两边的差异与推荐方向，勾选确认后才重试，不会自动覆盖 |
| 换了一台电脑，怎么装回原来的插件 | 在新电脑打开「账号」页登录同一账号，拉取云端清单并逐条应用；或让分享者把分享链接发给你，在市场里导入后先看差异再安装 |
| 分享链接打不开了 | 分享被关闭、删除或重新开启都会让旧链接永久失效；回到「账号 → 分享」重新开启会生成新短码与链接 |
| 导入分享会把本机多余的插件删掉吗 | 不会。清单外插件只显示为「清单外（不会被卸载）」，导入只会安装你选中的条目 |
| 自定义云服务地址后要重新登录吗 | 要。切换云服务地址后两个环境的会话不共用，需要在「设置 · 下载与网络」确认地址后重新登录 |
| 卸载本插件没反应 | 有意拦截：先引导去「设置 → 插件」，避免入口消失后找不回来 |
| 卸载后官方 Discover 里还有 dsh.so 索引 | 有意为之：那两个源写的是**你的**索引列表，不是本插件的数据，卸载不删 |
| 头像显示成色块 | 索引没有 icon 字段，头像按顺序从 GitHub owner 推导：`source` 仓库 → `github:` 安装串 → 作用域包名（`@scope/name` 的 scope）。已安装页和更新页只知道包名，改由 Host 读安装副本的 `package.json`（`/avatars`）：索引收录过的包仍以索引发布者为准，索引没收录、被删掉或从 git / 本地装的包用清单里的 npm 作用域或 `repository` owner；两处都对不上或加载失败才回退首字母色块 |

## 🗂 数据从哪来

面板上的每个数字、徽标和文案，都能沿这条链追到上游：dsh.so 的 feed → Host 抓取与缓存 → 浏览器渲染；安装结果再回流给 dsh.so。

<p align="center">
  <img src="assets/data-source-map.png" alt="插件市场的数据来源" width="100%">
</p>

- **上游**：`cdn.dsh.so` 的索引、delta、榜单与单插件详情；候选包的 manifest 来自 npm registry / jsDelivr / GitHub。浏览器不直连 CDN。
- **宿主那一半**：抓取、校验、按语言选索引、谈增量、整体替换缓存；对外提供检索、详情、预检、探针、刷新、上报，以及账号会话、云同步与云服务地址的接口。
- **本机事实**：运行中的 DSH 版本、`listBundles()`、profile 的直接依赖、安装副本的 `package.json`——这些只从本机读，不凭远端猜。
- **账号与分享**：登录后，插件清单（名称、版本、来源 spec、启用状态、收藏）保存在 dsh.so 账号下；分享快照冻结插件名与版本，短码解析只返回冻结清单与展示名，公开分享页不包含任何账号身份信息。
- **编辑精选**：首屏的推荐位跟随 dsh.so 发布的 [编辑精选数据](https://cdn.dsh.so/data/editor-picks.json)（CC BY-NC 4.0，与 dsh.so 首页那条精选 rail 同一份人工清单，不是按指标排序；schema 见 [editor-picks.schema.json](https://cdn.dsh.so/data/editor-picks.schema.json)）。一份 JSON 同时供中英两语：每条带 `reason.zh` / `reason.en`，宿主按面板语言取那句原话。数据是**策展**不是**验证**——它同时列生态应用，也不带验证等级与风险字段，所以**可安装的插件 + L5 运行已验证 + 低风险**这三道门一律对索引核（生态应用、L3/L4 与高风险条目由索引侧剔除）；卡片上的推荐理由用编辑写的那句原话，不是 AI 摘要。「换一换」只在编辑清单内部换顺序，不会退回整个目录随机抽。过期也先给上次那份、后台再刷新；只有首次运行就抓不到时才退到内置快照，首屏不会变空。

### 缓存与合规

- 页脚固定署名 `dsh.so — DSH Plugin Registry` 与索引的 `generatedAt`；缓存超过 24 小时未更新会标「可能已过期」。
- 所有指向 dsh.so 的站外链接统一追加 `utm_source=xingcha-lab@dsh-market-next`；数据端点不加，以免改变缓存键。
- 缓存只留在本地个人 profile，**不对外提供索引端点**（CC BY-NC 4.0 的非商业再分发条款）。
- 不预抓全部详情：只拉当前打开的那一条，24 小时 TTL，最多 500 条。
- 登录令牌仅保存在本机 `$DSH_HOME/dsh-market-next/auth.json`（权限 0600）；面板不接管浏览器地址栏，不把令牌写入浏览器存储。

## 🗂 架构

| 位置 | 说明 |
| --- | --- |
| `constants.js` | 两边共用的标识和上限：面板 id、API 前缀、缓存目录、各语言索引的地址 |
| `index.js` | Host 入口：装配服务、挂路由、启动预热 |
| `host/feed.js` | 抓取、校验、按语言选索引、增量协商、整体替换缓存 |
| `host/query.js` | 清洗、建索引、筛选、排序（全量索引约 8 毫秒） |
| `host/detail.js` | 详情代理与缓存（24 小时过期、最多 500 条、同一请求会合并），以及卡片更新时间批量读取 |
| `host/report.js` | 安装上报：按约定构造请求、失败落盘、可以安全重试 |
| `host/account.js` | 账号会话存储（0600 令牌文件）、设备与云同步的 Host 接口 |
| `host/cloud-base.js` | 云服务地址的校验、覆盖与默认值解析 |
| `host/npm.js` | 安装来源解析、npm / GitHub 版本与更新检查、GitHub 加速代理 |
| `host/api.js` | HTTP 端点 |
| `src/api/` | 客户端：请求封装、类型、查询状态、安装状态整理、云账号 API |
| `src/plugin/` | 面板本身：导航、编辑精选、卡片、收藏、更新检查、详情、已安装、账号与同步、分享列表 / 导入 / 分享卡、对话框、地址同步 |
| `src/shared/` | 与 dsh.so 共用的纯函数：照装命令生成、分享卡绘制与设计 token、二维码编码 |
| `src/styles/` | 面板配色（`--dshm-*`，明暗两套）、两栏外壳、账号页与分享相关样式 |
| `assets/` | README 截图与二维码图片 |
| `scripts/` | 构建与校验 |

## 🛠 开发

```sh
npm install            # 仅构建期依赖（esbuild / typescript / react 类型）
npm run build          # 生成 client.js
npm run check          # 只校验能否构建
npm test               # 302 项 client + 235 项 host，共 537 项
npm run validate       # 静态契约校验（--live 连真实端点）
npx tsc --noEmit       # 类型检查
```

还有几个值得单独跑的脚本：

```sh
node scripts/test-cordis.mjs         # 在真实 Cordis 运行时里激活插件（最关键）
node scripts/smoke-client.mjs        # 加载真实 bundle，按真实服务契约跑 apply
node scripts/check-css.mjs           # 每个选择器都必须落在面板作用域内
node scripts/check-cloud-contract.mjs # 与 dsh.so 的云同步 / 分享契约门禁
```

为什么要用真实的 Cordis：随手写的替身（stub）什么都会接受，会漏掉「读了 `inject` 里没声明的服务」这类错误——而那种错误会让插件**整个启动失败**，宿主只给你一行 `1 entry did not activate`，很难查。

本地联调（worktree 直接挂载，改完重载生效）：

```sh
dsh plugin --profile web add link:<本仓库的绝对路径>
```

`client.js` 是**构建产物但也是提交物**：profile 以 `link:` 挂载本目录，宿主直接读它。包图标 `icon.svg`、面板品牌标 `src/plugin/icons.tsx` 的 `IconBrandMark`、侧边栏底部入口 `src/plugin/icon.tsx` 共用同一份 favicon 几何，换图标要把 `icon.svg` 和组件里的同值几何一起改。

更细的测试计划见 [TESTING.md](TESTING.md)、[TESTING-RUN.md](TESTING-RUN.md)，需求与端点契约见 [REQUIREMENTS.md](REQUIREMENTS.md)，视觉规范见 [design.md](design.md)。

<!-- sponsors:start -->
## 🤝 赞助商

> 想出现在这里？请联系 [hello@dsh.so](mailto:hello@dsh.so?subject=DSH.SO%20插件市场%20赞助)

<details open>
<summary>点击收起</summary>

<table>
<tr>
<td width="180" align="center"><a href="https://modelgo.ai/?utm_source=dsh-so&utm_medium=sponsorship&utm_content=readme&campaign_id=dsh-so&ad_group_id=readme"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/partners/modelgo-dark.svg"><img src="assets/partners/modelgo.svg" alt="ModelGo" width="180"></picture></a></td>
<td>感谢 <strong>ModelGo</strong> 赞助本项目！<br>ModelGo 是一站式 AI 模型聚合平台，提供 Claude、GPT、Gemini、DeepSeek 等热门模型和图片、语音、视频最新多模态模型。兼容 OpenAI 和 Anthropic 协议，服务可用性 99.99%，并提供 7×24 小时技术支持。<strong>注册即享 5 折 DeepSeek V4.1 Flash，首次充值最高可享 25 美元奖励。</strong> 立即体验：<a href="https://modelgo.ai/?utm_source=dsh-so&utm_medium=sponsorship&utm_content=readme&campaign_id=dsh-so&ad_group_id=readme">ModelGo 官网</a></td>
</tr>
</table>

</details>
<!-- sponsors:end -->

## 💬 社区与联系

有问题、想提需求，或者想和其他 DSH 插件开发者交流，欢迎扫码：

<p align="center">
  <img src="assets/community-qr.png" alt="DSH 插件开发交流群二维码" width="260">
  <br>
  <strong>DSH 插件开发交流群</strong>
  <br>
  扫码打开交流群页面：飞书群与作者微信的二维码都在里面
</p>

- **邮箱**：[hello@dsh.so](mailto:hello@dsh.so)
- **GitHub Issues**：[提交 Issue / 需求](https://github.com/xingcha-lab/dsh-market-next/issues)

## 📄 许可与数据

- **代码**：MIT，见 [LICENSE](LICENSE)。
- **数据**：来自 dsh.so，自 2026-12-06 起按 **CC BY-NC 4.0** 授权，署名 `dsh.so — DSH Plugin Registry (https://www.dsh.so)`，保留新鲜度标记（generatedAt / asOf / checkedAt）。商业用途需事先书面许可（hello@dsh.so），组织内部评估免费；2026-12-06 之前发布的快照仍为 CC BY 4.0。面板显示的是 feed 自报的那个 id，所以旧快照仍显示旧许可。
- **站点限定**：安全扫描与动态审计都是自动化的，不是人工审计；dsh.so 是独立社区注册表，与 DeepSeek AI 无关联、未获其背书。

**有问题？欢迎反馈**：遇到 Bug、有想法、想提需求，可以发邮件到 [hello@dsh.so](mailto:hello@dsh.so)，或到 [GitHub Issues](https://github.com/xingcha-lab/dsh-market-next/issues) 提交 Issue 🙏

# dsh.so 新增两棵树：`/market/plugin/` 与 `/dshvm/`（v2，约束版）

> 已定（2026-11-26）：插件市场是 **DSH 插件**，不是应用；路径段改为 **`/market/plugin/`**（原 `/market/app/` 作废）。正文中「产品页」指「插件自己的介绍页」，不是独立应用。

> 约束：**dsh.so 现有目录、URL、canonical 一律不动**。本方案只新增两个命名空间，不重构、不迁移、不改既有页面标题。
> 事实核对时间：2026-11-25。以下现状来自 `https://www.dsh.so/sitemap-1..4.xml`（70,818 条）与逐路径实测。

---

## 0. 先纠正我上一版的三个错误（都基于真实站点）

| 我上一版的说法 | 实测事实 | 结论 |
| --- | --- | --- |
| 需要新建 `/plugins/<alias>/` | 插件详情**已经在 `/artifact/<alias>/`**，sitemap 里 35,195 条 | 不新建、不迁移，新页面只链接过去 |
| 需要新建 `/rankings`、`/domains` | `/rankings/`、`/categories/`、`/use-cases/`、`/topics/` 都已存在并已索引 | 一律复用，不复制 |
| 中文放根路径、英文 `/en/` | 站点是**英文根路径 + 中文 `/zh/`**，sitemap 里 hreflang 明确：`/` = en，`/zh/` = zh-CN，x-default 指向 `/` | 新页面照此镜像：`/xxx/` + `/zh/xxx/` |

另外两条关键事实：
- **`/market/` 已被占用**：它是「Plugin market index (format 1)」页，讲的是 `cdn.dsh.so/market/*.json` 这两个索引源怎么加到 Discover，已有排名。**产品落地页不能占根路径**。
- `/docs/`、`/changelog/`、`/favorites/`、`/submit/`、`/methodology/`、`/verification/`、`/security/` 都已存在。所以「兼容性规则」这种共用页**不能新开 `/docs/compatibility/`**。

---

## 1. 只新增两棵树

```
dsh.so/
├─ market/                    ← 已存在，不动
│   ├─ (index，format-1 索引源页，canonical 已是自己)
│   └─ plugin/                ← 新增：插件自己的介绍页（DSH 插件，不是应用）
│        （只有这一页 + 锚点，不另建子页，避免薄页）
│
└─ dshvm/                     ← 新增：dshvm 产品
    ├─ download/              渠道分流：npm / GitHub / GitLab / 桌面包
    ├─ launcher/              鲸世启动器（桌面 GUI）
    └─ compatibility/         DSH 版本与插件兼容规则（市场预检也链到这里）

中文镜像：/zh/market/plugin/、/zh/dshvm/、/zh/dshvm/download/ …
```

**为什么市场页放 `/market/plugin/` 而不是新开 `/market-next/` 或 `/plugin-market/`**

1. `/market/` 已经在为「plugin market」这组词积累权重；子目录直接继承，且「市场索引」→「市场客户端」的父子关系在语义上成立。
2. 新开一个风格相近的根 slug（`/plugin-market/`）会和 `/market/` 抢同一批查询，是最典型的自我蚕食。
3. `/market-next/` 是包名不是用户词，没有搜索价值，还把一个内部代号永久写进了 URL。

**为什么 dshvm 用 `/dshvm/`**：它会被直接按品牌搜索（`dshvm`），路径要能自解释；同时它是新产品，与既有目录零冲突。不用 `/vm`（太泛）、不用 `/versions`（会和版本列表类内容抢词）。

---

## 2. 两张 URL 表（照现有 hreflang 规则）

| 页面 | EN（canonical） | ZH |
| --- | --- | --- |
| 市场产品页 | `https://www.dsh.so/market/plugin/` | `https://www.dsh.so/zh/market/plugin/` |
| dshvm 首页 | `https://www.dsh.so/dshvm/` | `https://www.dsh.so/zh/dshvm/` |
| dshvm 下载 | `https://www.dsh.so/dshvm/download/` | `https://www.dsh.so/zh/dshvm/download/` |
| 鲸世启动器 | `https://www.dsh.so/dshvm/launcher/` | `https://www.dsh.so/zh/dshvm/launcher/` |
| 兼容性规则 | `https://www.dsh.so/dshvm/compatibility/` | `https://www.dsh.so/zh/dshvm/compatibility/` |

每页三行 hreflang，与现有页面完全一致：`en` → 英文 URL，`zh-CN` → `/zh/` URL，`x-default` → 英文 URL。canonical 指向自身语言版本。

**不新增可索引的参数页**：市场页所有筛选演示都是组件内状态；dshvm 也没有 `?channel=` 这类会变正文的参数。

---

## 3. 对既有页面只做「加链接」，不改内容（需要你批的最小改动）

新页面要能被发现，光靠 sitemap 不够，必须有站内链接。最小集只有 3 处，且都是**纯新增一行入口**，不改标题、不改 canonical、不改正文：

| 位置 | 加什么 | 风险 |
| --- | --- | --- |
| `/market/` 与 `/zh/market/` | 在索引源说明之后加一行：「想要带预检与装后探针的面板？→ `/market/plugin/`」 | 极低；这是语义上最自然的父子内链 |
| 全站页脚「产品 / Products」一栏 | 加入口：Plugin market · dshvm | 低；页脚是导航不是正文，但**会改动全站模板**，需你确认是否接受 |
| 首页产品区（若已有） | 加入口卡片 | 低；若首页无产品区则跳过，不新增版块 |

如果连页脚都不动，就只剩 `/market/` 那一行——新页面的收录会明显变慢，但仍可通过 sitemap 与外部链接进入。**建议至少批准页脚 + /market 两处。**

---

## 4. 市场产品页的边界（防止和 `/artifact/` 抢流量）

这一页**只讲「装」，不讲「这个插件是什么」**：

- 可以讲：默认只展示 L5、预检、bundle 硬阻断、装后探针、安装队列、双语摘要、本地缓存、四套徽标。
- **不建**插件详情、不复制插件描述、不做第二套榜单。需要举例时，链到既有 `/artifact/<alias>/`。
- 「浏览全部插件」的按钮指向既有的 `/dsh-plugins/` 或 `/categories/`，不自建目录。
- 页内标题、H1 只出现一次，且带产品身份（`Plugin Marketplace`），避免和 `/market/` 的 `Plugin market index` 撞词。

---

## 5. dshvm 三个子页的职责（避免互相稀释）

| 页面 | 主关键词 | 一句话职责 |
| --- | --- | --- |
| `/dshvm/` | dshvm、DSH 多版本管理 | 是什么、为什么需要、三条命令 |
| `/dshvm/download/` | dshvm 下载、dsh 安装包 | 按渠道分流：npm / GitHub / GitLab / Windows / Linux / macOS |
| `/dshvm/launcher/` | DSH 桌面启动器、鲸世启动器 | 图形界面、截图、安装包，不重复 CLI 文档 |
| `/dshvm/compatibility/` | dsh 版本要求、peer 依赖不匹配 | engines-first / peer-only 规则，市场预检与 dshvm 版本检查共用 |

**为什么兼容性放 dshvm 下**：规则的本质是「DSH 版本怎么选」，dshvm 是版本权威；市场只是消费者。放 `/docs/` 不行（已有目录不动），放 `/market/plugin/` 会让版本规则绑在一个面板产品上。若你更希望它中立，可退一步放 `/market/compatibility/`（仍是既有 market 段下的新页），但两处只能选一个，**不要两份**。

dshvm 两条必须出现的声明：**社区项目、与 DeepSeek 官方无隶属关系**；以及「装哪个版本跑的就是它的原样代码，不 fork 上游」。

---

## 6. 索引与站点文件（只增量，不重做）

- 新 URL 追加进现有 sitemap 体系：新建 `sitemap-market-plugin.xml`、`sitemap-dshvm.xml`，在 `sitemap.xml` 里追加两个 `<sitemap>` 条目。**不改动 `sitemap-1..4.xml` 的既有内容**。
  2026-11-29 按现实现修正：主站 sitemap 由 `src/data/sitemap-static-pages.ts`（静态页清单）+ `src/data/sitemap-entries.ts`（分片）产出，`/sitemap.xml` 是 index，子片在 `/sitemap-<n>.xml`；加一条静态页只需往 `sitemap-static-pages.ts` 加 `{ path: '/market/plugin/', ... }`，`pair()` 自动产出 en + zh 并挂 hreflang，**不要**新建 `sitemap-market-plugin.xml`。
- `/market/` 既有页只加一行链接，`lastmod` 自然更新即可，不要改 canonical、不要改 title。
- 结构化数据：市场页 `SoftwareApplication`，dshvm 首页 `SoftwareApplication`，下载页 `SoftwareApplication` + `offers`，兼容性页 `TechArticle`，FAQ 区 `FAQPage`（只标页面上真实可见的问答）。
- 已在原型 `landing/index.html` 落地：canonical（随语言切换）、`hreflang` en / zh-CN / x-default、OG 四项、`SoftwareApplication` + `FAQPage` 两段 JSON-LD。**上线前必须改成服务端渲染**：中文页要是独立 URL 输出的静态 HTML（而不是 JS 换文案），FAQ 正文与 JSON-LD 都要在首字节里。
- 不碰 `robots.txt`（除非要把新 sitemap 加进去，那也只是在 `Sitemap:` 行追加）。

---

## 7. 与旧深链的关系

- 面板内 `#dsh-market-next?view=...` 是应用路由，与站点 URL 无关，**不需要也不应该做 301**。
- 如果 `market.dsh.so` 曾经被用过或对外发过，做 301 到 `/market/plugin/`；没有就完全不要创建这个子域（空子域被解析本身就是噪音）。
  2026-11-29 复核：子域方案评估后撤回，本行维持有效。
- 旧版 `$DSH_HOME/dsh-so-market/` 目录迁移是本机行为，与站点无关。

---

## 8. 落地顺序

1. `/market/plugin/`（当前任务）＋ `/zh/market/plugin/`；`/market/` 加一行入口。
2. `/dshvm/` 与 `/dshvm/download/`，同批写 `/dshvm/compatibility/`——市场预检卡直接链它，避免以后再改链接。
3. `/dshvm/launcher/` 与首页产品区（如果首页本来就有位置）。
4. 两个新 sitemap 上线，Search Console 观察 4 周，再决定是否需要更多子页。

---

## 9. 已定 / 未定

**已定（2026-11-26）**

1. 市场产品页 = `https://www.dsh.so/market/plugin/`，中文镜像 `https://www.dsh.so/zh/market/plugin/`。不建子域，不做 301。
   2026-11-29 复核：子域方案评估后撤回，本条维持（详见仓库根 `DEPLOY.md`）。
2. 语言：英文默认在根路径，中文在 `/zh/`；`x-default` 指向英文。
3. 不新建插件详情、榜单、分类、文档目录；一律链接既有 `/artifact/<alias>/`、`/rankings/`、`/categories/`、`/dsh-plugins/`。

**仍未定**

- 页脚「Products」入口是否加（不加也能上线，但新页收录会慢）。
- dshvm 是否已有独立站点；有则需旧地址清单做 301。
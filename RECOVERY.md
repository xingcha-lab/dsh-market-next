# 源码恢复报告（2026-12-20 · 第二轮：已可构建、测试全绿）

本目录在 2026-12-20 08:48 被清空（连同 `.git`）。这份报告说明恢复到了什么程度、哪些文件可信、哪些还必须人工补全，以及本轮为了让仓库重新跑起来做的取舍。

## 一、结论先说

1. **运行中的 DSH 里取不回源码**（已实测，别再试）：宿主只把插件 bundle 求值进进程，不落盘；`http://127.0.0.1:3080` 的接口在无会话的同源 fetch 下同样 401；进程没有开 `--inspect`；`%TEMP%`、`%LOCALAPPDATA%\Temp`、`~/.dsh` 下也搜不到含 `MarketPanel` / `shareCopy` 的大 bundle。
2. 恢复来源只有两处：**本机会话日志**（`~/.dsh/sessions/--E-AgentsWs-dsh-so-projects-dsh-market--/`，108 个 `session.v4.jsonl.zstd`）＋ **Gitee 基线**（`94fec60`，比 GitHub 多两笔提交）。
3. 现在仓库**能构建、测试全绿**：`node scripts/build.mjs` 输出 `client.js` 604.4 KiB，`npm test` **246 passed / 0 failed**。
4. 代价是：有几个大文件回退成「较早的完整版本」，还有 4 个新功能文件带着拼接伤，需要人工补（清单见第五节）。
5. 本地那几笔提交（`3501dac`、`58b324a`、`436e397` 等）从未推送、`.git` 已丢，**commit 历史不可恢复**；代码内容大部分回来了，但历史回不来。

## 二、当前可用状态

- `git log`：`94fec60`（基线）← `e1b0216` ← `ba7fa02`（0.2.1）。本地增量以**未提交改动**呈现，约 144 项。
- 构建：`node scripts/build.mjs` → `wrote client.js (604.4 KiB)`；`client.js` 语法可被宿主加载。
- 测试：`npm test`（`scripts/test-client.mjs` + `scripts/test-host.mjs`）→ 246 passed, 0 failed。
- 安装关系：`~/.dsh/profiles/web/node_modules/dsh-market-next` 是指向本目录的 **junction**，所以本目录构建完，重启 DSH（web profile）即加载新产物。

## 三、本轮（2026-12-20 18:40 之后）做了什么

目标从「尽量还原原文」改成「先让它能跑、能测」。逐文件取舍：

| 文件 | 处理 | 原因 |
| --- | --- | --- |
| `src/i18n.ts` | **按键合并**：Gitee 基线 541 条 + 还原版 467 条，还原版覆盖 449 条、新增 17 条、丢弃 1 条截断项，再拼基线里的辅助函数段 → 1525 行 | 两版各有对方没有的键：只用还原版缺 `navFavorites`/`navWorkbench`/`dataAttribution`（8 个测试红），只用基线缺新文案 |
| `src/plugin/panel.tsx` | **回退到 Gitee 基线**（2038 行） | 还原版 1074/2118 行，尾部 JSX 整段缺失，无法编译；新版头部已存 `.recovered/` |
| `src/plugin/detail.tsx` | 回退到基线（1058 行） | 还原版 1046/1058 行，548 行处结构损坏 |
| `scripts/client-checks.ts` | 回退到基线（2453 行） | 还原版 1175/2479 行，628 行处把一个测试体拼进了数组字面量 |
| `src/plugin/blurb.ts` | 本轮先按基线恢复成**摘要优先**，随后在 `3f6976f` 改回**作者原文优先**（同语言用原文、摘要只补缺失语言），并补齐对应 client 测试 | 恢复当时基线测试断言「有摘要就用摘要」，与新版语义冲突且新版测试文件损坏；语义与测试后来已一并补回并通过（299 client + 232 host） |
| `src/api/cloud-types.ts`、`src/plugin/account-data.ts` | 去掉尾部多余的 `}` | 拼接尾巴 |
| `src/plugin/install-batch.ts:79` | `ok médio? no: 0` → `ok: 0` | 损坏行 |
| `host/npm.js` | 删除末尾多余的 `}` | 动态 `import()` 才能加载 |

## 四、`.recovered/` 里存了什么

有争议或确认损坏的**还原版原文**都留在这里，方便人工对照／手工拾取片段（不要直接覆盖回去，它们编译不过）：

| 文件 | 行数 | 状态 |
| --- | --- | --- |
| `.recovered/src/plugin/panel.tsx` | 1074 | 头部（含 account/share 接线）可用，尾部 JSX 缺失 |
| `.recovered/src/plugin/share-import.tsx` | 1290 | 656 行处对象字面量与 JSX 拼接错位 |
| `.recovered/src/plugin/account-data.ts` | 1089 | 内容需核对（尾部多余 `}` 已就地修过） |
| `.recovered/src/api/cloud-types.ts` | 581 | 同上 |
| `.recovered/src/plugin/detail.tsx` | 1046 | 548 行处损坏 |
| `.recovered/src/plugin/install-batch.ts` | 149 | 79 行损坏 |
| `.recovered/scripts/client-checks.ts` | 1175 | 628 行处损坏 |
| `.recovered/src/i18n.ts` | 800 | 仅 467 条键的旧字典 |

## 五、仍需人工补全（按优先级）

1. **`src/plugin/share-import.tsx:656`**：`{diff !== null && missingCount > 0 && (` 被插进了 `items.map` 的对象字面量里，中间少一段 `installSpec`/`editorial` 字段与 `}))`；需要照 `src/api/cloud.ts` 的类型补齐。
2. **`src/plugin/account-data.ts`（1088/1384 行）+ `src/api/cloud-types.ts`（580/632 行）**：能解析但少最后一段（轮询/规格字段）。
3. **`src/plugin/panel.tsx` 新版那 1074 行**：`AccountPage`、分享入口、账号同步的接线只存在于 `.recovered/`；现在的 panel 是基线版，账号/分享入口在面板里**不可达**。
4. **样式**：`market.css` / `panel.css` 已从 Gitee 基线取回（4160 + 4461 行，2026-12-10 版本），与基线的 `panel.tsx` 配套；12-11 之后的样式增量仍缺（见第七节）。
5. 其余 stale 文件见下表。

## 六、为什么这些文件不是最新版

日志只记 `write` / `edit` / `apply_patch`。**团队流水线（teamflow）阶段由脚本直接写盘**，这些写入不进日志，于是大文件只还原到「最后一次被完整记录」的版本——它们是**较早的完整版本**，不是半截文件：

| 文件 | 还原行数 | 日志中最后观测到的行数 | 最后观测时间 |
| --- | --- | --- | --- |
| `src/styles/market.css` | ~~1945~~ → **基线 4160** | 5535 | 2026-12-19 17:27:13 |
| `src/styles/panel.css` | ~~1704~~ → **基线 4461** | 4462 | 2026-12-19 17:27:13 |
| `scripts/test-host.mjs` | 2832 | 3211 | 2026-12-19 16:57:04 |
| `host/npm.js` | 353 | 674 | 2026-12-16 14:06:26 |
| `src/plugin/share-list.tsx` | 1010 | 1214 | 2026-12-19 16:03:08 |
| `src/shared/share-card-render.ts` | 920 | 1128 | 2026-12-19 03:08:34 |
| `src/styles/share.css` | 810 | 848 | 2026-12-19 03:44:59 |
| `src/api/cloud.ts` | 545 | 593 | 2026-12-19 16:14:06 |
| `src/shared/share-card-tokens.ts` | 473 | 510 | 2026-12-17 23:33:18 |
| `src/plugin/settings-sheet.tsx` | 392 | 482 | 2026-12-19 17:27:45 |
| `scripts/client-checks-share.ts` | 476 | 559 | 2026-12-20 00:16:04 |
| `src/bundle.tsx` | 308 | 344 | 2026-12-19 17:22:38 |
| `src/plugin/data.ts` | 275 | 324 | 2026-12-19 10:21:32 |
| `host/detail.js` | 255 | 317 | 2026-12-19 18:17:47 |
| `scripts/host-cloud.test.mjs` | 638 | 852 | 2026-12-19 16:08:49 |
| `docs/teamflow/20261212-r1-plugin-cloud-sync/QA-REPORT.md` | 108 | 139 | 2026-12-12 15:32:11 |

## 七、基线 CSS 与浏览器缓存（2026-12-20 19:00）

1. **Gitee 基线里的 CSS 比日志还原版新**：基线 `94fec60` 提交于 2026-12-10 19:25，而 `market.css` 在日志里最后一次**整写**是 11-18、`panel.css` 更早，所以日志还原出的是**比基线更旧**的版本（`market.css` 1945 行 `.dshso-market` 前缀 vs 基线 4160 行 `.dsh-market-next--app` 前缀）。已用基线版覆盖，构建随之从 496.9 KiB 涨到 604.4 KiB，测试仍 246/0。这 3 个文件之外，全仓没有别的「比基线还旧」的文件。
2. **Chrome 的 V8 code cache 里有最新构建的样式**：`%LOCALAPPDATA%\Google\Chrome\User Data\Default\Code Cache\js\cb3af91f35269ede_0`（7.1 MB，mtime 2026-12-20 17:57）里存着运行中插件的脚本缓存。**能抽出 CSS 文本，抽不出 JS 逻辑**（`jsx(` / `__jsx` 已不存在，只剩字节码与字符串表）：

| 抽出的样式 | 行数 | 与树内文件共享规则 |
| --- | --- | --- |
| `.recovered/codecache/market.css` | 4653 | 1 / 676 |
| `.recovered/codecache/panel.css` | 3634 | 132 / 527 |
| `.recovered/codecache/share.css` | 987 | 1 / 148 |
| `.recovered/codecache/share-import.css` | 702 | 10 / 104 |

   它**比基线更旧**（panel 3634 < 4461），只作对照存档，未启用。`src/styles/share.css` / `share-import.css` 的日志还原版反而是更新的一版，保持现状。

## 八、恢复手法（可复现）

- 工具目录：`E:\AgentsWs\dsh-so-projects\_recover-tools`。`reconstruct2.mjs` 用三种候选（`anchor:write` / `anchor:read-full` / `base+edits`）按 `fails*400 + |len-T|` 打分取最优；`T` = 该文件在日志里最后观测到的最大行号。
- 产出：**442 个文件**，其中 406 个 `exact`、24 个 `fuzzy`、12 个 `poor`。
- `stitch*.mjs`（跨 read 拼接）与 `tailfill.mjs`（尾部续接，需 ≥5 行逐行相等）实测**救不回**最新版：缺的尾部不是被截断，而是由脚本写入、根本没进日志。

## 九、建议

1. 先把 `git add -A && git commit`（或按目录分批）做成一个「恢复基线」提交，之后任何补全都有 diff 可比。
2. 补 `share-import.tsx` 与 `account-data.ts` 时以 `src/api/cloud.ts` 的类型为准，别凭记忆写。
3. 以后别只留工作区 `.git`：至少推一个远端，或每天 `git bundle create backup.bundle --all`。

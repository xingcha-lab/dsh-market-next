---
name: verify-dsh-market
description: 驱动本仓库的 DSH 插件市场（dsh-market-next）Web 面板做端到端验证：通过隔离 DSH 实例、本地 npm registry 与真实 Chrome/CDP 验证更新流程。改动插件市场 UI、host 路由、自更新/预下载或安装进度时使用。
---

# Verify DSH Market

用真实 DSH 进程、真实浏览器 CDP 和本地 npm registry 验证当前工作区的插件市场构建产物（`client.js`、`host/` 等）。所有状态都在仓库的 `.tmp/verify-dsh-market/` 内：自定义 `DSH_HOME`、自定义 profile `market-verify`、独立 pnpm store 与 metadata cache、无头 Chrome。**绝不操作真实 3080 实例或 `%USERPROFILE%\.dsh`。**

在仓库根目录（`E:\AgentsWs\dsh-so-projects\dsh-market`）执行以下命令；脚本自己解析仓库根目录。

## Launch

先确认没有遗留实例（`state.json` 中的 pid 都存活时 launch 会拒绝启动；端口 4873/3081/9333 被占用也会拒绝）。如果 3081 已被真实 DSH（如 DSH Pocket）占用，可用 `DSH_VERIFY_DSH_PORT`、`DSH_VERIFY_REGISTRY_PORT`、`DSH_VERIFY_CDP_PORT` 覆盖验证端口；后续 launch/doctor/drive/cleanup 要使用同一组环境变量。

```powershell
node .agents/skills/verify-dsh-market/scripts/verify.mjs launch
```

它会依次：

1. 用 `pack-fixtures.mjs` 把当前工作区打成两个市场 tarball：版本为根 `package.json` 的 `version`（base）和下一个小版本（target），另外打 `verify-dummy-plugin` 1.0.0/1.0.1。
2. 在 `127.0.0.1:4873` 启动本地 registry，写入 `.tmp/verify-dsh-market/fixtures/registry-data.json`。
3. 用 DSH rc.4 在隔离 `DSH_HOME` 创建 profile `market-verify`（从 web 默认 profile 派生），通过隔离 store 安装 base 版市场与 dummy，并把二者加入 `dsh.profile.bundles`。
4. 在 `127.0.0.1:3081` 启动 DSH（`--profile market-verify --no-open --port 3081`），从日志解析带 token 的 GUI URL。
5. 启动无头 Chrome（CDP `127.0.0.1:9333`，profile 在 `.tmp/verify-dsh-market/browser-profile`），打开 `about:blank`。

就绪信号：命令打印 `Launched verification instance <runId>`、dsh token URL 和三个 pid，并写入 `.tmp/verify-dsh-market/state.json`。日志落在证据目录的 `launch-*.log`。需要 Node 24、保留的 DSH 0.3.0-rc.4、pnpm 和本机 Chrome；解析顺序在 `scripts/verify-lib.mjs`。

## Doctor

每一轮 drive 前先运行只读体检：

```powershell
node .agents/skills/verify-dsh-market/scripts/verify.mjs doctor
```

当前 21 项检查：三个 pid 存活、端口 4873/3081/9333 在监听、profile/fixtures/registry 日志存在、registry `/-/ping` 与 `/__mode` 可读、DSH 端口返回 host 壳（带 token 前 401 也算正常）、CDP 版本与页面 target 可驱动、profile 依赖与 `node_modules` 中版本等于 fixture base、bundles 含市场和 dummy。全部 PASS 才运行 drive；失败时先 `cleanup` 再 `launch`。

## Drive

```powershell
# 只看市场自身更新（34 项断言，9 个阶段）
node .agents/skills/verify-dsh-market/scripts/verify.mjs drive --feature self

# 只看普通插件更新（verify-dummy-plugin）
node .agents/skills/verify-dsh-market/scripts/verify.mjs drive --feature other

# 只看一键更新（市场自身 + 普通插件混合批量）
node .agents/skills/verify-dsh-market/scripts/verify.mjs drive --feature update-all

# 在同一隔离实例里连续跑两者（先 self 后 other）
node .agents/skills/verify-dsh-market/scripts/verify.mjs drive --feature all
```

驱动方式：通过 CDP 连接真实 Chrome 页面，不直接调用 React/JS 内部接口。

- 打开市场：点侧栏 `button.dsh-market-next-footer-entry`，等 `.dsm-nav-item`。
- 更新页：点文本以「更新」开头的 `.dsm-nav-item`，标题区 `.dsm-view-head-actions button` 里按文本查找 `一键更新` 或 `检查更新`；更新行是 `.dsm-update-row`，行内更新按钮 `.dsm-btn--update` 或文本「更新」。
- 弹窗：`[role="dialog"]`；通过 `clickDialogButton(page, text)` 点击「更新」「重试」「取消」「立即安装」。进度面板选择器是 `.dsh-market-next__install-progress` 和 `.dsh-market-next__install-progress-error`。
- 顶栏提醒：`.dsm-update-alert`。
- Host prefetch 状态：在页面里 fetch `/dsh-market-next/api/prefetch-status?id=prefetch-1..N`（`hostPrefetchJobs`）。
- Registry 行为：`setRegistryMode({ delayMs, failPackage, failStatus })` 向本地 registry `POST /__mode`；`readRegistryLog(state.registryLog)` 读取请求日志验证真实 tarball 下载次数。

`--feature self` 的阶段顺序（每阶段由 `capture()` 落一张 PNG + 一个 JSON）：

1. 初始更新页（01），断言 profile 仍是 base、市场行显示 target、顶栏有更新提醒。
2. 确认弹窗（02）：文案包含 `更新 dsh-market-next 到 v<target>？` 和 `这会把 ... 从 v<base> 替换为 v<target>。`
3. 失败下载：将 registry 设为 `failPackage='dsh-market-next', failStatus=404` 后点「更新」，断言弹窗显示「下载失败」且错误非空、市场面板仍打开、profile 未变、prefetch job 记为失败（03）。
4. 重试慢速下载：registry `delayMs=6000`，点「重试」，断言新 prefetch job 为 running、进度文案含「正在下载…」「下载完成前，市场不会被替换」、显示 `dsh-market-next@<target>` 和「取消下载」、市场仍打开且仍在 base（04）。
5. 就绪弹窗：等 `更新已下载：dsh-market-next v<target>`（05），断言有「立即安装」「取消」，文案包含「已准备好，安装时会替换当前版本」，profile 仍在 base，job phase=done 且 exitCode=0；registry 日志中目标 tarball 恰好一次 200、一次 404。
6. 取消与顶栏重开：点「取消」关闭弹窗（06），断言顶栏提醒仍在、市场仍打开、profile 未变、job 列表未变；再点 `.dsm-update-alert` 重新弹出 ready（07），复用同一个 done job、不新增 job、仍不安装。
7. 立即安装：registry 恢复正常后点「立即安装」，轮询 profile 依赖、`node_modules` 版本和 bundles 直到变成 target（08）；断言安装阶段没有再请求市场 tarball，但有元数据请求。
8. 重载并复查：重新导航后打开更新页（09），断言市场自身从列表消失、顶栏提醒消失、profile 仍为 target。

`--feature other` 用 `verify-dummy-plugin` 验证普通更新仍走原来的替换弹窗、无自更新下载 UI、市场不被卸载或关闭、不会新建 prefetch job、dummy 通过 registry 安装到 target、重载后从更新列表消失。

`--feature update-all` 在同时存在市场自身更新与普通插件更新时点标题区「一键更新」：确认弹窗列出两个插件及版本变化（14）；确认后先顺序更新普通插件，标题按钮显示 `更新中 1/1…` 且更新控件禁用、不提前出现自更新下载 UI（15）；普通插件到 target 后市场仍为 base，再自动进入市场自身下载并弹出「更新已下载」就绪提示（16）；点「立即安装」后市场与普通插件都到 target（17）；重载后两行都消失、顶栏提醒消失（18）。

## Evidence

每次 `launch` 生成唯一 runId，证据保存在 `.tmp/verify-dsh-market/evidence/<runId>/`：

- `01-updates-page` … `09-self-after-reload`（self）、`10-other-confirm` … `13-other-after-reload`（other）或 `14-bulk-confirm` … `18-bulk-after-reload`（update-all）：`.png` 截图和同名 `.json` 快照；JSON 含当前 profile 依赖/版本/bundles、prefetch jobs、registry mode 与请求日志、弹窗文本和页面正文片段。
- `summary.json`：所有断言的名称、pass、detail，以及 `passed`、failure、最终 profile 和 jobs。失败时为 `passed:false` 并写 `failure.png`、`failure.json`。
- `launch-*.log`、`launch-*.json` 与 `cleanup.json`。

证明标准：既看 UI 快照，也看真实副作用——profile 的 `package.json`（依赖、`dsh.profile.bundles`）、profile `node_modules` 中安装版本、registry 请求日志中的 tarball 次数、Host prefetch job 状态。不要只信任按钮状态或删除断言；registry 是生产边界的真实本地实现，不 mock 市场客户端。

## Cleanup

```powershell
node .agents/skills/verify-dsh-market/scripts/verify.mjs cleanup
```

只操作 `state.json` 记录的三个 pid：先通过 CDP 让无头 Chrome 正常关闭，再对仍存活的记录进程逐个 `taskkill /PID <pid> /T /F`，然后删除 `.tmp/verify-dsh-market/` 下的临时目录（home/profile、fixtures、browser-profile、pnpm-store、registry 日志、state.json）。**证据目录不删除。** 清理结果写到证据目录的 `cleanup.json`；若仍有残留会在输出中列出并以非零退出。若报告 `browser-profile: EPERM`，说明 Chromium 仍在释放 GCM 文件，先确认残留进程已退出，等几秒后重跑 cleanup（不要误删其他目录）。失败的 drive 也必须运行 cleanup，再重新 launch。

绝不要按进程名杀 Chrome 或 DSH，也不要清理真实 home/profile。

## Helpers

所有脚本位于 `.agents/skills/verify-dsh-market/scripts/`：

- `verify.mjs <launch|doctor|drive|cleanup> [--feature self|other|all]`：唯一的端到端入口，实现上述全部步骤。`drive` 需要已有运行实例和 `state.json`。
- `pack-fixtures.mjs <outDir>`：把当前仓库打包为 base/target 两版市场 tarball 和 dummy 插件两版 tarball，并写出 `registry-data.json`、`fixture-meta.json`（base 取自根 `package.json` 的 `version`，target 为 patch+1）。
- `registry-server.mjs <dataFile> <port> <logPath>`：本地 npm registry；`GET /-/ping`、`GET /__log`、`POST /__mode`（`{delayMs,failPackage,failStatus}`）和包元数据/tarball 路由。launch 自动启动；手动调试：`node .agents/skills/verify-dsh-market/scripts/registry-server.mjs .tmp/verify-dsh-market/fixtures/registry-data.json 4873 .tmp/verify-dsh-market/registry-requests.log`。
- `cdp.mjs`：`connect(port)`（evaluate/navigate/screenshot/clickPoint/close）、`waitFor`、`getJson`、`closeBrowser(port)`。
- `verify-lib.mjs`：路径常量（`rootDir`、`profileDir`、`PORTS` 等）、`childEnv`、`runPnpm`、`isProcessAlive`、`killPidTree`、`portOpen`、`httpJson`、`readProfileState`、`readRegistryLog`、`removeScratch`。

## Gotchas

- **drive 期间不要手动改 registry `/__mode` 或发 tarball 请求**：计数断言期望下载阶段恰好一次 404 + 一次 200，手动请求会污染日志。
- 一次实例只能干净地走一次 self/base 流程：安装完成后 profile 已在 target；要重跑就 `cleanup` 后重新 `launch`（不要复用旧 pnpm-store，脚本每次隔离 store 也是为避免 tarball 缓存掩盖下载）。
- 真实自更新默认走 DSH `updateBundle` 的 HMR 路径，重载瞬间 `document.body` 可能短暂为 null；脚本用 `waitFor(readyState === 'complete' && document.body)` 处理。
- base/target 由根 `package.json` 动态决定；改版本号后 fixture 与证据中的版本会随之变化，不要硬编码 0.2.3/0.2.4。
- 不要用真实 3080 实例验证自更新：会替换正在运行的市场并重启客户端。

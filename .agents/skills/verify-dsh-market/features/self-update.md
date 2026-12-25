# 市场自身更新：先下载、后立即安装

## Sub-features

- 确认更新市场自身：标题「更新 dsh-market-next 到 v<target>？」，正文「这会把 dsh-market-next 从 v<base> 替换为 v<target>。」。
- 下载阶段：调用 Host `/prefetch`，市场面板保持打开，显示 `正在下载…`、目标 spec 与「取消下载」；进度面板文案说明「下载完成前，市场不会被替换」。
- 下载失败：预下载 404 等失败时显示「下载失败」与非空错误，不修改 profile，可点「重试」；job 记录为失败。
- 下载完成：显示「更新已下载：dsh-market-next v<target>」和「立即安装」「取消」；此时 profile 和 `node_modules` 仍为 base，job 为 done/exitCode 0。
- 取消就绪弹窗：不安装；顶栏 `.dsm-update-alert` 仍在，再次点击会复用同一个 done job 打开「更新已下载」弹窗，不重新下载。
- 立即安装：点「立即安装」后才替换 profile 依赖、`dsh.profile.bundles` 与安装版本到 target，安装阶段不再请求市场 tarball。
- 重载复查：更新页不再列出市场自身，顶栏更新提醒消失。

## How to get to it (user POV)

1. 在 DSH 打开插件市场侧栏入口（`button.dsh-market-next-footer-entry`），进入更新页（导航「更新」）或直接点顶栏更新提醒 `.dsm-update-alert`。
2. 点击 `dsh-market-next` 更新行的「更新」，在确认弹窗点「更新」。
3. 下载期间市场保持可用并显示进度；下载完成弹出「更新已下载」。
4. 取消后可从顶栏提醒再次打开；准备就绪后点「立即安装」，等待市场替换并重载。

## Driving it with verify.mjs

```powershell
node .agents/skills/verify-dsh-market/scripts/verify.mjs launch
node .agents/skills/verify-dsh-market/scripts/verify.mjs doctor
node .agents/skills/verify-dsh-market/scripts/verify.mjs drive --feature self
node .agents/skills/verify-dsh-market/scripts/verify.mjs cleanup
```

`drive --feature self` 覆盖 01–09 共 9 个证据阶段和 34 项断言。直接证据：`summary.json`、`02-self-confirm` 至 `09-self-after-reload` 的 PNG/JSON，以及其中记录的 profile 状态、prefetch jobs、registry 请求日志。关键断言包括：失败下载后 profile 仍在 base 且市场仍打开；重试产生新 running job；下载阶段目标 tarball 恰好一次 200（加上失败阶段一次 404）；取消后 job 列表不变；顶栏重开后复用同一 job 且不新增；「立即安装」阶段 registry 无新 tarball 请求但 profile 变为 target；重载后提醒和更新行消失。

## Gotchas

- 该流程只适用于市场自身 bundle；普通插件更新不走预下载（见 [other-plugin-update.md](other-plugin-update.md)）。
- 自更新依赖 Host 新增的 `/prefetch` 等路由，运行实例必须是新启动的 DSH 进程；老进程没有这些路由会 404。
- `drive --feature self` 会真实替换隔离 profile 中的市场并触发浏览器重载，只能对 `market-verify` 隔离实例运行，绝不能在真实 3080 实例上驱动。
- 不要在 drive 期间改 `POST /__mode` 或额外请求市场 tarball：下载阶段严格计数会失败。
- 下载完成但尚未点「立即安装」时 profile 故意保持 base；这是设计行为，不是安装失败。

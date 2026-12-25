# 普通插件更新直接替换

## Sub-features

- 更新页显示可更新插件行与目标版本。
- 确认弹窗使用普通替换文案：「这会把 verify-dummy-plugin 从 v<base> 替换为 v<target>。」
- 更新过程不显示市场自更新的下载进度 UI（无「正在下载更新…」「更新已下载：」、无 `.dsh-market-next__install-progress`）。
- 市场面板保持打开且市场 bundle 保持在 profile 中。
- dummy 插件通过 registry 安装到 target 并保持启用；不创建 prefetch job。

## How to get to it (user POV)

在更新页找到普通插件行（验证夹具为 `verify-dummy-plugin`），点「更新」，在替换确认弹窗点「更新」，等待安装完成；市场保持可用，重载后该插件从更新列表消失。

## Driving it with verify.mjs

```powershell
node .agents/skills/verify-dsh-market/scripts/verify.mjs drive --feature other
```

该模式需要隔离实例处于 base（可先 `launch`/`doctor`）。脚本把 registry 设为 `delayMs=1500`，点击 dummy 行的更新并检查 10–13 阶段：普通确认文案（10）、安装中无自更新 UI 且市场仍打开/仍在 bundles、dummy 经 registry tarball 安装到 target 且 prefetch job 列表不变（11–12）、重载后 dummy 从更新列表消失（13）。证据落在同一 `evidence/<runId>/`，结果写入 `summary.json`。

## Gotchas

- 若实例之前跑过 `drive --feature self`，市场已是 target；`--feature all` 会在 self 之后的同一实例继续验证 other，最后重载断言会检查市场提醒已消失。单独的 `--feature other` 仍期望初始更新行包含 dummy。
- 该流程不验证自更新「先下载后安装」；dummy 更新通过 DSH 正常 `updateBundle` 替换。
- 不要在驱动中手动操作 registry，否则 tarball 与 job 断言会受污染。

# 更新页与顶栏更新提醒

## Sub-features

- 侧栏市场入口打开面板；导航切到「更新」页并触发「检查更新」。
- 更新页列出可更新插件（市场自身和/或普通插件）。
- 有更新时顶栏图标区显示 `.dsm-update-alert`；市场自身已更新后该提醒消失，插件仍最新时保持存在。

## How to get to it (user POV)

打开 DSH Web 后点击侧栏「插件市场」，在面板内点「更新」查看更新页；市场有可用版本时顶栏图标区最左侧出现更新提醒，点击可打开市场自更新确认/就绪弹窗。

## Driving it with verify.mjs

```powershell
# 在已 launch + doctor 的隔离实例上
node .agents/skills/verify-dsh-market/scripts/verify.mjs drive --feature self
```

`drive` 开始时通过真实点击打开市场与更新页并等待 `.dsm-update-row`；self 流程第 01 阶段断言市场行显示 target 且顶栏提醒文本含 `v<target>`，第 06/07 阶段断言取消就绪弹窗后提醒仍可点击、点击后重新打开弹窗，第 09 阶段断言重载后市场行与提醒都消失。证据为 `01-updates-page`、`06-self-cancelled`、`07-self-reopened`、`09-self-after-reload` 的 PNG/JSON。

## Gotchas

- 更新列表与提醒来自市场和远端元数据；验证用本地 registry 的 base/target 夹具，不访问真实 npm 网络。
- 市场自身更新后必须重载页面才看到提醒消失，脚本在 `09-self-after-reload` 中执行 reload。
- 不要把「提醒消失」误判为已安装：只有 profile 依赖/版本/bundles 变为 target 才代表安装成功。

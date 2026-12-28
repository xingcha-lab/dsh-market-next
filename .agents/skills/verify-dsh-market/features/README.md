# dsh-market-next 功能验证地图

本目录把插件市场的用户可见流程映射到 `.agents/skills/verify-dsh-market/scripts/verify.mjs` 的驱动与证据。

| 功能 | 文件 | 覆盖的验证入口 |
| --- | --- | --- |
| 市场自身更新：先下载、后立即安装 | [self-update.md](self-update.md) | `drive --feature self` |
| 普通插件更新直接替换 | [other-plugin-update.md](other-plugin-update.md) | `drive --feature other` |
| 更新页一键更新（普通插件顺序更新后接市场自身下载） | `.agents/skills/verify-dsh-market/scripts/verify.mjs` | `drive --feature update-all` |
| 更新页与顶栏更新提醒 | [updates-page-and-reminder.md](updates-page-and-reminder.md) | `drive --feature self|other|all`（前两阶段） |

最近一次真实跑通的端到端验证（2026-12-28）：runId `20261228-231005`，`launch` → `doctor` 21/21 → `drive --feature all`（self + other）46/46；runId `20261228-231303`，`launch` → `doctor` 21/21 → `drive --feature update-all` 13/13。证据保留在 `.tmp/verify-dsh-market/evidence/` 下对应 runId 目录。

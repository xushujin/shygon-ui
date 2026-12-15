# AI 编程助手接入规范

Shygon UI 原生为 AI 辅助开发优化，在仓库根目录提供 [`llms.txt`](https://github.com) 与单文件上下文规范 `docs/AI_GUIDE.md`。

## 快速用法

将仓库中的 `docs/AI_GUIDE.md` 附加给 Claude Code、Cursor、Windsurf 或 Copilot，并附带你的业务需求即可零幻觉生成 100% 符合 Shygon UI 规范的页面代码：

> 请阅读 `docs/AI_GUIDE.md`，严格遵守 `--sg-*` 变量体系与扁平化 2.0 质感，使用 `@shygon/admin-ui`（或 `@shygon/mobile-ui`）帮我搭建【你的业务页面】。

## 核心约束速览

1. 绝不硬编码 `#ffffff` / `#000000` 或冷灰/科技蓝，全部使用 `@shygon/tokens` 语义 CSS 变量；
2. 仅使用白名单内 127 枚已验证组件（Web 68 + `SAdminShell`、Mobile 59）；
3. 根组件挂载 `<SToastContainer />` / `<SNotificationContainer />` / `<SBackTop />`（Web）或 `<SmToast />`（Mobile）。

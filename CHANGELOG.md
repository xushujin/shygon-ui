# Changelog

All notable changes to **Shygon UI** are documented in this file.

## [1.0.0] - 2026-12-16

### Added
- **5 包 Monorepo 开源体系**：
  - `@shygon/tokens`：暖茶森绿（`#2F6E51`）× 清润亚麻（`#F3F4EE`）亮色与暮林松烟（`#121714`）暗色双主题变量、Flat 2.0 陶瓷渐变表面、动态反白浮层变量 `--sg-bg-inverse`、透明悬浮玻璃变量 `--sg-float-glass-*`、表格暗亮斑马纹变量 `--sg-table-stripe`、有机弹簧物理曲线、RTL 支持及 4 语言包（`zhCN` / `zhTW` / `enUS` / `jaJP`）。
  - `@shygon/admin-ui`（**72 个导出组件**，含 `SAdminShell` 与 `STreeNode`）：覆盖基础通用（含 `SCopyText` / `SSplitter` / `SWatermark`）、表单与异步校验引擎（`SForm` / `SFormItem` / `SAutoComplete` / `SDateRangePicker` / 支持 10+ 级超深路径搜索与面包屑滑移的 `SCascader` / `STransfer`）、数据展示与 8 套零依赖 SVG 图表（`STable` Pro 密度与列设置工具条 / `SVirtualList` 万行虚拟列表 / `SQRCode` / `STree` / `SImagePreview`）、二级可调宽可排序侧栏、`KeepAlive` 可排序多标签栏（透明悬浮胶囊右键/批量操作菜单）、多语言 `SConfigProvider`、实时调音台、`STour` 漫游、`⌘K` 指令面板、小火箭回顶、`confirmModal()` 与 `ShygonAdminResolver()`。
  - `@shygon/mobile-ui`（**62 个组件**）：统一 Flat 2.0 暖瓷质感、8 套触控图表、可点击/拖拽滑行且停滑自动恢复的悬浮毛玻璃底栏（双环光晕波 + 360° 图标旋转）、小火箭回顶、支持 10+ 级深层路径搜索与横向滑动标签的 `SmCascader`、`SmUploader`、`SmTreeSelect`、`SmPopover`、`SmList` 上拉加载、`SmPickerGroup`、`SmSignature` 手写签章、6 位安全数字键盘、三档磁吸悬浮面板、防穿透滚动锁、`confirmDialog()` 与 `ShygonMobileResolver()`。
  - `@shygon/nuxt`：Nuxt 3 官方集成模块（自动注入样式与 SSR `data-theme` 防闪烁）。
  - `@shygon/cli`：零依赖命令行脚手架（`shygon init` / `shygon doctor`）。
- **工程质量与开源生态**：
  - ESM + CJS + UMD + `dist/es/` 组件级拆包 + 无别名泄漏 `.d.ts` + Volar `global.d.ts`；
  - ESLint 10（0 error / 0 warning）、Vitest + `@vue/test-utils` + `@vue/server-renderer`（28/28 单测与 SSR 认证）、真实 `.tgz` 消费端冒烟测试 `smoke:pack`；
  - VitePress 交互式文档站与在线 Props 演练场、GitHub Actions 6 阶段 CI / Pages 自动部署 / npm 自动发版、Issue & PR 模板、`SECURITY.md` 与 AI 接入规范（`llms.txt` + `docs/AI_GUIDE.md`）。

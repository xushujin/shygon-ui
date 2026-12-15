# Changelog

All notable changes to **Shygon UI** are documented in this file.

## [2.0.0] - 2026-12-15

### Added
- **组件级按需 Subpath 构建（`dist/es/`）**：双端新增 `vite.es.config.ts`（`preserveModules` + `cssCodeSplit: true`），输出单组件 `.mjs` 与独立 `.css` 样式，同步导出 `./es/*`。
- **生产极端场景组件**：
  - `SVirtualList`（`@shygon/admin-ui`）：10,000+ 行高性能窗口虚拟滚动列表。
  - `SDateRangePicker`（`@shygon/admin-ui`）：双月区间日期选择器（内置近 7/30/90 天快捷项与中英 i18n）。
  - `SmPickerGroup`（`@shygon/mobile-ui`）：移动端多列组合选择器。
- **全组件浮层防裁切、i18n 与 RTL 收口**：`SCascader`、`STimePicker`、`SColorPicker` 升级至 `Teleport` + `useFloating`；`SEmpty`、`SmEmpty`、`SmCalendar` 接入双语语言包；`SConfigProvider` 支持 `dir="ltr" | "rtl"`。
- **ESLint 10 + 真实 `.tgz` 消费端冒烟测试 + Vue SSR 测试**：
  - 新增 `eslint.config.mjs`（0 error / 0 warning）；
  - 新增 `tests/ssr-and-v2.spec.ts`（`vue/server-renderer` 双端 SSR 认证 + 新组件单测，累计 19/19 全通过）；
  - 新增 `scripts/smoke-pack.mjs`（真实 `npm pack` 打包三包并验证导出与 `.d.ts` 无别名泄漏，同步修复 `global.d.ts` 复制与 `@shygon/tokens` 严格 ESM `.js` 后缀）。
- **VitePress 交互式文档站（`docs-site/`）**：内嵌真实可交互 Web 与移动端组件演练及暗/浅主题联动，并接入 `.github/workflows/ci.yml` 六阶段全量门禁。

## [1.1.0] - 2026-12-15

### Added
- **P0 生产核心能力**：
  - `SForm` + `SFormItem`：声明式同步/异步表单校验引擎（`required` / `min` / `max` / `pattern` / 异步 `validator` / `validate()` / `resetFields()` / 自动滚至首个报错项）。
  - `STable`：企业级通用数据表格（列排序、左右固定列、多选与半选全选、行展开、自定义单元格插槽、`SSpin` 加载层与多语言空态）。
  - `SConfigProvider` / `SmConfigProvider` + `zhCN` / `enUS` 语言包（`SThemeCustomizer` 支持实时中英切换）。
  - 命令式确认弹窗 API：`confirmModal()`（Web，支持异步 `onOk` 自动按钮加载态）与 `confirmDialog()`（Mobile）。
  - `SmList`：移动端 `IntersectionObserver` 触底上拉加载更多列表（加载态、失败重试、到底态）。
- **P1 浮层定位、无障碍与自动引入**：
  - `useFloating()` + 全局 `nextZIndex()`：`SSelect`、`SDatePicker`、`SDropdown`、`SPopconfirm` 全部升级为 `Teleport to="body"` + 视口边缘自动翻转防裁切。
  - `useFocusTrap()`：`SModal` 与 `SDrawer` 支持 `Tab` 焦点陷阱与关闭后焦点归还；`SSelect`、`SDropdown` 支持完整键盘方向键与回车选择。
  - `useScrollLock()`：`SmSheet`、`SmDialog`、`SmActionSheet`、`SmShareSheet` 启用底层滚动防穿透锁。
  - 官方 `unplugin-vue-components` Resolver：`ShygonAdminResolver()` 与 `ShygonMobileResolver()`。
- **P2 自动化测试与 CI 门禁**：
  - 接入 **Vitest + `@vue/test-utils` + `jsdom`**，建立双端核心组件单元测试套件（14 个用例全通过）。
  - 新增 GitHub Actions CI 工作流（`.github/workflows/ci.yml`），自动执行 `typecheck` + `test` + `build`。

## [1.0.0] - 2026-12-15

### Added
- **`@shygon/tokens`**:
  - Warm Tea Forest (`#2F6E51`) × Sage Linen (`#F3F4EE`) Light theme & Dusk Pine Forest (`#121714`) Warm Dark theme.
  - Unified Flat 2.0 ceramic surface gradients (`--sg-surface-grad`, `--sg-elevated-grad`, `--sg-soft-grad`, `--sg-amber-grad`, `--sg-clay-grad`, `--sg-forest-grad`), 1px rim lights, concentric radius scale, and 3 calibrated cubic-bezier motion curves.
- **`@shygon/admin-ui` (62 components + `SAdminShell`)**:
  - Complete enterprise Web component suite across General, Form, Data Display, Charts (8 zero-dependency SVG charts), Navigation, Multi-Tab Bar (`SPageTabs`), Guided Tour (`STour`), Command Palette (`⌘K`), Live Theme Customizer (`SThemeCustomizer`), and Feedback.
  - Resizable & reorderable 2-level collapsible sidebar with gliding highlight indicator, halo ripple arrival, and rocket back-to-top (`SBackTop`).
  - Dual-format ESM/CJS library build, extracted `style.css`, TypeScript `.d.ts` declarations, `withInstall` per-component plugin support, and Volar `GlobalComponents` type augmentation.
- **`@shygon/mobile-ui` (56 components)**:
  - Unified Flat 2.0 tactile mobile components with 44px+ touch ergonomics, 8 mobile touch charts, gliding/draggable bottom tab bar (`SmTabBar`) with scroll-to-hide/idle-restore, halo ripple wave & 360° icon spin, rocket back-to-top (`SmBackTop`), canvas signature pad (`SmSignature`), 6-digit passcode + security keyboard (`SmPasscodeInput`), 3-anchor floating panel (`SmFloatingPanel`), swipe cell (`SmSwipeCell`), pull refresh (`SmPullRefresh`), and desktop phone preview stage.
  - Dual-format ESM/CJS library build, extracted `style.css`, `.d.ts` declarations, `withInstall`, and Volar `GlobalComponents` augmentation.

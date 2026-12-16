# Shygon UI Design System

> **暖茶森绿 × 清润亚麻 · 扁平化 2.0（Flat 2.0）跨端设计语言与 Vue 3 旗舰组件库（共 134 个组件）**

## 核心设计支柱

1. **温暖与差异化（Warm Tea Forest × Sage Linen）**
   - 底层画布采用带极微弱森系底调的「清润亚麻 `#F3F4EE`」、「浅茶灰沙 `#EAECE4`」与「象牙暖瓷 `#FCFCF9`」，叠加 2.4% 亚麻纸纹微噪点，零纯白/纯黑视觉压迫。
   - 品牌主色选用「暖茶森绿 `#2F6E51`」，辅以「暖杉琥珀 `#C4833F`」「温润陶土 `#C26148`」「嫩苔青 `#52874A`」「远山青 `#457780`」。
   - 内置 **晨露亚麻（Light）** 与 **暮林松烟（Warm Dark `#121714`）** 双主题，并提供实时 **设计系统调音台（`SThemeCustomizer`）** 动态切换主色倾向、同心圆角性格与纸纹开关。

2. **扁平化 2.0（Flat 2.0 Tactile Craft）**
   - **1px 暖光顶描边（Rim Light）**：核心浮层与按钮采用 `inset 0 1px 0 var(--sg-rim-light)` 与统一陶瓷微渐变表面 Token（`--sg-surface-grad` / `--sg-elevated-grad` / `--sg-soft-grad` 等）。
   - **松烟暖调多层次阴影**：以低饱和松烟投影取代冷黑生硬投影。
   - **同心圆角法则（Concentric Radius）**：外容器与内部元素曲率和谐嵌套。

3. **有机动效体系（Organic Motion）**
   - `--sg-ease-tactile`: `cubic-bezier(0.22, 1, 0.36, 1)`
   - `--sg-ease-spring`: `cubic-bezier(0.34, 1.56, 0.64, 1)`
   - `--sg-ease-out-expo`: `cubic-bezier(0.16, 1, 0.3, 1)`
   - 显式无障碍降级开关：`[data-reduced-motion="true"]`

## 组件全景清单（共 134 个组件）

### Web 管理端 (`@shygon/admin-ui` · 72 个组件，含 `SAdminShell`)
支持按需导入、`dist/es/` 拆包、`ShygonAdminResolver()` 自动引入或全量注册：`app.use(ShygonAdminUI)`

- **基础与通用 (8)**：`SIcon`、`SButton`、`SCard`、`SDivider`、`SKbd`、`SCopyText`、`SSplitter`、`SWatermark`
- **表单与数据录入 (19)**：`SForm`、`SFormItem`、`SInput`、`SAutoComplete`、`STextarea`、`SSelect`、`SCascader`、`STransfer`、`SCheckbox`、`SRadioGroup`、`SSwitch`、`SInputNumber`、`SSlider`、`SRate`、`SDatePicker`、`SDateRangePicker`、`STimePicker`、`SColorPicker`、`SUpload`
- **数据展示与可视化 (24)**：`STable`（排序/固定列/展开/密度与列设置）、`SVirtualList`（万行虚拟滚动）、`SQRCode`、`SBadge`、`STag`、`SAvatar`、`SProgress`、`SCollapse`、`STree`、`SImagePreview`、`SDescriptions`、`SStatistic`、`STimeline`、`SEmpty`、`SSkeleton`、`STooltip`、`SSparkline`、`SChartArea`、`SBarChart`、`SDonutChart`、`SRadarChart`、`SHeatmapChart`、`SFunnelChart`、`SGaugeChart`
- **导航、多标签与主题 (13)**：`SAdminShell`、`SConfigProvider`、`SSegmented`、`STabs`、`SPageTabs`、`SBreadcrumb`、`SSteps`、`SDropdown`、`SPagination`、`SBackTop`、`STour`、`SCommandPalette`（`⌘K`）、`SThemeCustomizer`
- **反馈与浮层 (8)**：`SAlert`、`SModal`、`SDrawer`、`SPopconfirm`、`SResult`、`SSpin`、`SToastContainer`、`SNotificationContainer`

### 移动端 H5 (`@shygon/mobile-ui` · 62 个组件)
支持按需导入、`dist/es/` 拆包、`ShygonMobileResolver()` 自动引入或全量注册：`app.use(ShygonMobileUI)`

- **基础与布局 (7)**：`SmIcon`、`SmButton`、`SmCard`、`SmTag`、`SmBadge`、`SmDivider`、`SmGrid`
- **表单与手势录入 (16)**：`SmField`、`SmSearchBar`、`SmPasscodeInput`、`SmSignature`、`SmCascader`、`SmUploader`、`SmTreeSelect`、`SmSwitch`、`SmStepper`、`SmCheckbox`、`SmRadioGroup`、`SmRate`、`SmSlider`、`SmPicker`、`SmPickerGroup`、`SmCalendar`
- **数据展示与可视化 (23)**：`SmList`、`SmAreaChart`、`SmBarChart`、`SmDonutChart`、`SmGaugeChart`、`SmRadarChart`、`SmHeatmapChart`、`SmFunnelChart`、`SmSparkline`、`SmCarousel`、`SmPullRefresh`、`SmImagePreview`、`SmCountDown`、`SmCell`、`SmCellGroup`、`SmProgressRing`、`SmLikeButton`、`SmSkeleton`、`SmCollapse`、`SmSwipeCell`、`SmSteps`、`SmEmpty`、`SmNoticeBar`
- **导航与分栏 (8)**：`SmConfigProvider`、`SmNavBar`、`SmTabs`、`SmSegmented`、`SmTabBar`、`SmIndexBar`、`SmFab`、`SmBackTop`
- **反馈与弹层 (8)**：`SmSheet`、`SmFloatingPanel`、`SmActionSheet`、`SmShareSheet`、`SmDialog`、`SmPopover`、`SmResult`、`SmToast`

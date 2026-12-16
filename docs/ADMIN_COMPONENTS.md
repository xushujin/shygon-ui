# `@shygon/admin-ui` 组件 API 速查手册

> 共 **72 个导出组件（含 `SAdminShell` 布局壳与 `STreeNode` 树递归节点）+ 4 个 Composable + `confirmModal` + `ShygonAdminResolver`**，全部支持 `withInstall` 与完整 TypeScript 推导。

## 一、基础与通用（8）

| 组件 | 说明 | 核心 Props / Slots |
| :--- | :--- | :--- |
| `SIcon` | 55+ 统一圆角线框图标 + 折叶茶印 | `name: IconName`, `size`, `strokeWidth`, `filled` |
| `SButton` | 扁平化 2.0 触感按钮（主按钮带扫面微光） | `variant` (`primary`/`secondary`/`soft`/`ghost`/`amber`/`danger`), `size`, `icon`, `iconRight`, `loading`, `pill`, `block` |
| `SCard` | 暖瓷/深林/琥珀四变体层次卡片 | `variant` (`surface`/`subtle`/`forest`/`amber`), `padding`, `hoverable`, `title`, `subtitle`; Slots: `header`/`extra`/`footer` |
| `SDivider` | 水平/竖直、实线/虚线分割线 | `orientation`, `align`, `dashed` |
| `SKbd` | 带键帽厚度的快捷键胶囊 | `keys: string[]`, `size` (`sm`/`md`) |
| `SCopyText` | 一键复制排版文本（点击对勾回弹） | `text`, `code`, `successText`, `@copy` |
| `SSplitter` | 可拖拽调整比例的双栏容器 | `v-model` (`ratio`: 百分比), `min`, `max`, `height`; Slots: `left`/`right` |
| `SWatermark` | 斜向暖茶绿防泄密水印容器 | `text`, `subtext`, `opacity` |

## 二、表单与数据录入（19）

| 组件 | 说明 | 核心 Props / v-model |
| :--- | :--- | :--- |
| `SForm` / `SFormItem` | 声明式同步/异步表单校验引擎 | `model`, `rules: FormRules`, `labelPosition`, `labelWidth`, 实例方法 `validate()` / `resetFields()` |
| `SInput` | 输入框（暖光聚焦 + 错误微震） | `v-model`, `label`, `icon`, `clearable`, `hint`, `error`, `size` |
| `SAutoComplete` | 智能联想自动补全输入框（关键词高亮） | `v-model`, `options`, `label`, `placeholder`, `@select` |
| `STextarea` | 多行文本输入（支持字数统计） | `v-model`, `label`, `rows`, `maxlength`, `showCount`, `error` |
| `SSelect` | 单选 / 多选标签 / 可搜索下拉框 | `v-model: string \| string[]`, `options: SelectOption[]`, `searchable`, `multiple` |
| `SCascader` | 多级级联选择器（支持 10+ 级超深路径：搜索直达/面包屑跳回/三栏滑移/首尾折叠） | `v-model: string[]`, `options: CascaderNode[]`, `searchable`, `maxDisplayLevels`, `showAllLevels`, `maxVisibleCols`, `checkStrictly` |
| `STransfer` | 双向搜索穿梭框 | `v-model: string[]`, `data: TransferItem[]`, `leftTitle`, `rightTitle` |
| `SCheckbox` | 复选框（含半选 `indeterminate`） | `v-model: boolean`, `label`, `indeterminate`, `disabled` |
| `SRadioGroup` | 圆点单选组 / 卡片式单选组 | `v-model: string`, `options: RadioOption[]`, `variant` (`default`/`card`), `direction` |
| `SSwitch` | 按压横向拉伸弹性开关 | `v-model: boolean`, `label`, `description`, `size` (`sm`/`md`) |
| `SInputNumber` | 阻尼数字步进输入框 | `v-model: number`, `min`, `max`, `step`, `suffix` |
| `SSlider` | 带悬浮深松气泡与刻度的滑块 | `v-model: number`, `min`, `max`, `step`, `label`, `unit`, `showMarks` |
| `SRate` | 暖杉琥珀星级评分 | `v-model: number`, `count`, `size`, `texts` |
| `SDatePicker` | 自研扁平化 2.0 日历选择器 | `v-model: string` (`YYYY-MM-DD`), `label`, `placeholder` |
| `SDateRangePicker` | 双月日期区间选择器（内置近 7/30/90 天快捷项） | `v-model: [string, string]`, `label`, `placeholder` |
| `STimePicker` | 双列时/分时间选择器 | `v-model: string` (`HH:mm`), `label`, `placeholder` |
| `SColorPicker` | 植物矿物预设色板取色器 | `v-model: string` (HEX), `label` |
| `SUpload` | 亚麻虚线拖拽上传 + 模拟进度列表 | 支持点击与拖拽多文件上传 |

## 三、数据展示与可视化（24）

| 组件 | 说明 | 核心 Props |
| :--- | :--- | :--- |
| `STable` | 企业级通用表格（排序/固定列/展开/密度与列设置） | `columns: TableColumn[]`, `data`, `selectable`, `expandable`, `showToolbar`, `density`, `v-model:selectedKeys` |
| `SVirtualList` | 10,000+ 行高性能虚拟滚动列表 | `items`, `itemHeight`, `height`, `overscan`, `keyField` |
| `SQRCode` | 原生零依赖 SVG 二维码（内置折叶印章） | `value`, `size`, `color`, `showLogo`, `caption` |
| `SBadge` | 语义胶囊徽章（支持呼吸脉冲点） | `tone` (`primary`/`moss`/`amber`/`clay`/`mist`/`neutral`), `dot`, `pulse`, `size` |
| `STag` | 可关闭 / 可点选过滤标签 | `tone`, `closable`, `checkable`, `v-model:checked`, `round` |
| `SAvatar` | 暖色方圆头像（支持在线绿点） | `name`, `tone` (`tea`/`amber`/`clay`/`mist`/`moss`), `size`, `online` |
| `SProgress` | 凹槽流光进度条 | `value` (0-100), `tone`, `label`, `showValue`, `height` |
| `SCollapse` | CSS Grid 平滑高度折叠手风琴 | `items: CollapseItem[]`, `accordion`, `defaultOpen` |
| `STree` | 递归树形控件（支持父子级联勾选） | `data: TreeNodeData[]`, `v-model:selected`, `v-model:checked`, `checkable`, `defaultExpanded` |
| `SImagePreview` | 画廊缩略图 + 深林毛玻璃大图灯箱 | `items: GalleryArtwork[]`（支持缩放、旋转、键盘 `←/→/+/-/ESC`） |
| `SDescriptions` | 详情键值对网格描述列表 | `items: DescItem[]`, `columns` (`1`/`2`/`3`) |
| `SStatistic` | 缓动递增统计数值卡 | `label`, `value`, `prefix`, `suffix`, `precision`, `trend`, `trendPositive` |
| `STimeline` | 暖意时间轴 | `items: TimelineNode[]` |
| `SEmpty` | 茶芽插画空状态 | `title`, `description`; Slot: `default`（操作按钮） |
| `SSkeleton` | 暖沙流光骨架屏 | `rows`, `avatar` |
| `STooltip` | 四方向深松烟气泡提示 | `content`, `placement` (`top`/`bottom`/`left`/`right`) |
| `SSparkline` | 迷你平滑趋势折线 | `data: number[]`, `color`, `width`, `height` |
| `SChartArea` | 双曲线平滑面积图 + 悬浮参考线浮窗 | `data: ChartPoint[]`, `primaryLabel`, `secondaryLabel`, `unit` |
| `SBarChart` | 圆角暖意柱状图 | `data: BarDatum[]`, `unit` |
| `SDonutChart` | 交互环形占比图 | `data: DonutSlice[]`, `size`, `stroke`, `centerLabel` |
| `SRadarChart` | 六维对比雷达图 | `axes: RadarAxis[]`, `currentLabel`, `baselineLabel`, `size` |
| `SHeatmapChart` | 贡献活跃热力矩阵 | `weeks` |
| `SFunnelChart` | 转化漏斗图 | `stages: FunnelStage[]` |
| `SGaugeChart` | 半圆健康度指针仪表盘 | `value` (0-100), `label`, `subtitle`, `size` |

## 四、导航、布局、多标签与主题（13）

| 组件 | 说明 | 核心 Props / Events |
| :--- | :--- | :--- |
| `SConfigProvider` | 全局国际化（4 语）、尺寸、RTL 与减弱动效上下文 | `locale` (`zh-CN`/`zh-TW`/`en-US`/`ja-JP`), `size`, `dir` (`ltr`/`rtl`), `reducedMotion`, `zIndex` |
| `SAdminShell` | 企业级管理后台布局壳 | `menuGroups: NavMenuGroup[]`, `activeView`, `tabs: WorkspaceTab[]`（含二级折叠菜单、同级拖拽调序、右侧拖拽调宽、窄轨悬浮菜单与多标签栏） |
| `SPageTabs` | 可拖拽排序多标签工作栏 | `tabs`, `activeId`, `@select`/`@close`/`@refresh`/`@closeOthers`/`@closeRight`/`@closeAll`/`@reorder` |
| `SSegmented` | 弹簧滑动暖瓷分段控件 | `v-model`, `options: SegmentOption[]`, `size`, `block` |
| `STabs` | 滑动下划线标签栏 | `v-model`, `items: TabItem[]` |
| `SBreadcrumb` | 面包屑导航 | `items: CrumbItem[]`, `@select` |
| `SSteps` | 可点击交互步骤条 | `v-model: number`, `steps: StepItem[]`, `clickable` |
| `SDropdown` | 暖瓷下拉菜单 | `items: DropdownItem[]`, `align`, `@select` |
| `SPagination` | 智能省略号分页器 | `v-model: number`, `total`, `pageSize` |
| `SBackTop` | 定制小火箭一键回顶 | `threshold`（默认 `160`） |
| `STour` | 聚光灯新手指引漫游 | `v-model: boolean`, `steps: TourStep[]` |
| `SCommandPalette` | `⌘K` 全局指令检索面板 | `v-model: boolean`, `actions: CommandAction[]` |
| `SThemeCustomizer` | 实时设计系统调音台抽屉 | `v-model: boolean`（实时调节主题、4 套主色、圆角与亚麻纸纹） |

## 五、反馈与浮层（8）& Composables（3）

- **组件**：`SAlert`、`SModal`、`SDrawer`、`SPopconfirm`、`SResult`、`SSpin`、`SToastContainer`、`SNotificationContainer`
- **Composables**：
  - `useTheme()` → `{ theme, setTheme, toggleTheme }`
  - `useToast()` → `{ toasts, push, remove }`
  - `useNotification()` → `{ items, notify, close }`

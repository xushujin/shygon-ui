# `@shygon/mobile-ui` 组件 API 速查手册

> 共 **62 个移动端 H5 组件 + 3 个 Composable + `confirmDialog` + `ShygonMobileResolver`**，全量遵循 Flat 2.0 统一暖瓷质感、拇指触控热区与全面屏安全区适配。

## 一、基础与布局（7）

| 组件 | 说明 | 核心 Props |
| :--- | :--- | :--- |
| `SmIcon` | 30+ 移动端清晰线框图标 + 折叶茶印 | `name: MobileIconName`, `size`, `filled` |
| `SmButton` | 44px+ 拇指热区触感按钮 | `variant` (`primary`/`secondary`/`soft`/`amber`/`danger`/`ghost`), `size`, `icon`, `pill`, `block`, `loading`, `disabled` |
| `SmCard` | 暖瓷/深林/琥珀/浅沙卡片 | `variant` (`surface`/`forest`/`amber`/`subtle`), `padding`, `pressable` |
| `SmTag` | 微光细描边语义标签 | `tone` (`primary`/`amber`/`clay`/`moss`/`mist`/`neutral`) |
| `SmBadge` | 角标红点 / 数字 / `99+` 封顶 | `content`, `dot`, `max`, `tone` |
| `SmDivider` | 移动端细分割线 | `dashed` |
| `SmGrid` | 3/4 列触感方圆宫格导航 | `items: GridTile[]`, `columns` (`3`/`4`), `@select` |

## 二、表单与手势录入（16）

| 组件 | 说明 | 核心 Props / v-model |
| :--- | :--- | :--- |
| `SmUploader` | 九宫格多图上传与实时预览删除 | `v-model: UploadedImage[]`, `maxCount` |
| `SmTreeSelect` | 左右双栏分类选择器 | `v-model: string`, `groups: TreeSelectGroup[]`, `height` |
| `SmPickerGroup` | 多列联动组合滚轮选择器 | `v-model:open`, `v-model: string[]`, `columns: PickerColumn[]`, `title` |
| `SmField` | 凹槽暖光输入框（支持微震校验） | `v-model`, `label`, `placeholder`, `clearable`, `maxlength`, `error` |
| `SmSearchBar` | 胶囊搜索栏（聚焦展示取消按钮） | `v-model`, `placeholder`, `showCancel`, `@search`/`@cancel` |
| `SmPasscodeInput` | 6 位验证码框 + 自研安全数字键盘 | `v-model`, `length`, `masked`, `teleport`, `@complete` |
| `SmSignature` | Retina `<canvas>` 手写茶墨签名板 | `@save(dataUrl: string)` |
| `SmCascader` | 底部多级级联钻取面板（支持 10+ 级横向滑动标签与全路径搜索直达） | `v-model:open`, `v-model: string[]`, `options: MobileCasNode[]`, `title`, `searchable` |
| `SmSwitch` | 按压横向拉伸弹性开关 | `v-model: boolean`, `disabled` |
| `SmStepper` | 凹槽阻尼步进器 | `v-model: number`, `min`, `max`, `step` |
| `SmCheckbox` | 圆形/方圆复选框（弹簧对勾） | `v-model: boolean`, `label`, `round` |
| `SmRadioGroup` | 触感单选胶囊组 | `v-model: string`, `options: MobileRadioOpt[]` |
| `SmRate` | 暖杉琥珀星级评分 | `v-model: number`, `count` |
| `SmSlider` | 拇指友好大圆点茶绿滑块 | `v-model: number`, `min`, `max`, `unit` |
| `SmPicker` | 底部弹出列表选择器 | `v-model:open`, `v-model: string`, `options: PickerOption[]`, `title` |
| `SmCalendar` | 底部弹出区间选择日历 | `v-model:open`, `v-model: [string, string]` |

## 三、数据展示与 8 套触控图表（23）

| 组件 | 说明 | 核心 Props / 交互 |
| :--- | :--- | :--- |
| `SmList` | `IntersectionObserver` 触底上拉加载更多列表 | `v-model:loading`, `v-model:error`, `finished`, `@load` |
| `SmAreaChart` | 触控滑动面积图（按住曲线左右滑动读数） | `data: MobileChartPoint[]`, `title`, `unit` |
| `SmBarChart` | 凹槽圆角柱状图（点击单柱高亮） | `data: MobileBarDatum[]`, `unit` |
| `SmDonutChart` | 交互环形占比图（点击圆环/图例联动） | `data: MobileDonutSlice[]`, `centerLabel` |
| `SmGaugeChart` | 半圆健康度指针仪表盘 | `value` (0-100), `label`, `subtitle` |
| `SmRadarChart` | 六维体验雷达图（点击顶点看详情） | `axes: MobileRadarAxis[]`, `size` |
| `SmHeatmapChart` | 11 周活跃热力矩阵（点击日期看明细） | 内置 5 阶茶芽绿梯度与交互高亮 |
| `SmFunnelChart` | 移动端转化漏斗图 | `stages: MobileFunnelStage[]` |
| `SmSparkline` | 迷你 KPI 趋势折线 | `data: number[]`, `color`, `width`, `height` |
| `SmCarousel` | 手势拖拽轮播图 + 变形胶囊指示点 | `slides: CarouselSlide[]`, `autoplay`, `interval` |
| `SmPullRefresh` | 阻尼下拉刷新容器 + 折叶茶印旋转 | `@refresh`; Scoped Slot: `{ trigger, loading }` |
| `SmImagePreview` | 缩略图 + 全屏轻点缩放预览器 | `items: MobilePoster[]`, `teleport` |
| `SmCountDown` | 深松绿/琥珀翻页倒计时 | `seconds`, `autoStart`（含暂停/继续/重置） |
| `SmCell` / `SmCellGroup` | 分组圆角暖瓷列表项 | `title`, `subtitle`, `value`, `icon`, `iconTone`, `chevron`, `clickable` |
| `SmProgressRing` | 渐变圆环进度指示器 | `value`, `size`, `stroke`, `onDark`, `label` |
| `SmLikeButton` | 点赞按钮（绽放 6 枚微粒火花） | `v-model: boolean`, `count` |
| `SmSkeleton` | 暖沙流光骨架屏 | `lines` |
| `SmCollapse` | 平滑手风琴折叠面板 | `items: MobileCollapseItem[]` |
| `SmSwipeCell` | 左滑露出「收藏 / 删除」操作列表项 | `title`, `subtitle`, `time`, `@favorite`/`@delete` |
| `SmSteps` | 纵向物流/进度步骤条 | `steps: MobileStep[]` |
| `SmEmpty` | 茶芽插画空状态 | `title`, `description` |
| `SmNoticeBar` | 可关闭温暖通告栏 | `text`, `tone` (`amber`/`primary`), `closable` |

## 四、导航、配置、反馈与弹层（16）& Composables

| 组件 | 说明 | 核心 Props / 特性 |
| :--- | :--- | :--- |
| `SmConfigProvider` | 移动端 4 语言与减弱动效全局上下文 | `locale` (`zh-CN`/`zh-TW`/`en-US`/`ja-JP`), `reducedMotion` |
| `SmPopover` | 深松色气泡快捷操作菜单 | `actions: MobilePopoverAction[]`, `align`, `@select` |
| `SmNavBar` | 毛玻璃吸顶导航栏 | `title`, `showBack`, `rightText`, `@back`/`@right` |
| `SmTabs` | 凹槽暖瓷滑动分类标签栏 | `v-model`, `items: MobileTabOption[]` |
| `SmSegmented` | 弹簧滑动分段控制器 | `v-model`, `options: MobileSegment[]` |
| `SmTabBar` | 悬浮毛玻璃胶囊底栏 | `v-model`, `tabs: MobileTab[]`, `hidden`（支持点击滑行、跟手拖拽、滚动自动收起/停滑恢复、双环光晕波与图标旋转） |
| `SmIndexBar` | 字母索引通讯录/城市列表 | `groups: IndexGroup[]`, `@select` |
| `SmFab` | 悬浮可展开气泡快捷按钮 | `actions: FabAction[]`, `teleport`, `@select` |
| `SmBackTop` | 定制小火箭一键回顶 | `visible`, `tabBarHidden`, `@launch` |
| `SmSheet` | 可下拉拖拽关闭的弹簧底抽屉 | `v-model: boolean`, `title`, `subtitle`, `teleport` |
| `SmFloatingPanel` | 三档磁吸高度悬浮面板（120/310/520px） | `v-model: boolean`, `teleport` |
| `SmActionSheet` | 底部动作菜单（含危险项与取消条） | `v-model: boolean`, `title`, `actions`, `teleport`, `@select` |
| `SmShareSheet` | 多渠道分享面板 | `v-model: boolean`, `teleport`, `@select` |
| `SmDialog` | 居中暖瓷确认弹窗 | `v-model: boolean`, `title`, `message`, `teleport`, `@confirm`/`@cancel` |
| `SmResult` | 同心光环结果反馈页 | `status` (`success`/`warning`/`danger`), `title`, `subtitle` |
| `SmToast` | 顶部深林胶囊轻提示 | 配合 `useMobileToast()` 使用 |

- **Composables**：
  - `useTheme()` → `{ theme, setTheme, toggleTheme }`
  - `useMobileToast()` → `{ state, show(message, tone?, duration?) }`

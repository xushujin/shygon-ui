import type { App } from 'vue'
import '@shygon/tokens/all.css'
import { applyTheme, type ShygonTheme } from '@shygon/tokens'
import { withInstall, type SFCWithInstall } from './utils/install'

// 基础与布局 (7)
import _SmIcon from './components/SmIcon.vue'
import _SmButton from './components/SmButton.vue'
import _SmCard from './components/SmCard.vue'
import _SmTag from './components/SmTag.vue'
import _SmBadge from './components/SmBadge.vue'
import _SmDivider from './components/SmDivider.vue'
import _SmGrid from './components/SmGrid.vue'

// 表单与手势录入 (13)
import _SmField from './components/SmField.vue'
import _SmSearchBar from './components/SmSearchBar.vue'
import _SmPasscodeInput from './components/SmPasscodeInput.vue'
import _SmSignature from './components/SmSignature.vue'
import _SmCascader from './components/SmCascader.vue'
import _SmSwitch from './components/SmSwitch.vue'
import _SmStepper from './components/SmStepper.vue'
import _SmCheckbox from './components/SmCheckbox.vue'
import _SmRadioGroup from './components/SmRadioGroup.vue'
import _SmRate from './components/SmRate.vue'
import _SmSlider from './components/SmSlider.vue'
import _SmPicker from './components/SmPicker.vue'
import _SmPickerGroup from './components/SmPickerGroup.vue'
import _SmCalendar from './components/SmCalendar.vue'
import _SmUploader from './components/SmUploader.vue'
import _SmTreeSelect from './components/SmTreeSelect.vue'

// 数据展示与图表 (22)
import _SmAreaChart from './components/SmAreaChart.vue'
import _SmBarChart from './components/SmBarChart.vue'
import _SmDonutChart from './components/SmDonutChart.vue'
import _SmGaugeChart from './components/SmGaugeChart.vue'
import _SmRadarChart from './components/SmRadarChart.vue'
import _SmHeatmapChart from './components/SmHeatmapChart.vue'
import _SmFunnelChart from './components/SmFunnelChart.vue'
import _SmSparkline from './components/SmSparkline.vue'
import _SmCarousel from './components/SmCarousel.vue'
import _SmPullRefresh from './components/SmPullRefresh.vue'
import _SmImagePreview from './components/SmImagePreview.vue'
import _SmCountDown from './components/SmCountDown.vue'
import _SmCell from './components/SmCell.vue'
import _SmCellGroup from './components/SmCellGroup.vue'
import _SmProgressRing from './components/SmProgressRing.vue'
import _SmLikeButton from './components/SmLikeButton.vue'
import _SmSkeleton from './components/SmSkeleton.vue'
import _SmCollapse from './components/SmCollapse.vue'
import _SmSwipeCell from './components/SmSwipeCell.vue'
import _SmSteps from './components/SmSteps.vue'
import _SmEmpty from './components/SmEmpty.vue'
import _SmNoticeBar from './components/SmNoticeBar.vue'
import _SmList from './components/SmList.vue'

// 导航与分栏 (8)
import _SmNavBar from './components/SmNavBar.vue'
import _SmTabs from './components/SmTabs.vue'
import _SmSegmented from './components/SmSegmented.vue'
import _SmTabBar from './components/SmTabBar.vue'
import _SmIndexBar from './components/SmIndexBar.vue'
import _SmFab from './components/SmFab.vue'
import _SmBackTop from './components/SmBackTop.vue'
import _SmConfigProvider from './components/SmConfigProvider.vue'

// 反馈与弹层 (7)
import _SmSheet from './components/SmSheet.vue'
import _SmFloatingPanel from './components/SmFloatingPanel.vue'
import _SmActionSheet from './components/SmActionSheet.vue'
import _SmShareSheet from './components/SmShareSheet.vue'
import _SmDialog from './components/SmDialog.vue'
import _SmPopover from './components/SmPopover.vue'
import _SmResult from './components/SmResult.vue'
import _SmToast from './components/SmToast.vue'

export const SmIcon = withInstall(_SmIcon, 'SmIcon')
export const SmButton = withInstall(_SmButton, 'SmButton')
export const SmCard = withInstall(_SmCard, 'SmCard')
export const SmTag = withInstall(_SmTag, 'SmTag')
export const SmBadge = withInstall(_SmBadge, 'SmBadge')
export const SmDivider = withInstall(_SmDivider, 'SmDivider')
export const SmGrid = withInstall(_SmGrid, 'SmGrid')

export const SmField = withInstall(_SmField, 'SmField')
export const SmSearchBar = withInstall(_SmSearchBar, 'SmSearchBar')
export const SmPasscodeInput = withInstall(_SmPasscodeInput, 'SmPasscodeInput')
export const SmSignature = withInstall(_SmSignature, 'SmSignature')
export const SmCascader = withInstall(_SmCascader, 'SmCascader')
export const SmSwitch = withInstall(_SmSwitch, 'SmSwitch')
export const SmStepper = withInstall(_SmStepper, 'SmStepper')
export const SmCheckbox = withInstall(_SmCheckbox, 'SmCheckbox')
export const SmRadioGroup = withInstall(_SmRadioGroup, 'SmRadioGroup')
export const SmRate = withInstall(_SmRate, 'SmRate')
export const SmSlider = withInstall(_SmSlider, 'SmSlider')
export const SmPicker = withInstall(_SmPicker, 'SmPicker')
export const SmPickerGroup = withInstall(_SmPickerGroup, 'SmPickerGroup')
export const SmCalendar = withInstall(_SmCalendar, 'SmCalendar')
export const SmUploader = withInstall(_SmUploader, 'SmUploader')
export const SmTreeSelect = withInstall(_SmTreeSelect, 'SmTreeSelect')

export const SmAreaChart = withInstall(_SmAreaChart, 'SmAreaChart')
export const SmBarChart = withInstall(_SmBarChart, 'SmBarChart')
export const SmDonutChart = withInstall(_SmDonutChart, 'SmDonutChart')
export const SmGaugeChart = withInstall(_SmGaugeChart, 'SmGaugeChart')
export const SmRadarChart = withInstall(_SmRadarChart, 'SmRadarChart')
export const SmHeatmapChart = withInstall(_SmHeatmapChart, 'SmHeatmapChart')
export const SmFunnelChart = withInstall(_SmFunnelChart, 'SmFunnelChart')
export const SmSparkline = withInstall(_SmSparkline, 'SmSparkline')
export const SmCarousel = withInstall(_SmCarousel, 'SmCarousel')
export const SmPullRefresh = withInstall(_SmPullRefresh, 'SmPullRefresh')
export const SmImagePreview = withInstall(_SmImagePreview, 'SmImagePreview')
export const SmCountDown = withInstall(_SmCountDown, 'SmCountDown')
export const SmCell = withInstall(_SmCell, 'SmCell')
export const SmCellGroup = withInstall(_SmCellGroup, 'SmCellGroup')
export const SmProgressRing = withInstall(_SmProgressRing, 'SmProgressRing')
export const SmLikeButton = withInstall(_SmLikeButton, 'SmLikeButton')
export const SmSkeleton = withInstall(_SmSkeleton, 'SmSkeleton')
export const SmCollapse = withInstall(_SmCollapse, 'SmCollapse')
export const SmSwipeCell = withInstall(_SmSwipeCell, 'SmSwipeCell')
export const SmSteps = withInstall(_SmSteps, 'SmSteps')
export const SmEmpty = withInstall(_SmEmpty, 'SmEmpty')
export const SmNoticeBar = withInstall(_SmNoticeBar, 'SmNoticeBar')
export const SmList = withInstall(_SmList, 'SmList')

export const SmNavBar = withInstall(_SmNavBar, 'SmNavBar')
export const SmTabs = withInstall(_SmTabs, 'SmTabs')
export const SmSegmented = withInstall(_SmSegmented, 'SmSegmented')
export const SmTabBar = withInstall(_SmTabBar, 'SmTabBar')
export const SmIndexBar = withInstall(_SmIndexBar, 'SmIndexBar')
export const SmFab = withInstall(_SmFab, 'SmFab')
export const SmBackTop = withInstall(_SmBackTop, 'SmBackTop')
export const SmConfigProvider = withInstall(_SmConfigProvider, 'SmConfigProvider')

export const SmSheet = withInstall(_SmSheet, 'SmSheet')
export const SmFloatingPanel = withInstall(_SmFloatingPanel, 'SmFloatingPanel')
export const SmActionSheet = withInstall(_SmActionSheet, 'SmActionSheet')
export const SmShareSheet = withInstall(_SmShareSheet, 'SmShareSheet')
export const SmDialog = withInstall(_SmDialog, 'SmDialog')
export const SmPopover = withInstall(_SmPopover, 'SmPopover')
export const SmResult = withInstall(_SmResult, 'SmResult')
export const SmToast = withInstall(_SmToast, 'SmToast')

// Composables & Imperative APIs & Resolver & Locales
export { useTheme } from './composables/useTheme'
export {
  useMobileToast,
  type MobileToastTone,
  type MobileToastState,
} from './composables/useMobileToast'
export { useMobileConfig, type MobileConfigContext } from './composables/useMobileConfig'
export { confirmDialog, type ConfirmDialogOptions } from './composables/useConfirmDialog'
export { ShygonMobileResolver, type ShygonMobileResolverOptions } from './resolver'
export { zhCN, zhTW, enUS, jaJP, type ShygonLocale } from '@shygon/tokens'
export type { UploadedImage } from './components/SmUploader.vue'
export type { TreeSelectGroup } from './components/SmTreeSelect.vue'
export type { MobilePopoverAction } from './components/SmPopover.vue'

// Public Component Types
export type { MobileIconName } from './components/SmIcon.vue'
export type { GridTile } from './components/SmGrid.vue'
export type { MobileCasNode } from './components/SmCascader.vue'
export type { MobileRadioOpt } from './components/SmRadioGroup.vue'
export type { PickerOption } from './components/SmPicker.vue'
export type { PickerColumn } from './components/SmPickerGroup.vue'
export type { MobileChartPoint } from './components/SmAreaChart.vue'
export type { MobileBarDatum } from './components/SmBarChart.vue'
export type { MobileDonutSlice } from './components/SmDonutChart.vue'
export type { MobileRadarAxis } from './components/SmRadarChart.vue'
export type { MobileFunnelStage } from './components/SmFunnelChart.vue'
export type { CarouselSlide } from './components/SmCarousel.vue'
export type { MobilePoster } from './components/SmImagePreview.vue'
export type { MobileCollapseItem } from './components/SmCollapse.vue'
export type { MobileStep } from './components/SmSteps.vue'
export type { MobileTabOption } from './components/SmTabs.vue'
export type { MobileSegment } from './components/SmSegmented.vue'
export type { MobileTab } from './components/SmTabBar.vue'
export type { IndexGroup } from './components/SmIndexBar.vue'
export type { FabAction } from './components/SmFab.vue'
export type { ActionSheetItem } from './components/SmActionSheet.vue'
export type { SFCWithInstall }
export type { ShygonTheme }

export const version = '1.0.0'

export interface ShygonMobileOptions {
  /** Override component name prefix (default: 'Sm') */
  prefix?: string
  /** Set initial theme on install ('light' | 'dark') */
  theme?: ShygonTheme
}

const componentsList = {
  SmIcon,
  SmButton,
  SmCard,
  SmTag,
  SmBadge,
  SmDivider,
  SmGrid,
  SmField,
  SmSearchBar,
  SmPasscodeInput,
  SmSignature,
  SmCascader,
  SmSwitch,
  SmStepper,
  SmCheckbox,
  SmRadioGroup,
  SmRate,
  SmSlider,
  SmPicker,
  SmPickerGroup,
  SmCalendar,
  SmUploader,
  SmTreeSelect,
  SmAreaChart,
  SmBarChart,
  SmDonutChart,
  SmGaugeChart,
  SmRadarChart,
  SmHeatmapChart,
  SmFunnelChart,
  SmSparkline,
  SmCarousel,
  SmPullRefresh,
  SmImagePreview,
  SmCountDown,
  SmCell,
  SmCellGroup,
  SmProgressRing,
  SmLikeButton,
  SmSkeleton,
  SmCollapse,
  SmSwipeCell,
  SmSteps,
  SmEmpty,
  SmNoticeBar,
  SmList,
  SmNavBar,
  SmTabs,
  SmSegmented,
  SmTabBar,
  SmIndexBar,
  SmFab,
  SmBackTop,
  SmConfigProvider,
  SmSheet,
  SmFloatingPanel,
  SmActionSheet,
  SmShareSheet,
  SmDialog,
  SmPopover,
  SmResult,
  SmToast,
}

export const ShygonMobileUI = {
  version,
  install(app: App, options: ShygonMobileOptions = {}) {
    if (options.theme) {
      applyTheme(options.theme)
    }
    const prefix = options.prefix ?? 'Sm'
    Object.entries(componentsList).forEach(([name, comp]) => {
      const regName = prefix === 'Sm' ? name : `${prefix}${name.slice(2)}`
      app.component(regName, comp)
    })
  },
}

export default ShygonMobileUI

import type { App } from 'vue'
import '@shygon/tokens/all.css'
import { applyTheme, type ShygonTheme } from '@shygon/tokens'
import { withInstall, type SFCWithInstall } from './utils/install'

// 基础与通用 (7)
import _SIcon from './components/SIcon.vue'
import _SButton from './components/SButton.vue'
import _SCard from './components/SCard.vue'
import _SDivider from './components/SDivider.vue'
import _SKbd from './components/SKbd.vue'
import _SCopyText from './components/SCopyText.vue'
import _SSplitter from './components/SSplitter.vue'
import _SWatermark from './components/SWatermark.vue'

// 表单与数据录入 (19)
import _SInput from './components/SInput.vue'
import _SAutoComplete from './components/SAutoComplete.vue'
import _STextarea from './components/STextarea.vue'
import _SSelect from './components/SSelect.vue'
import _SCascader from './components/SCascader.vue'
import _STransfer from './components/STransfer.vue'
import _SCheckbox from './components/SCheckbox.vue'
import _SRadioGroup from './components/SRadioGroup.vue'
import _SSwitch from './components/SSwitch.vue'
import _SInputNumber from './components/SInputNumber.vue'
import _SSlider from './components/SSlider.vue'
import _SRate from './components/SRate.vue'
import _SDatePicker from './components/SDatePicker.vue'
import _SDateRangePicker from './components/SDateRangePicker.vue'
import _STimePicker from './components/STimePicker.vue'
import _SColorPicker from './components/SColorPicker.vue'
import _SUpload from './components/SUpload.vue'
import _SForm from './components/SForm.vue'
import _SFormItem from './components/SFormItem.vue'

// 数据展示与可视化 (23)
import _SBadge from './components/SBadge.vue'
import _STag from './components/STag.vue'
import _SAvatar from './components/SAvatar.vue'
import _SProgress from './components/SProgress.vue'
import _SCollapse from './components/SCollapse.vue'
import _STree from './components/STree.vue'
import _STable from './components/STable.vue'
import _SVirtualList from './components/SVirtualList.vue'
import _SImagePreview from './components/SImagePreview.vue'
import _SQRCode from './components/SQRCode.vue'
import _SDescriptions from './components/SDescriptions.vue'
import _SStatistic from './components/SStatistic.vue'
import _STimeline from './components/STimeline.vue'
import _SEmpty from './components/SEmpty.vue'
import _SSkeleton from './components/SSkeleton.vue'
import _STooltip from './components/STooltip.vue'
import _SSparkline from './components/SSparkline.vue'
import _SChartArea from './components/SChartArea.vue'
import _SBarChart from './components/SBarChart.vue'
import _SDonutChart from './components/SDonutChart.vue'
import _SRadarChart from './components/SRadarChart.vue'
import _SHeatmapChart from './components/SHeatmapChart.vue'
import _SFunnelChart from './components/SFunnelChart.vue'
import _SGaugeChart from './components/SGaugeChart.vue'

// 导航、多标签与主题 (11)
import _SSegmented from './components/SSegmented.vue'
import _STabs from './components/STabs.vue'
import _SPageTabs from './components/SPageTabs.vue'
import _SBreadcrumb from './components/SBreadcrumb.vue'
import _SSteps from './components/SSteps.vue'
import _SDropdown from './components/SDropdown.vue'
import _SPagination from './components/SPagination.vue'
import _SBackTop from './components/SBackTop.vue'
import _STour from './components/STour.vue'
import _SCommandPalette from './components/SCommandPalette.vue'
import _SThemeCustomizer from './components/SThemeCustomizer.vue'
import _SConfigProvider from './components/SConfigProvider.vue'

// 反馈与浮层 (8)
import _SAlert from './components/SAlert.vue'
import _SModal from './components/SModal.vue'
import _SDrawer from './components/SDrawer.vue'
import _SPopconfirm from './components/SPopconfirm.vue'
import _SResult from './components/SResult.vue'
import _SSpin from './components/SSpin.vue'
import _SToastContainer from './components/SToastContainer.vue'
import _SNotificationContainer from './components/SNotificationContainer.vue'

// 布局壳 (Layout Shell)
import _AdminShell from './layout/AdminShell.vue'

// Wrap all components with individual `app.use(Comp)` support
export const SIcon = withInstall(_SIcon, 'SIcon')
export const SButton = withInstall(_SButton, 'SButton')
export const SCard = withInstall(_SCard, 'SCard')
export const SDivider = withInstall(_SDivider, 'SDivider')
export const SKbd = withInstall(_SKbd, 'SKbd')
export const SCopyText = withInstall(_SCopyText, 'SCopyText')
export const SSplitter = withInstall(_SSplitter, 'SSplitter')
export const SWatermark = withInstall(_SWatermark, 'SWatermark')

export const SInput = withInstall(_SInput, 'SInput')
export const SAutoComplete = withInstall(_SAutoComplete, 'SAutoComplete')
export const STextarea = withInstall(_STextarea, 'STextarea')
export const SSelect = withInstall(_SSelect, 'SSelect')
export const SCascader = withInstall(_SCascader, 'SCascader')
export const STransfer = withInstall(_STransfer, 'STransfer')
export const SCheckbox = withInstall(_SCheckbox, 'SCheckbox')
export const SRadioGroup = withInstall(_SRadioGroup, 'SRadioGroup')
export const SSwitch = withInstall(_SSwitch, 'SSwitch')
export const SInputNumber = withInstall(_SInputNumber, 'SInputNumber')
export const SSlider = withInstall(_SSlider, 'SSlider')
export const SRate = withInstall(_SRate, 'SRate')
export const SDatePicker = withInstall(_SDatePicker, 'SDatePicker')
export const SDateRangePicker = withInstall(_SDateRangePicker, 'SDateRangePicker')
export const STimePicker = withInstall(_STimePicker, 'STimePicker')
export const SColorPicker = withInstall(_SColorPicker, 'SColorPicker')
export const SUpload = withInstall(_SUpload, 'SUpload')
export const SForm = withInstall(_SForm, 'SForm')
export const SFormItem = withInstall(_SFormItem, 'SFormItem')

export const SBadge = withInstall(_SBadge, 'SBadge')
export const STag = withInstall(_STag, 'STag')
export const SAvatar = withInstall(_SAvatar, 'SAvatar')
export const SProgress = withInstall(_SProgress, 'SProgress')
export const SCollapse = withInstall(_SCollapse, 'SCollapse')
export const STree = withInstall(_STree, 'STree')
export const STable = withInstall(_STable, 'STable')
export const SVirtualList = withInstall(_SVirtualList, 'SVirtualList')
export const SImagePreview = withInstall(_SImagePreview, 'SImagePreview')
export const SQRCode = withInstall(_SQRCode, 'SQRCode')
export const SDescriptions = withInstall(_SDescriptions, 'SDescriptions')
export const SStatistic = withInstall(_SStatistic, 'SStatistic')
export const STimeline = withInstall(_STimeline, 'STimeline')
export const SEmpty = withInstall(_SEmpty, 'SEmpty')
export const SSkeleton = withInstall(_SSkeleton, 'SSkeleton')
export const STooltip = withInstall(_STooltip, 'STooltip')
export const SSparkline = withInstall(_SSparkline, 'SSparkline')
export const SChartArea = withInstall(_SChartArea, 'SChartArea')
export const SBarChart = withInstall(_SBarChart, 'SBarChart')
export const SDonutChart = withInstall(_SDonutChart, 'SDonutChart')
export const SRadarChart = withInstall(_SRadarChart, 'SRadarChart')
export const SHeatmapChart = withInstall(_SHeatmapChart, 'SHeatmapChart')
export const SFunnelChart = withInstall(_SFunnelChart, 'SFunnelChart')
export const SGaugeChart = withInstall(_SGaugeChart, 'SGaugeChart')

export const SSegmented = withInstall(_SSegmented, 'SSegmented')
export const STabs = withInstall(_STabs, 'STabs')
export const SPageTabs = withInstall(_SPageTabs, 'SPageTabs')
export const SBreadcrumb = withInstall(_SBreadcrumb, 'SBreadcrumb')
export const SSteps = withInstall(_SSteps, 'SSteps')
export const SDropdown = withInstall(_SDropdown, 'SDropdown')
export const SPagination = withInstall(_SPagination, 'SPagination')
export const SBackTop = withInstall(_SBackTop, 'SBackTop')
export const STour = withInstall(_STour, 'STour')
export const SCommandPalette = withInstall(_SCommandPalette, 'SCommandPalette')
export const SThemeCustomizer = withInstall(_SThemeCustomizer, 'SThemeCustomizer')
export const SConfigProvider = withInstall(_SConfigProvider, 'SConfigProvider')

export const SAlert = withInstall(_SAlert, 'SAlert')
export const SModal = withInstall(_SModal, 'SModal')
export const SDrawer = withInstall(_SDrawer, 'SDrawer')
export const SPopconfirm = withInstall(_SPopconfirm, 'SPopconfirm')
export const SResult = withInstall(_SResult, 'SResult')
export const SSpin = withInstall(_SSpin, 'SSpin')
export const SToastContainer = withInstall(_SToastContainer, 'SToastContainer')
export const SNotificationContainer = withInstall(_SNotificationContainer, 'SNotificationContainer')
export const SAdminShell = withInstall(_AdminShell, 'SAdminShell')

// Composables & Imperative APIs & Resolver & Locales
export { useTheme } from './composables/useTheme'
export { useToast, type ToastTone, type ToastItem } from './composables/useToast'
export {
  useNotification,
  type NotificationTone,
  type NotificationItem,
} from './composables/useNotification'
export { useShygonConfig, setGlobalLocale, type ShygonConfigContext } from './composables/useConfig'
export { confirmModal, type ConfirmModalOptions } from './composables/useConfirm'
export { ShygonAdminResolver, type ShygonResolverOptions } from './resolver'
export { zhCN, zhTW, enUS, jaJP, type ShygonLocale } from '@shygon/tokens'
export type { AutoCompleteOption } from './components/SAutoComplete.vue'
export type { FormRule, FormRules } from './components/formContext'
export type { TableColumn } from './components/STable.vue'

// Public Component Types
export type { IconName } from './components/SIcon.vue'
export type { SelectOption } from './components/SSelect.vue'
export type { CascaderNode } from './components/SCascader.vue'
export type { TransferItem } from './components/STransfer.vue'
export type { RadioOption } from './components/SRadioGroup.vue'
export type { CollapseItem } from './components/SCollapse.vue'
export type { TreeNodeData } from './components/STreeNode.vue'
export type { GalleryArtwork } from './components/SImagePreview.vue'
export type { DescItem } from './components/SDescriptions.vue'
export type { TimelineNode } from './components/STimeline.vue'
export type { ChartPoint } from './components/SChartArea.vue'
export type { BarDatum } from './components/SBarChart.vue'
export type { DonutSlice } from './components/SDonutChart.vue'
export type { RadarAxis } from './components/SRadarChart.vue'
export type { FunnelStage } from './components/SFunnelChart.vue'
export type { SegmentOption } from './components/SSegmented.vue'
export type { TabItem } from './components/STabs.vue'
export type { WorkspaceTab } from './components/SPageTabs.vue'
export type { CrumbItem } from './components/SBreadcrumb.vue'
export type { StepItem } from './components/SSteps.vue'
export type { DropdownItem } from './components/SDropdown.vue'
export type { TourStep } from './components/STour.vue'
export type { CommandAction } from './components/SCommandPalette.vue'
export type { NavMenuGroup, NavLeaf } from './layout/AdminShell.vue'
export type { SFCWithInstall }
export type { ShygonTheme }

export const version = '1.0.0'

export interface ShygonAdminOptions {
  /** Override component name prefix (default: 'S') */
  prefix?: string
  /** Set initial theme on install ('light' | 'dark') */
  theme?: ShygonTheme
}

const componentsList = {
  SIcon,
  SButton,
  SCard,
  SDivider,
  SKbd,
  SCopyText,
  SSplitter,
  SWatermark,
  SInput,
  SAutoComplete,
  STextarea,
  SSelect,
  SCascader,
  STransfer,
  SCheckbox,
  SRadioGroup,
  SSwitch,
  SInputNumber,
  SSlider,
  SRate,
  SDatePicker,
  SDateRangePicker,
  STimePicker,
  SColorPicker,
  SUpload,
  SForm,
  SFormItem,
  SBadge,
  STag,
  SAvatar,
  SProgress,
  SCollapse,
  STree,
  STable,
  SVirtualList,
  SImagePreview,
  SQRCode,
  SDescriptions,
  SStatistic,
  STimeline,
  SEmpty,
  SSkeleton,
  STooltip,
  SSparkline,
  SChartArea,
  SBarChart,
  SDonutChart,
  SRadarChart,
  SHeatmapChart,
  SFunnelChart,
  SGaugeChart,
  SSegmented,
  STabs,
  SPageTabs,
  SBreadcrumb,
  SSteps,
  SDropdown,
  SPagination,
  SBackTop,
  STour,
  SCommandPalette,
  SThemeCustomizer,
  SConfigProvider,
  SAlert,
  SModal,
  SDrawer,
  SPopconfirm,
  SResult,
  SSpin,
  SToastContainer,
  SNotificationContainer,
  SAdminShell,
}

export const ShygonAdminUI = {
  version,
  install(app: App, options: ShygonAdminOptions = {}) {
    if (options.theme) {
      applyTheme(options.theme)
    }
    const prefix = options.prefix ?? 'S'
    Object.entries(componentsList).forEach(([name, comp]) => {
      const regName = prefix === 'S' ? name : `${prefix}${name.slice(1)}`
      app.component(regName, comp)
    })
  },
}

export default ShygonAdminUI

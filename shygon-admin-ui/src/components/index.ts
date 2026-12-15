import type { App, Component } from 'vue'

// 基础与通用 (7)
import SIcon from './SIcon.vue'
import SButton from './SButton.vue'
import SCard from './SCard.vue'
import SDivider from './SDivider.vue'
import SKbd from './SKbd.vue'
import SSplitter from './SSplitter.vue'
import SWatermark from './SWatermark.vue'

// 表单与数据录入 (15)
import SInput from './SInput.vue'
import STextarea from './STextarea.vue'
import SSelect from './SSelect.vue'
import SCascader from './SCascader.vue'
import STransfer from './STransfer.vue'
import SCheckbox from './SCheckbox.vue'
import SRadioGroup from './SRadioGroup.vue'
import SSwitch from './SSwitch.vue'
import SInputNumber from './SInputNumber.vue'
import SSlider from './SSlider.vue'
import SRate from './SRate.vue'
import SDatePicker from './SDatePicker.vue'
import STimePicker from './STimePicker.vue'
import SColorPicker from './SColorPicker.vue'
import SUpload from './SUpload.vue'

// 数据展示与可视化 (17)
import SBadge from './SBadge.vue'
import STag from './STag.vue'
import SAvatar from './SAvatar.vue'
import SProgress from './SProgress.vue'
import SCollapse from './SCollapse.vue'
import STree from './STree.vue'
import SImagePreview from './SImagePreview.vue'
import SDescriptions from './SDescriptions.vue'
import SStatistic from './SStatistic.vue'
import STimeline from './STimeline.vue'
import SEmpty from './SEmpty.vue'
import SSkeleton from './SSkeleton.vue'
import STooltip from './STooltip.vue'
import SSparkline from './SSparkline.vue'
import SChartArea from './SChartArea.vue'
import SBarChart from './SBarChart.vue'
import SDonutChart from './SDonutChart.vue'
import SRadarChart from './SRadarChart.vue'
import SHeatmapChart from './SHeatmapChart.vue'
import SFunnelChart from './SFunnelChart.vue'
import SGaugeChart from './SGaugeChart.vue'

// 导航与主题 (11)
import SSegmented from './SSegmented.vue'
import STabs from './STabs.vue'
import SPageTabs from './SPageTabs.vue'
import SBreadcrumb from './SBreadcrumb.vue'
import SSteps from './SSteps.vue'
import SDropdown from './SDropdown.vue'
import SPagination from './SPagination.vue'
import SBackTop from './SBackTop.vue'
import STour from './STour.vue'
import SCommandPalette from './SCommandPalette.vue'
import SThemeCustomizer from './SThemeCustomizer.vue'

// 反馈与浮层 (8)
import SAlert from './SAlert.vue'
import SModal from './SModal.vue'
import SDrawer from './SDrawer.vue'
import SPopconfirm from './SPopconfirm.vue'
import SResult from './SResult.vue'
import SSpin from './SSpin.vue'
import SToastContainer from './SToastContainer.vue'
import SNotificationContainer from './SNotificationContainer.vue'

export { useTheme } from '@/composables/useTheme'
export { useToast } from '@/composables/useToast'
export { useNotification } from '@/composables/useNotification'

const allComponents: Record<string, Component> = {
  SIcon,
  SButton,
  SCard,
  SDivider,
  SKbd,
  SSplitter,
  SWatermark,
  SInput,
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
  STimePicker,
  SColorPicker,
  SUpload,
  SBadge,
  STag,
  SAvatar,
  SProgress,
  SCollapse,
  STree,
  SImagePreview,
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
  SAlert,
  SModal,
  SDrawer,
  SPopconfirm,
  SResult,
  SSpin,
  SToastContainer,
  SNotificationContainer,
}

export const ShygonAdminUI = {
  install(app: App) {
    Object.entries(allComponents).forEach(([name, comp]) => {
      app.component(name, comp)
    })
  },
}

export {
  SIcon,
  SButton,
  SCard,
  SDivider,
  SKbd,
  SSplitter,
  SWatermark,
  SInput,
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
  STimePicker,
  SColorPicker,
  SUpload,
  SBadge,
  STag,
  SAvatar,
  SProgress,
  SCollapse,
  STree,
  SImagePreview,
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
  SAlert,
  SModal,
  SDrawer,
  SPopconfirm,
  SResult,
  SSpin,
  SToastContainer,
  SNotificationContainer,
}

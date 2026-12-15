import type { App, Component } from 'vue'

// 基础与布局 (7)
import SmIcon from './SmIcon.vue'
import SmButton from './SmButton.vue'
import SmCard from './SmCard.vue'
import SmTag from './SmTag.vue'
import SmBadge from './SmBadge.vue'
import SmDivider from './SmDivider.vue'
import SmGrid from './SmGrid.vue'

// 表单与手势录入 (13)
import SmField from './SmField.vue'
import SmSearchBar from './SmSearchBar.vue'
import SmPasscodeInput from './SmPasscodeInput.vue'
import SmSignature from './SmSignature.vue'
import SmCascader from './SmCascader.vue'
import SmSwitch from './SmSwitch.vue'
import SmStepper from './SmStepper.vue'
import SmCheckbox from './SmCheckbox.vue'
import SmRadioGroup from './SmRadioGroup.vue'
import SmRate from './SmRate.vue'
import SmSlider from './SmSlider.vue'
import SmPicker from './SmPicker.vue'
import SmCalendar from './SmCalendar.vue'

// 数据展示与图表 (22)
import SmAreaChart from './SmAreaChart.vue'
import SmBarChart from './SmBarChart.vue'
import SmDonutChart from './SmDonutChart.vue'
import SmGaugeChart from './SmGaugeChart.vue'
import SmRadarChart from './SmRadarChart.vue'
import SmHeatmapChart from './SmHeatmapChart.vue'
import SmFunnelChart from './SmFunnelChart.vue'
import SmSparkline from './SmSparkline.vue'
import SmCarousel from './SmCarousel.vue'
import SmPullRefresh from './SmPullRefresh.vue'
import SmImagePreview from './SmImagePreview.vue'
import SmCountDown from './SmCountDown.vue'
import SmCell from './SmCell.vue'
import SmCellGroup from './SmCellGroup.vue'
import SmProgressRing from './SmProgressRing.vue'
import SmLikeButton from './SmLikeButton.vue'
import SmSkeleton from './SmSkeleton.vue'
import SmCollapse from './SmCollapse.vue'
import SmSwipeCell from './SmSwipeCell.vue'
import SmSteps from './SmSteps.vue'
import SmEmpty from './SmEmpty.vue'
import SmNoticeBar from './SmNoticeBar.vue'

// 导航与分栏 (7)
import SmNavBar from './SmNavBar.vue'
import SmTabs from './SmTabs.vue'
import SmSegmented from './SmSegmented.vue'
import SmTabBar from './SmTabBar.vue'
import SmIndexBar from './SmIndexBar.vue'
import SmFab from './SmFab.vue'
import SmBackTop from './SmBackTop.vue'

// 反馈与弹层 (7)
import SmSheet from './SmSheet.vue'
import SmFloatingPanel from './SmFloatingPanel.vue'
import SmActionSheet from './SmActionSheet.vue'
import SmShareSheet from './SmShareSheet.vue'
import SmDialog from './SmDialog.vue'
import SmResult from './SmResult.vue'
import SmToast from './SmToast.vue'

export { useTheme } from '@/composables/useTheme'
export { useMobileToast } from '@/composables/useMobileToast'

const allComponents: Record<string, Component> = {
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
  SmCalendar,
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
  SmNavBar,
  SmTabs,
  SmSegmented,
  SmTabBar,
  SmIndexBar,
  SmFab,
  SmBackTop,
  SmSheet,
  SmFloatingPanel,
  SmActionSheet,
  SmShareSheet,
  SmDialog,
  SmResult,
  SmToast,
}

export const ShygonMobileUI = {
  install(app: App) {
    Object.entries(allComponents).forEach(([name, comp]) => {
      app.component(name, comp)
    })
  },
}

export {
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
  SmCalendar,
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
  SmNavBar,
  SmTabs,
  SmSegmented,
  SmTabBar,
  SmIndexBar,
  SmFab,
  SmBackTop,
  SmSheet,
  SmFloatingPanel,
  SmActionSheet,
  SmShareSheet,
  SmDialog,
  SmResult,
  SmToast,
}

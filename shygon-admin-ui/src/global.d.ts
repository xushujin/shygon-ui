import type * as ShygonAdmin from './index'

declare module 'vue' {
  export interface GlobalComponents {
    SIcon: typeof ShygonAdmin.SIcon
    SButton: typeof ShygonAdmin.SButton
    SCard: typeof ShygonAdmin.SCard
    SDivider: typeof ShygonAdmin.SDivider
    SKbd: typeof ShygonAdmin.SKbd
    SCopyText: typeof ShygonAdmin.SCopyText
    SSplitter: typeof ShygonAdmin.SSplitter
    SWatermark: typeof ShygonAdmin.SWatermark
    SInput: typeof ShygonAdmin.SInput
    SAutoComplete: typeof ShygonAdmin.SAutoComplete
    STextarea: typeof ShygonAdmin.STextarea
    SSelect: typeof ShygonAdmin.SSelect
    SCascader: typeof ShygonAdmin.SCascader
    STransfer: typeof ShygonAdmin.STransfer
    SCheckbox: typeof ShygonAdmin.SCheckbox
    SRadioGroup: typeof ShygonAdmin.SRadioGroup
    SSwitch: typeof ShygonAdmin.SSwitch
    SInputNumber: typeof ShygonAdmin.SInputNumber
    SSlider: typeof ShygonAdmin.SSlider
    SRate: typeof ShygonAdmin.SRate
    SDatePicker: typeof ShygonAdmin.SDatePicker
    SDateRangePicker: typeof ShygonAdmin.SDateRangePicker
    STimePicker: typeof ShygonAdmin.STimePicker
    SColorPicker: typeof ShygonAdmin.SColorPicker
    SUpload: typeof ShygonAdmin.SUpload
    SForm: typeof ShygonAdmin.SForm
    SFormItem: typeof ShygonAdmin.SFormItem
    SBadge: typeof ShygonAdmin.SBadge
    STag: typeof ShygonAdmin.STag
    SAvatar: typeof ShygonAdmin.SAvatar
    SProgress: typeof ShygonAdmin.SProgress
    SCollapse: typeof ShygonAdmin.SCollapse
    STree: typeof ShygonAdmin.STree
    STable: typeof ShygonAdmin.STable
    SVirtualList: typeof ShygonAdmin.SVirtualList
    SImagePreview: typeof ShygonAdmin.SImagePreview
    SQRCode: typeof ShygonAdmin.SQRCode
    SDescriptions: typeof ShygonAdmin.SDescriptions
    SStatistic: typeof ShygonAdmin.SStatistic
    STimeline: typeof ShygonAdmin.STimeline
    SEmpty: typeof ShygonAdmin.SEmpty
    SSkeleton: typeof ShygonAdmin.SSkeleton
    STooltip: typeof ShygonAdmin.STooltip
    SSparkline: typeof ShygonAdmin.SSparkline
    SChartArea: typeof ShygonAdmin.SChartArea
    SBarChart: typeof ShygonAdmin.SBarChart
    SDonutChart: typeof ShygonAdmin.SDonutChart
    SRadarChart: typeof ShygonAdmin.SRadarChart
    SHeatmapChart: typeof ShygonAdmin.SHeatmapChart
    SFunnelChart: typeof ShygonAdmin.SFunnelChart
    SGaugeChart: typeof ShygonAdmin.SGaugeChart
    SSegmented: typeof ShygonAdmin.SSegmented
    STabs: typeof ShygonAdmin.STabs
    SPageTabs: typeof ShygonAdmin.SPageTabs
    SBreadcrumb: typeof ShygonAdmin.SBreadcrumb
    SSteps: typeof ShygonAdmin.SSteps
    SDropdown: typeof ShygonAdmin.SDropdown
    SPagination: typeof ShygonAdmin.SPagination
    SBackTop: typeof ShygonAdmin.SBackTop
    STour: typeof ShygonAdmin.STour
    SCommandPalette: typeof ShygonAdmin.SCommandPalette
    SThemeCustomizer: typeof ShygonAdmin.SThemeCustomizer
    SConfigProvider: typeof ShygonAdmin.SConfigProvider
    SAlert: typeof ShygonAdmin.SAlert
    SModal: typeof ShygonAdmin.SModal
    SDrawer: typeof ShygonAdmin.SDrawer
    SPopconfirm: typeof ShygonAdmin.SPopconfirm
    SResult: typeof ShygonAdmin.SResult
    SSpin: typeof ShygonAdmin.SSpin
    SToastContainer: typeof ShygonAdmin.SToastContainer
    SNotificationContainer: typeof ShygonAdmin.SNotificationContainer
    SAdminShell: typeof ShygonAdmin.SAdminShell
  }
}

export {}

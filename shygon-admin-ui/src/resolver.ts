export interface ShygonResolverOptions {
  /** Automatically import '@shygon/admin-ui/style.css' (default: true) */
  importStyle?: boolean
}

const ADMIN_COMPONENTS = new Set([
  'SIcon', 'SButton', 'SCard', 'SDivider', 'SKbd', 'SCopyText', 'SSplitter', 'SWatermark',
  'SInput', 'SAutoComplete', 'STextarea', 'SSelect', 'SCascader', 'STransfer', 'SCheckbox',
  'SRadioGroup', 'SSwitch', 'SInputNumber', 'SSlider', 'SRate', 'SDatePicker',
  'SDateRangePicker', 'STimePicker', 'SColorPicker', 'SUpload', 'SForm', 'SFormItem',
  'SBadge', 'STag', 'SAvatar', 'SProgress', 'SCollapse', 'STree', 'STable', 'SVirtualList',
  'SImagePreview', 'SQRCode', 'SDescriptions', 'SStatistic', 'STimeline', 'SEmpty',
  'SSkeleton', 'STooltip', 'SSparkline', 'SChartArea', 'SBarChart',
  'SDonutChart', 'SRadarChart', 'SHeatmapChart', 'SFunnelChart', 'SGaugeChart',
  'SSegmented', 'STabs', 'SPageTabs', 'SBreadcrumb', 'SSteps', 'SDropdown',
  'SPagination', 'SBackTop', 'STour', 'SCommandPalette', 'SThemeCustomizer',
  'SConfigProvider', 'SAdminShell',
  'SAlert', 'SModal', 'SDrawer', 'SPopconfirm', 'SResult', 'SSpin',
  'SToastContainer', 'SNotificationContainer',
])

/**
 * Official resolver for `unplugin-vue-components`.
 * Usage in vite.config.ts:
 *   Components({ resolvers: [ShygonAdminResolver()] })
 */
export function ShygonAdminResolver(options: ShygonResolverOptions = {}) {
  const { importStyle = true } = options
  return {
    type: 'component' as const,
    resolve: (name: string) => {
      if (ADMIN_COMPONENTS.has(name)) {
        return {
          name,
          from: '@shygon/admin-ui',
          sideEffects: importStyle ? '@shygon/admin-ui/style.css' : undefined,
        }
      }
      return undefined
    },
  }
}

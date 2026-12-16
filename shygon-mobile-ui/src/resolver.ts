export interface ShygonMobileResolverOptions {
  /** Automatically import '@shygon/mobile-ui/style.css' (default: true) */
  importStyle?: boolean
}

const MOBILE_COMPONENTS = new Set([
  'SmIcon', 'SmButton', 'SmCard', 'SmTag', 'SmBadge', 'SmDivider', 'SmGrid',
  'SmField', 'SmSearchBar', 'SmPasscodeInput', 'SmSignature', 'SmCascader',
  'SmSwitch', 'SmStepper', 'SmCheckbox', 'SmRadioGroup', 'SmRate', 'SmSlider',
  'SmPicker', 'SmPickerGroup', 'SmCalendar', 'SmUploader', 'SmTreeSelect', 'SmAreaChart', 'SmBarChart', 'SmDonutChart',
  'SmGaugeChart', 'SmRadarChart', 'SmHeatmapChart', 'SmFunnelChart',
  'SmSparkline', 'SmCarousel', 'SmPullRefresh', 'SmImagePreview', 'SmCountDown',
  'SmCell', 'SmCellGroup', 'SmProgressRing', 'SmLikeButton', 'SmSkeleton',
  'SmCollapse', 'SmSwipeCell', 'SmSteps', 'SmEmpty', 'SmNoticeBar', 'SmList',
  'SmNavBar', 'SmTabs', 'SmSegmented', 'SmTabBar', 'SmIndexBar', 'SmFab',
  'SmBackTop', 'SmConfigProvider', 'SmSheet', 'SmFloatingPanel',
  'SmActionSheet', 'SmShareSheet', 'SmDialog', 'SmPopover', 'SmResult', 'SmToast',
])

/**
 * Official resolver for `unplugin-vue-components`.
 * Usage in vite.config.ts:
 *   Components({ resolvers: [ShygonMobileResolver()] })
 */
export function ShygonMobileResolver(options: ShygonMobileResolverOptions = {}) {
  const { importStyle = true } = options
  return {
    type: 'component' as const,
    resolve: (name: string) => {
      if (MOBILE_COMPONENTS.has(name)) {
        return {
          name,
          from: '@shygon/mobile-ui',
          sideEffects: importStyle ? '@shygon/mobile-ui/style.css' : undefined,
        }
      }
      return undefined
    },
  }
}

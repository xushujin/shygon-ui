# Shygon UI — AI Coding Assistant Integration Guide

> **Intended Audience**: AI coding assistants (Claude Code, Cursor, Windsurf, GitHub Copilot, Codex, etc.).
> Feed this single file as context when generating or migrating Vue 3 + TypeScript apps to **Shygon UI**. Every package name, component name, prop, `v-model`, composable, and CSS token below is verified against the actual codebase.

---

## 1. System Identity & Hard Rules (MUST FOLLOW)

1. **Framework**: Vue `>= 3.4` (`<script setup lang="ts">`) + TypeScript `>= 5.0`. Zero third-party UI or chart library dependencies.
2. **Packages**:
   - `@shygon/tokens` — Shared CSS custom properties, 4 locales (`zhCN`/`zhTW`/`enUS`/`jaJP`), & theme manager (`applyTheme`, `getInitialTheme`).
   - `@shygon/admin-ui` — Web Admin UI (**72 components including `SAdminShell`**). Import CSS via `import '@shygon/admin-ui/style.css'`.
   - `@shygon/mobile-ui` — Mobile H5 UI (**62 `Sm*` components**). Import CSS via `import '@shygon/mobile-ui/style.css'`.
   - `@shygon/nuxt` — Official Nuxt 3 integration module (`modules: ['@shygon/nuxt']`).
   - `@shygon/cli` — CLI (`npx @shygon/cli init` / `doctor`).
   - Note: Both `@shygon/admin-ui/style.css` and `@shygon/mobile-ui/style.css` already bundle `@shygon/tokens/all.css`. Do NOT import raw component `.vue` paths from `node_modules`.
3. **Color & Surface Discipline (NEVER Violate)**:
   - **NEVER** hardcode `#ffffff`, `#000000`, cold Tailwind grays (`#f8fafc`, `#1e293b`), or generic tech-blue (`#3b82f6`).
   - **ALWAYS** use Shygon CSS custom properties (`var(--sg-*)`) so both **Light (`data-theme="light"`, 晨露亚麻)** and **Warm Dark (`data-theme="dark"`, 暮林松烟)** work automatically.
   - Apply class `sg-linen-grain` to `<body>` for the subtle 2.4% paper texture, and class `sg-num` to all KPIs, counters, tables, and chart readouts (`tabular-nums`).
   - Custom elevated cards/controls MUST follow the Flat 2.0 recipe: `background: var(--sg-surface-grad)` (or `--sg-elevated-grad`), `border: 1px solid var(--sg-border-subtle)`, `box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-sm)`.
4. **Global Containers Required in Root `App.vue`**:
   - Web Admin: mount `<SToastContainer />`, `<SNotificationContainer />`, and `<SBackTop />` once at root.
   - Mobile H5: mount `<SmToast />` once at root. Mobile overlay components (`SmSheet`, `SmDialog`, `SmActionSheet`, `SmShareSheet`, `SmFloatingPanel`, `SmFab`, `SmPasscodeInput`, `SmImagePreview`) automatically teleport to `#sm-overlay-host` if present, otherwise fall back safely to `body`.
5. **Do NOT Invent Components or Props**: Only use the verified exports listed in Sections 3 & 4.

---

## 2. Installation & Setup

```bash
# Web Admin
npm install @shygon/admin-ui vue

# Mobile H5
npm install @shygon/mobile-ui vue
```

### Volar / IDE Global Types (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "types": ["@shygon/admin-ui/global", "@shygon/mobile-ui/global"]
  }
}
```

### Entry Registration (`main.ts`)

```ts
// Web Admin — Full registration (supports optional prefix & initial theme)
import { createApp } from 'vue'
import ShygonAdminUI from '@shygon/admin-ui'
import '@shygon/admin-ui/style.css'
import App from './App.vue'

createApp(App).use(ShygonAdminUI, { theme: 'light' }).mount('#app')
```

```ts
// Mobile H5 — Full registration
import { createApp } from 'vue'
import ShygonMobileUI from '@shygon/mobile-ui'
import '@shygon/mobile-ui/style.css'
import App from './App.vue'

createApp(App).use(ShygonMobileUI, { theme: 'light' }).mount('#app')
```

Tree-shaking named import (`import { SButton, SCard } from '@shygon/admin-ui'`) and per-component plugin install (`app.use(SButton)`) are also supported on every component.

---

## 3. Verified Export Whitelist & Key Contracts — `@shygon/admin-ui`

### Components (72 including `SAdminShell`)
- **General (8)**: `SIcon`, `SButton`, `SCard`, `SDivider`, `SKbd`, `SCopyText`, `SSplitter`, `SWatermark`
- **Form (19)**: `SForm`, `SFormItem`, `SInput`, `SAutoComplete`, `STextarea`, `SSelect`, `SCascader`, `STransfer`, `SCheckbox`, `SRadioGroup`, `SSwitch`, `SInputNumber`, `SSlider`, `SRate`, `SDatePicker`, `SDateRangePicker`, `STimePicker`, `SColorPicker`, `SUpload`
- **Data Display & Charts (24)**: `STable`, `SVirtualList`, `SQRCode`, `SBadge`, `STag`, `SAvatar`, `SProgress`, `SCollapse`, `STree`, `SImagePreview`, `SDescriptions`, `SStatistic`, `STimeline`, `SEmpty`, `SSkeleton`, `STooltip`, `SSparkline`, `SChartArea`, `SBarChart`, `SDonutChart`, `SRadarChart`, `SHeatmapChart`, `SFunnelChart`, `SGaugeChart`
- **Navigation, Tabs & Theme (13)**: `SAdminShell`, `SConfigProvider`, `SPageTabs`, `SSegmented`, `STabs`, `SBreadcrumb`, `SSteps`, `SDropdown`, `SPagination`, `SBackTop`, `STour`, `SCommandPalette`, `SThemeCustomizer`
- **Feedback (8)**: `SAlert`, `SModal`, `SDrawer`, `SPopconfirm`, `SResult`, `SSpin`, `SToastContainer`, `SNotificationContainer`

### Composables, Imperative APIs & Auto-Import Resolver
- `useTheme()` → `{ theme: Ref<'light' | 'dark'>, setTheme(t), toggleTheme() }`
- `useShygonConfig()` → `{ locale, size, reducedMotion, setLocale('zh-CN' | 'zh-TW' | 'en-US' | 'ja-JP') }`
- `useToast()` → `{ toasts, push({ title, description?, tone?: 'primary'|'success'|'warning'|'danger'|'info', duration? }), remove(id) }`
- `useNotification()` → `{ items, notify({ title, message, tone?: 'primary'|'success'|'warning'|'danger', actionLabel?, onAction?, duration? }), close(id) }`
- `confirmModal({ title, content, danger?, confirmText?, cancelText?, onOk?: () => Promise<void> | void })` → `Promise<boolean>`
- `ShygonAdminResolver({ importStyle?: boolean })` — Official `unplugin-vue-components` resolver
- `zhCN` / `zhTW` / `enUS` / `jaJP` — Built-in 4-language locale packs for `<SConfigProvider>`

### High-Frequency Prop / `v-model` Signatures
```ts
// SButton
{ variant?: 'primary'|'secondary'|'soft'|'ghost'|'amber'|'danger'; size?: 'sm'|'md'|'lg'; icon?: IconName; iconRight?: IconName; loading?: boolean; disabled?: boolean; pill?: boolean; block?: boolean; type?: 'button'|'submit'|'reset' }

// SCard
{ variant?: 'surface'|'subtle'|'forest'|'amber'; padding?: 'none'|'sm'|'md'|'lg'; hoverable?: boolean; title?: string; subtitle?: string } // Slots: header, extra, default, footer

// SInput / STextarea
// v-model: string
{ label?: string; placeholder?: string; icon?: IconName; clearable?: boolean; hint?: string; error?: string; type?: string; size?: 'sm'|'md' } // SInput slot: suffix

// SSelect
// v-model: string | string[]
{ options: { label: string; value: string; hint?: string; disabled?: boolean }[]; label?: string; placeholder?: string; searchable?: boolean; multiple?: boolean }

// SDatePicker / STimePicker / SColorPicker
// v-model: string ('YYYY-MM-DD' | 'HH:mm' | '#RRGGBB')

// SCascader / STransfer
// SCascader: v-model: string[]; options: { label: string; value: string; disabled?: boolean; children?: CascaderNode[] }[]; searchable?: boolean; maxDisplayLevels?: number; showAllLevels?: boolean; maxVisibleCols?: number; checkStrictly?: boolean
// STransfer: v-model: string[]; data: { key: string; label: string; tag?: string }[]

// STree
// v-model:selected: string; v-model:checked: string[]
{ data: { id: string; label: string; badge?: string | number; children?: TreeNodeData[] }[]; checkable?: boolean; defaultExpanded?: string[] }

// SSegmented / STabs
// SSegmented: v-model: string; options: { label: string; value: string; badge?: string | number }[]; size?: 'sm'|'md'; block?: boolean
// STabs: v-model: string; items: { label: string; value: string; count?: number }[]

// SModal / SDrawer
// v-model: boolean; title: string; subtitle?: string; width?: string; Slots: default, footer

// Charts
// SChartArea: { data: { label: string; primary: number; secondary: number }[]; primaryLabel?: string; secondaryLabel?: string; unit?: string }
// SBarChart: { data: { label: string; value: number; tone?: 'primary'|'amber'|'moss'|'mist' }[]; unit?: string }
// SDonutChart: { data: { label: string; value: number; color: string }[]; size?: number; stroke?: number; centerLabel?: string }
// SRadarChart: { axes: { label: string; current: number; baseline: number }[]; currentLabel?: string; baselineLabel?: string; size?: number }
// SHeatmapChart: { weeks?: number }
// SFunnelChart: { stages: { label: string; value: number; color?: string }[] }
// SGaugeChart: { value: number; label?: string; subtitle?: string; size?: number }
// SSparkline: { data: number[]; color?: string; width?: number; height?: number }

// SAdminShell
// Props: menuGroups: NavMenuGroup[]; activeView: string; tabs: WorkspaceTab[]; user?: { name: string; role: string; tone?: 'tea'|'amber' }
// Emits: update:activeView, openCommand, openCustomizer, startTour, logout, closeTab, refreshTab, closeOthers, closeRight, closeAll, reorderTab, reorderGroup, reorderChild
```

---

## 4. Verified Export Whitelist & Key Contracts — `@shygon/mobile-ui`

### Components (62)
- **Basic (7)**: `SmIcon`, `SmButton`, `SmCard`, `SmTag`, `SmBadge`, `SmDivider`, `SmGrid`
- **Form (16)**: `SmField`, `SmSearchBar`, `SmPasscodeInput`, `SmSignature`, `SmCascader`, `SmUploader`, `SmTreeSelect`, `SmSwitch`, `SmStepper`, `SmCheckbox`, `SmRadioGroup`, `SmRate`, `SmSlider`, `SmPicker`, `SmPickerGroup`, `SmCalendar`
- **Display & Charts (23)**: `SmList`, `SmAreaChart`, `SmBarChart`, `SmDonutChart`, `SmGaugeChart`, `SmRadarChart`, `SmHeatmapChart`, `SmFunnelChart`, `SmSparkline`, `SmCarousel`, `SmPullRefresh`, `SmImagePreview`, `SmCountDown`, `SmCell`, `SmCellGroup`, `SmProgressRing`, `SmLikeButton`, `SmSkeleton`, `SmCollapse`, `SmSwipeCell`, `SmSteps`, `SmEmpty`, `SmNoticeBar`
- **Navigation & Config (8)**: `SmConfigProvider`, `SmNavBar`, `SmTabs`, `SmSegmented`, `SmTabBar`, `SmIndexBar`, `SmFab`, `SmBackTop`
- **Feedback (8)**: `SmSheet`, `SmFloatingPanel`, `SmActionSheet`, `SmShareSheet`, `SmDialog`, `SmPopover`, `SmResult`, `SmToast`

### Composables, Imperative APIs & Auto-Import Resolver
- `useTheme()` → `{ theme, setTheme, toggleTheme }`
- `useMobileConfig()` → `{ locale, reducedMotion, setLocale('zh-CN' | 'zh-TW' | 'en-US' | 'ja-JP') }`
- `useMobileToast()` → `{ state, show(message: string, tone?: 'forest'|'amber'|'clay', duration?: number) }`
- `confirmDialog({ title, message, confirmText?, cancelText?, onOk?: () => Promise<void> | void })` → `Promise<boolean>`
- `ShygonMobileResolver({ importStyle?: boolean })` — Official `unplugin-vue-components` resolver

### High-Frequency Prop / `v-model` Signatures
```ts
// SmButton
{ variant?: 'primary'|'secondary'|'soft'|'amber'|'danger'|'ghost'; size?: 'sm'|'md'|'lg'; icon?: MobileIconName; pill?: boolean; block?: boolean; loading?: boolean; disabled?: boolean }

// SmCard
{ variant?: 'surface'|'forest'|'amber'|'subtle'; padding?: 'none'|'sm'|'md'; pressable?: boolean }

// SmTabBar (supports click glide, finger drag, scroll-hide, dual-ring halo ripple + 360° icon spin)
// v-model: string; tabs: { id: string; label: string; icon: MobileIconName }[]; hidden?: boolean

// SmBackTop (warm tea-forest little rocket)
// Props: visible: boolean; tabBarHidden?: boolean; Emits: launch

// SmSheet / SmActionSheet / SmShareSheet / SmDialog / SmFloatingPanel
// v-model: boolean; optional teleport?: string | HTMLElement

// SmPicker / SmCalendar / SmCascader
// SmPicker: v-model:open: boolean; v-model: string; options: { label: string; value: string; description?: string }[]; title?: string
// SmCalendar: v-model:open: boolean; v-model: [string, string]
// SmCascader: v-model:open: boolean; v-model: string[]; options: { label: string; value: string; children?: MobileCasNode[] }[]; title?: string

// SmAreaChart / SmBarChart / SmDonutChart / SmGaugeChart / SmRadarChart / SmFunnelChart
// SmAreaChart: { data: { label: string; value: number }[]; title?: string; unit?: string }
// SmBarChart: { data: { label: string; value: number }[]; unit?: string }
// SmDonutChart: { data: { label: string; value: number; color: string }[]; centerLabel?: string }
// SmGaugeChart: { value: number; label?: string; subtitle?: string }
```

---

## 5. Essential CSS Tokens Reference (`@shygon/tokens`)

| Category | CSS Variables |
| :--- | :--- |
| Canvas & Surfaces | `--sg-bg-canvas`, `--sg-bg-subtle`, `--sg-bg-surface`, `--sg-bg-elevated`, `--sg-bg-inset`, `--sg-bg-glass` |
| Flat 2.0 Gradients | `--sg-surface-grad`, `--sg-elevated-grad`, `--sg-soft-grad`, `--sg-amber-grad`, `--sg-clay-grad`, `--sg-forest-grad`, `--sg-primary-gradient` |
| Brand & Semantic | `--sg-primary-500`, `--sg-primary-600`, `--sg-primary-soft`, `--sg-primary-ring`, `--sg-amber-500`, `--sg-clay-500`, `--sg-moss-500`, `--sg-mist-500` |
| Text | `--sg-text-primary`, `--sg-text-secondary`, `--sg-text-tertiary`, `--sg-text-disabled`, `--sg-text-on-primary` |
| Borders & Rim Light | `--sg-border-subtle`, `--sg-border-default`, `--sg-border-strong`, `--sg-rim-light`, `--sg-rim-tint`, `--sg-rim-primary` |
| Shadows | `--sg-shadow-xs`, `--sg-shadow-sm`, `--sg-shadow-md`, `--sg-shadow-lg`, `--sg-shadow-primary`, `--sg-shadow-inset` |
| Motion | `--sg-ease-tactile`, `--sg-ease-spring`, `--sg-ease-out-expo`, `--sg-duration-fast`, `--sg-duration-normal` |
| Radii | `--sg-radius-sm` (`9px`), `--sg-radius-md` (`12px`), `--sg-radius-lg` (`16px`), `--sg-radius-xl` (`22px`), `--sg-radius-pill` (`9999px`) |

---

## 6. Copy-Paste Golden Templates

### Template A: Web Admin Minimal Workbench (`App.vue`)

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  SAdminShell,
  SCard,
  SButton,
  SChartArea,
  SBackTop,
  SToastContainer,
  SNotificationContainer,
  SThemeCustomizer,
  useToast,
  type NavMenuGroup,
  type WorkspaceTab,
} from '@shygon/admin-ui'

const { push } = useToast()
const activeView = ref('overview')
const tuneOpen = ref(false)

const menuGroups = ref<NavMenuGroup[]>([
  {
    id: 'g-main',
    label: '工作台',
    icon: 'dashboard',
    children: [
      { id: 'overview', label: '数据概览', en: 'Overview', icon: 'dashboard', affix: true },
      { id: 'orders', label: '订单管理', en: 'Orders', icon: 'table' },
    ],
  },
])

const tabs = ref<WorkspaceTab[]>([
  { id: 'overview', label: '数据概览', icon: 'dashboard', affix: true },
])

const openView = (id: string) => {
  const leaf = menuGroups.value.flatMap((g) => g.children).find((c) => c.id === id)
  if (leaf && !tabs.value.some((t) => t.id === id)) {
    tabs.value.push({ id: leaf.id, label: leaf.label, icon: leaf.icon, affix: leaf.affix })
  }
  activeView.value = id
}

const trend = [
  { label: '周一', primary: 68, secondary: 45 },
  { label: '周二', primary: 92, secondary: 62 },
  { label: '周三', primary: 118, secondary: 84 },
]
</script>

<template>
  <SAdminShell
    :menu-groups="menuGroups"
    :active-view="activeView"
    :tabs="tabs"
    @update:active-view="openView"
    @open-customizer="tuneOpen = true"
    @close-tab="(id) => (tabs = tabs.filter((t) => t.affix || t.id !== id))"
  >
    <SCard title="经营趋势" subtitle="Warm Tea Forest × Sage Linen">
      <template #extra>
        <SButton variant="primary" size="sm" @click="push({ title: '已刷新数据', tone: 'success' })">
          刷新
        </SButton>
      </template>
      <SChartArea :data="trend" unit="k" />
    </SCard>
  </SAdminShell>

  <SThemeCustomizer v-model="tuneOpen" />
  <SBackTop />
  <SToastContainer />
  <SNotificationContainer />
</template>
```

### Template B: Mobile H5 Page with Auto-Hide TabBar, Rocket & Touch Chart (`App.vue`)

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  SmCard,
  SmButton,
  SmAreaChart,
  SmTabBar,
  SmBackTop,
  SmToast,
  useMobileToast,
  type MobileTab,
} from '@shygon/mobile-ui'

const { show } = useMobileToast()
const activeTab = ref('home')
const tabBarHidden = ref(false)
const scrollTop = ref(0)
const mainRef = ref<HTMLElement | null>(null)
let idleTimer: number | null = null

const tabs: MobileTab[] = [
  { id: 'home', label: '首页', icon: 'home' },
  { id: 'explore', label: '发现', icon: 'compass' },
  { id: 'stats', label: '报表', icon: 'grid' },
  { id: 'me', label: '我的', icon: 'user' },
]

const onScroll = () => {
  const y = mainRef.value?.scrollTop ?? 0
  scrollTop.value = y
  if (y > 16) {
    tabBarHidden.value = true
    if (idleTimer) window.clearTimeout(idleTimer)
    idleTimer = window.setTimeout(() => (tabBarHidden.value = false), 240)
  } else {
    tabBarHidden.value = false
  }
}

const data = [
  { label: '一', value: 52 },
  { label: '二', value: 78 },
  { label: '三', value: 96 },
  { label: '四', value: 114 },
]
</script>

<template>
  <div style="position: relative; height: 100dvh; overflow: hidden">
    <main ref="mainRef" style="height: 100%; overflow-y: auto; padding: 16px 16px 96px" @scroll.passive="onScroll">
      <SmCard padding="md">
        <SmAreaChart :data="data" title="本周活跃" unit="k" />
        <SmButton variant="primary" block style="margin-top: 12px" @click="show('操作成功', 'forest')">
          立即同步
        </SmButton>
      </SmCard>
    </main>

    <SmTabBar v-model="activeTab" :tabs="tabs" :hidden="tabBarHidden" />
    <SmBackTop
      :visible="scrollTop > 80"
      :tab-bar-hidden="tabBarHidden"
      @launch="mainRef?.scrollTo({ top: 0, behavior: 'smooth' })"
    />
    <SmToast />
  </div>
</template>
```

---

## 7. 给人类开发者的 AI 提示词模板（直接复制发给 AI）

当你把本文件（`docs/AI_GUIDE.md`）提供给 Claude Code / Cursor / Windsurf 等 AI 助手时，可直接附加以下提示词：

> 请阅读 `docs/AI_GUIDE.md`，严格按照 Shygon UI 的组件名称、Props 契约和 `--sg-*` 设计变量（严禁硬编码颜色），帮我用 `@shygon/admin-ui`（或 `@shygon/mobile-ui`）构建一个【替换为你的业务页面，例如：会员管理列表页 / 销售数据看板 / 移动端预约下单页】，保持扁平化 2.0 暖茶森绿质感并兼容亮/暗双主题。

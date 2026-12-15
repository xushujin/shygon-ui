<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import SIcon, { type IconName } from '../components/SIcon.vue'
import SAvatar from '../components/SAvatar.vue'
import SBadge from '../components/SBadge.vue'
import SPageTabs, { type WorkspaceTab } from '../components/SPageTabs.vue'
import { useTheme } from '../composables/useTheme'

export interface NavLeaf {
  id: string
  label: string
  en: string
  icon: IconName
  badge?: string
  affix?: boolean
}

export interface NavMenuGroup {
  id: string
  label: string
  icon: IconName
  children: NavLeaf[]
}

const props = defineProps<{
  menuGroups: NavMenuGroup[]
  activeView: string
  tabs: WorkspaceTab[]
  user?: { name: string; role: string; tone?: 'tea' | 'amber' }
}>()

const emit = defineEmits<{
  'update:activeView': [id: string]
  openCommand: []
  openCustomizer: []
  startTour: []
  logout: []
  closeTab: [id: string]
  refreshTab: [id: string]
  closeOthers: [id: string]
  closeRight: [id: string]
  closeAll: []
  reorderTab: [fromId: string, toId: string]
  reorderGroup: [fromGroupId: string, toGroupId: string, position: 'before' | 'after']
  reorderChild: [
    payload: {
      groupId: string
      fromChildId: string
      toChildId: string
      position: 'before' | 'after'
    },
  ]
}>()

const { theme, toggleTheme } = useTheme()
const collapsed = ref(false)
const mobileOpen = ref(false)
const expandedGroups = ref<string[]>(props.menuGroups.map((g) => g.id))

// Dynamic resizable sidebar width (210px ~ 420px, persisted)
const SIDEBAR_W_KEY = 'shygon-admin-sidebar-width'
const DEFAULT_SIDEBAR_W = 262
const MIN_SIDEBAR_W = 210
const MAX_SIDEBAR_W = 420

const loadSidebarWidth = () => {
  try {
    const raw = Number(window.localStorage.getItem(SIDEBAR_W_KEY))
    if (!Number.isNaN(raw) && raw >= MIN_SIDEBAR_W && raw <= MAX_SIDEBAR_W) return raw
  } catch {
    // ignore
  }
  return DEFAULT_SIDEBAR_W
}

const sidebarWidth = ref(loadSidebarWidth())
const isResizingSidebar = ref(false)
let resizeStartX = 0
let resizeStartW = DEFAULT_SIDEBAR_W

const onResizeDown = (e: PointerEvent) => {
  if (collapsed.value) return
  e.preventDefault()
  isResizingSidebar.value = true
  isTrackingLayout.value = true
  resizeStartX = e.clientX
  resizeStartW = sidebarWidth.value
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}

const onResizeMove = (e: PointerEvent) => {
  if (!isResizingSidebar.value) return
  const next = Math.round(
    Math.min(MAX_SIDEBAR_W, Math.max(MIN_SIDEBAR_W, resizeStartW + (e.clientX - resizeStartX))),
  )
  sidebarWidth.value = next
  nextTick(() => measureSlider(true))
}

const onResizeUp = (e: PointerEvent) => {
  if (!isResizingSidebar.value) return
  isResizingSidebar.value = false
  isTrackingLayout.value = false
  if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
    ;(e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId)
  }
  try {
    window.localStorage.setItem(SIDEBAR_W_KEY, String(sidebarWidth.value))
  } catch {
    // ignore
  }
  measureSlider(true)
}

const resetSidebarWidth = () => {
  sidebarWidth.value = DEFAULT_SIDEBAR_W
  try {
    window.localStorage.removeItem(SIDEBAR_W_KEY)
  } catch {
    // ignore
  }
  nextTick(() => trackLayoutDuringTransition(300, true))
}

// Drag & Drop State (strictly within the same directory level)
type DragState =
  | { kind: 'group'; groupId: string }
  | { kind: 'child'; groupId: string; childId: string }
  | null

const dragState = ref<DragState>(null)
const dropHint = ref<{
  targetKind: 'group' | 'child'
  groupId: string
  childId?: string
  position: 'before' | 'after'
} | null>(null)

// Vertical sliding highlight pill & arrival ripple/spin for sidebar menu
const navRef = ref<HTMLElement | null>(null)
const sliderTop = ref(0)
const sliderHeight = ref(0)
const sliderLeft = ref(0)
const sliderWidth = ref(0)
const sliderVisible = ref(false)
const sliderDur = ref(420)
const isGliding = ref(false)
const isTrackingLayout = ref(false)
const arrivedId = ref(props.activeView)
const arrivalKey = ref<Record<string, number>>({})

let glideTimer: number | null = null
let arriveTimer: number | null = null
let trackRaf: number | null = null

const isGroupExpanded = (group: NavMenuGroup) => expandedGroups.value.includes(group.id)
const isGroupActive = (g: NavMenuGroup) => g.children.some((c) => c.id === props.activeView)
const isParentSliderHost = (g: NavMenuGroup) =>
  isGroupActive(g) && (collapsed.value || !isGroupExpanded(g))

const measureSlider = (instant = false) => {
  const nav = navRef.value
  if (!nav) return
  const activeBtn = nav.querySelector<HTMLElement>(
    '.nav__child.is-slider-target, .nav__parent.is-slider-host',
  )
  if (!activeBtn) {
    sliderVisible.value = false
    return
  }
  const navRect = nav.getBoundingClientRect()
  const btnRect = activeBtn.getBoundingClientRect()
  if (btnRect.height < 10) {
    sliderVisible.value = false
    return
  }
  const nextTop = btnRect.top - navRect.top + nav.scrollTop
  if (!instant) {
    const dist = Math.abs(nextTop - sliderTop.value)
    sliderDur.value = Math.min(540, Math.max(300, 260 + Math.round(dist * 0.7)))
  }

  sliderTop.value = nextTop
  sliderHeight.value = btnRect.height
  sliderLeft.value = btnRect.left - navRect.left
  sliderWidth.value = btnRect.width
  sliderVisible.value = true
}

const syncSlider = async (instant = false) => {
  await nextTick()
  measureSlider(instant)
}

const stopTracking = () => {
  if (trackRaf !== null) {
    window.cancelAnimationFrame(trackRaf)
    trackRaf = null
  }
  isTrackingLayout.value = false
}

const trackLayoutDuringTransition = (durationMs = 300, instantLock = true) => {
  stopTracking()
  if (instantLock) isTrackingLayout.value = true
  const start = performance.now()
  const step = (now: number) => {
    measureSlider(instantLock)
    if (now - start < durationMs) {
      trackRaf = window.requestAnimationFrame(step)
    } else {
      trackRaf = null
      isTrackingLayout.value = false
      measureSlider(true)
    }
  }
  trackRaf = window.requestAnimationFrame(step)
}

const fireArrival = (id: string, delayMs: number) => {
  if (arriveTimer) window.clearTimeout(arriveTimer)
  arriveTimer = window.setTimeout(() => {
    arrivedId.value = id
    arrivalKey.value[id] = (arrivalKey.value[id] ?? 0) + 1
  }, delayMs)
}

const toggleGroup = (id: string) => {
  const group = props.menuGroups.find((g) => g.id === id)
  const wasExpanded = expandedGroups.value.includes(id)
  if (wasExpanded) {
    expandedGroups.value = expandedGroups.value.filter((x) => x !== id)
  } else {
    expandedGroups.value = [...expandedGroups.value, id]
  }

  if (group && isGroupActive(group)) {
    stopTracking()
    if (wasExpanded) {
      isGliding.value = true
      syncSlider(false).then(() => {
        if (glideTimer) window.clearTimeout(glideTimer)
        glideTimer = window.setTimeout(() => (isGliding.value = false), sliderDur.value)
      })
    } else {
      nextTick(() => trackLayoutDuringTransition(300, false))
    }
  } else {
    nextTick(() => trackLayoutDuringTransition(300, true))
  }
}

const selectNav = (id: string) => {
  if (props.activeView === id) {
    fireArrival(id, 0)
  } else {
    const owner = props.menuGroups.find((g) => g.children.some((c) => c.id === id))
    if (owner && !expandedGroups.value.includes(owner.id)) {
      expandedGroups.value = [...expandedGroups.value, owner.id]
    }
    emit('update:activeView', id)
  }
  mobileOpen.value = false
}

// ── Drag Handlers (within same directory only) ────────────────────────────
const onGroupDragStart = (e: DragEvent, groupId: string) => {
  if (collapsed.value) return
  dragState.value = { kind: 'group', groupId }
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', `group:${groupId}`)
  }
}

const onChildDragStart = (e: DragEvent, groupId: string, childId: string) => {
  if (collapsed.value) return
  e.stopPropagation()
  dragState.value = { kind: 'child', groupId, childId }
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', `child:${groupId}:${childId}`)
  }
}

const onGroupDragOver = (e: DragEvent, groupId: string) => {
  const ds = dragState.value
  if (!ds || ds.kind !== 'group' || ds.groupId === groupId) return
  e.preventDefault()
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const pos = e.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
  dropHint.value = { targetKind: 'group', groupId, position: pos }
}

const onGroupDrop = (e: DragEvent, groupId: string) => {
  const ds = dragState.value
  const hint = dropHint.value
  if (ds && ds.kind === 'group' && ds.groupId !== groupId && hint?.targetKind === 'group') {
    e.preventDefault()
    emit('reorderGroup', ds.groupId, groupId, hint.position)
  }
  dragState.value = null
  dropHint.value = null
}

const onChildDragOver = (e: DragEvent, groupId: string, childId: string) => {
  const ds = dragState.value
  // Strictly restrict child reordering to its own parent directory
  if (!ds || ds.kind !== 'child' || ds.groupId !== groupId || ds.childId === childId) return
  e.preventDefault()
  e.stopPropagation()
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const pos = e.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
  dropHint.value = { targetKind: 'child', groupId, childId, position: pos }
}

const onChildDrop = (e: DragEvent, groupId: string, childId: string) => {
  const ds = dragState.value
  const hint = dropHint.value
  if (
    ds &&
    ds.kind === 'child' &&
    ds.groupId === groupId &&
    ds.childId !== childId &&
    hint?.targetKind === 'child'
  ) {
    e.preventDefault()
    e.stopPropagation()
    emit('reorderChild', {
      groupId,
      fromChildId: ds.childId,
      toChildId: childId,
      position: hint.position,
    })
  }
  dragState.value = null
  dropHint.value = null
}

const onDragEnd = () => {
  dragState.value = null
  dropHint.value = null
}

watch(
  () => props.activeView,
  (nextId) => {
    const owner = props.menuGroups.find((g) => g.children.some((c) => c.id === nextId))
    const hadToExpand = !!(owner && !expandedGroups.value.includes(owner.id))
    if (hadToExpand && owner) {
      expandedGroups.value = [...expandedGroups.value, owner.id]
    }
    stopTracking()
    isGliding.value = true
    syncSlider(false).then(() => {
      if (hadToExpand) trackLayoutDuringTransition(300, false)
      if (glideTimer) window.clearTimeout(glideTimer)
      glideTimer = window.setTimeout(() => (isGliding.value = false), sliderDur.value)
      fireArrival(nextId, Math.max(150, sliderDur.value - 130))
    })
  },
)

// Re-sync slider smoothly whenever menu order changes!
watch(
  () => props.menuGroups.map((g) => `${g.id}:${g.children.map((c) => c.id).join(',')}`).join('|'),
  () => {
    syncSlider(false)
  },
)

watch(collapsed, () => nextTick(() => trackLayoutDuringTransition(310, true)))

let ro: ResizeObserver | null = null
onMounted(() => {
  syncSlider(true)
  if (navRef.value && typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => measureSlider(true))
    ro.observe(navRef.value)
  }
})
onUnmounted(() => {
  ro?.disconnect()
  stopTracking()
  if (glideTimer) window.clearTimeout(glideTimer)
  if (arriveTimer) window.clearTimeout(arriveTimer)
})

const activeCrumb = computed(() => {
  for (const g of props.menuGroups) {
    const child = g.children.find((c) => c.id === props.activeView)
    if (child) return { group: g.label, page: child.label }
  }
  return { group: 'Shygon', page: '' }
})
</script>

<template>
  <div
    class="shell"
    :class="{ 'is-collapsed': collapsed, 'is-resizing': isResizingSidebar }"
    :style="{ '--sidebar-w': `${sidebarWidth}px` }"
  >
    <!-- Mobile backdrop -->
    <Transition name="sg-fade">
      <div v-if="mobileOpen" class="shell__backdrop" @click="mobileOpen = false" />
    </Transition>

    <!-- Warm Linen 2-Level Sidebar -->
    <aside class="shell__sidebar" data-tour="sidebar" :class="{ 'is-mobile-open': mobileOpen }">
      <div class="brand">
        <div class="brand__mark">
          <SIcon name="leaf-seal" :size="22" />
        </div>
        <div v-if="!collapsed" class="brand__text">
          <strong>Shygon</strong>
          <span>Admin UI · Flat 2.0</span>
        </div>
      </div>

      <nav ref="navRef" class="nav" aria-label="主导航（支持二级菜单与同级拖拽排序）">
        <!-- Vertical Gliding Warm Tea-Forest Highlight Block -->
        <span
          v-show="sliderVisible"
          class="nav__slider"
          :class="{ 'is-gliding': isGliding, 'is-tracking': isTrackingLayout }"
          :style="{
            top: `${sliderTop}px`,
            left: `${sliderLeft}px`,
            width: `${sliderWidth}px`,
            height: `${sliderHeight}px`,
            transitionDuration: isTrackingLayout ? '0ms' : `${sliderDur}ms`,
          }"
          aria-hidden="true"
        />

        <div
          v-for="group in menuGroups"
          :key="group.id"
          class="nav-group"
          :class="{
            'is-active': isGroupActive(group),
            'is-open': isGroupExpanded(group),
            'is-dragging': dragState?.kind === 'group' && dragState.groupId === group.id,
            'is-drop-before':
              dropHint?.targetKind === 'group' &&
              dropHint.groupId === group.id &&
              dropHint.position === 'before',
            'is-drop-after':
              dropHint?.targetKind === 'group' &&
              dropHint.groupId === group.id &&
              dropHint.position === 'after',
          }"
        >
          <!-- Level 1 Parent Button (Draggable within Level 1) -->
          <div
            class="nav__parent-row"
            :draggable="!collapsed"
            @dragstart="onGroupDragStart($event, group.id)"
            @dragover="onGroupDragOver($event, group.id)"
            @drop="onGroupDrop($event, group.id)"
            @dragend="onDragEnd"
          >
            <button
              type="button"
              class="nav__parent"
              :class="{
                'is-active': isGroupActive(group),
                'is-slider-host': isParentSliderHost(group),
              }"
              :aria-expanded="isGroupExpanded(group)"
              :title="collapsed ? group.label : '点击展开/折叠，拖拽可调整同级目录次序'"
              @click="collapsed ? selectNav(group.children[0]?.id ?? activeView) : toggleGroup(group.id)"
            >
              <span v-if="!collapsed" class="nav__grip">
                <SIcon name="grip" :size="13" />
              </span>
              <span class="nav__icon">
                <SIcon :name="group.icon" :size="18" />
              </span>
              <span v-if="!collapsed" class="nav__label">{{ group.label }}</span>
              <SIcon
                v-if="!collapsed"
                name="chevron-down"
                :size="14"
                class="nav__chev"
                :class="{ 'is-open': isGroupExpanded(group) }"
              />
            </button>
          </div>

          <!-- Level 2 Collapsible Submenu (Draggable within own directory only) -->
          <div
            v-if="!collapsed"
            class="nav__sub-wrap"
            :class="{ 'is-open': isGroupExpanded(group) }"
          >
            <div class="nav__sub-list">
              <div
                v-for="child in group.children"
                :key="child.id"
                class="nav__child-row"
                :class="{
                  'is-dragging': dragState?.kind === 'child' && dragState.childId === child.id,
                  'is-drop-before':
                    dropHint?.targetKind === 'child' &&
                    dropHint.childId === child.id &&
                    dropHint.position === 'before',
                  'is-drop-after':
                    dropHint?.targetKind === 'child' &&
                    dropHint.childId === child.id &&
                    dropHint.position === 'after',
                }"
                draggable="true"
                @dragstart="onChildDragStart($event, group.id, child.id)"
                @dragover="onChildDragOver($event, group.id, child.id)"
                @drop="onChildDrop($event, group.id, child.id)"
                @dragend="onDragEnd"
              >
                <button
                  type="button"
                  class="nav__child"
                  :class="{
                    'is-active': activeView === child.id && isGroupExpanded(group),
                    'is-slider-target':
                      activeView === child.id && isGroupExpanded(group) && !collapsed,
                  }"
                  @click="selectNav(child.id)"
                >
                  <span class="nav__grip is-child">
                    <SIcon name="grip" :size="12" />
                  </span>
                  <span class="nav__child-icon-stage">
                    <template v-if="arrivedId === child.id && arrivalKey[child.id]">
                      <span :key="`nr1-${arrivalKey[child.id]}`" class="nav__ripple is-inner" />
                      <span :key="`nr2-${arrivalKey[child.id]}`" class="nav__ripple is-outer" />
                    </template>
                    <span
                      :key="`nic-${child.id}-${arrivalKey[child.id] ?? 0}`"
                      class="nav__child-icon"
                      :class="{
                        'is-spinning': arrivedId === child.id && (arrivalKey[child.id] ?? 0) > 0,
                      }"
                    >
                      <SIcon :name="child.icon" :size="15" />
                    </span>
                  </span>
                  <span class="nav__label">{{ child.label }}</span>
                  <SBadge
                    v-if="child.badge"
                    :tone="activeView === child.id ? 'neutral' : 'amber'"
                    size="sm"
                    :class="{ 'is-on-forest': activeView === child.id }"
                  >
                    {{ child.badge }}
                  </SBadge>
                </button>
              </div>
            </div>
          </div>

          <!-- Floating Hover Submenu when Sidebar is Collapsed -->
          <div v-else class="nav__flyout">
            <div class="nav__flyout-head">{{ group.label }}</div>
            <button
              v-for="child in group.children"
              :key="child.id"
              type="button"
              class="nav__flyout-item"
              :class="{ 'is-active': activeView === child.id }"
              @click="selectNav(child.id)"
            >
              <SIcon :name="child.icon" :size="15" />
              <span>{{ child.label }}</span>
              <SBadge v-if="child.badge" tone="amber" size="sm">{{ child.badge }}</SBadge>
            </button>
          </div>
        </div>
      </nav>

      <div class="sidebar__footer">
        <div class="profile-chip">
          <SAvatar :name="user?.name ?? '林栖'" :tone="user?.tone ?? 'tea'" size="sm" online />
          <div v-if="!collapsed" class="profile-chip__info">
            <strong>{{ user?.name ?? '林栖' }}</strong>
            <small>{{ user?.role ?? '设计系统负责人' }}</small>
          </div>
          <button
            v-if="!collapsed"
            type="button"
            class="logout-mini"
            title="退出登录"
            aria-label="退出登录"
            @click="emit('logout')"
          >
            <SIcon name="log-out" :size="15" />
          </button>
        </div>
      </div>

      <!-- Draggable Right-Edge Resize Sash -->
      <div
        v-if="!collapsed"
        class="sidebar__resizer desktop-only"
        :class="{ 'is-active': isResizingSidebar }"
        role="separator"
        aria-orientation="vertical"
        :aria-valuenow="sidebarWidth"
        :aria-valuemin="MIN_SIDEBAR_W"
        :aria-valuemax="MAX_SIDEBAR_W"
        title="左右拖拽调整侧边栏宽度（双击恢复默认）"
        @pointerdown="onResizeDown"
        @pointermove="onResizeMove"
        @pointerup="onResizeUp"
        @pointercancel="onResizeUp"
        @dblclick="resetSidebarWidth"
      >
        <span class="sidebar__resizer-line" />
        <span v-if="isResizingSidebar" class="sidebar__resizer-badge sg-num">
          {{ sidebarWidth }}px
        </span>
      </div>
    </aside>

    <!-- Main Stage -->
    <div class="shell__main">
      <!-- Frosted Glass Topbar -->
      <header class="topbar sg-surface-glass">
        <div class="topbar__left">
          <button
            type="button"
            class="icon-btn desktop-only"
            aria-label="切换侧栏"
            @click="collapsed = !collapsed"
          >
            <SIcon name="panel-left" :size="17" />
          </button>
          <button
            type="button"
            class="icon-btn mobile-only"
            aria-label="展开菜单"
            @click="mobileOpen = !mobileOpen"
          >
            <SIcon name="panel-left" :size="17" />
          </button>
          <div class="crumb">
            <span class="crumb__root">{{ activeCrumb.group }}</span>
            <SIcon name="chevron-right" :size="14" class="crumb__sep" />
            <strong class="crumb__curr">{{ activeCrumb.page }}</strong>
          </div>
        </div>

        <div class="topbar__right">
          <button type="button" class="cmd-trigger" data-tour="cmd" @click="emit('openCommand')">
            <SIcon name="search" :size="15" />
            <span>快速检索或执行指令…</span>
            <kbd>⌘K</kbd>
          </button>

          <button
            type="button"
            class="icon-btn"
            title="开启功能漫游指引"
            aria-label="漫游指引"
            @click="emit('startTour')"
          >
            <SIcon name="compass" :size="16" />
          </button>

          <button
            type="button"
            class="icon-btn"
            data-tour="tune"
            title="实时设计系统调音台"
            aria-label="设计调音台"
            @click="emit('openCustomizer')"
          >
            <SIcon name="sliders" :size="16" />
          </button>

          <button
            type="button"
            class="theme-pill"
            data-tour="theme"
            :aria-label="theme === 'light' ? '切换至暮林暗色' : '切换至晨露浅色'"
            @click="toggleTheme"
          >
            <SIcon :name="theme === 'light' ? 'moon' : 'sun'" :size="16" />
            <span class="theme-pill__text">{{ theme === 'light' ? '晨露亚麻' : '暮林松烟' }}</span>
          </button>

          <button
            type="button"
            class="icon-btn logout-top"
            title="退出登录"
            aria-label="退出登录"
            @click="emit('logout')"
          >
            <SIcon name="log-out" :size="15" />
          </button>
        </div>
      </header>

      <!-- Multi-Tab Workspace Bar (also draggable to reorder!) -->
      <SPageTabs
        :tabs="tabs"
        :active-id="activeView"
        @select="(id) => emit('update:activeView', id)"
        @close="(id) => emit('closeTab', id)"
        @refresh="(id) => emit('refreshTab', id)"
        @close-others="(id) => emit('closeOthers', id)"
        @close-right="(id) => emit('closeRight', id)"
        @close-all="emit('closeAll')"
        @reorder="(fromId, toId) => emit('reorderTab', fromId, toId)"
      />

      <main class="shell__content">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped>
.shell {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: grid;
  grid-template-columns: var(--sidebar-w, 262px) minmax(0, 1fr);
  transition: grid-template-columns 280ms var(--sg-ease-out-expo);
}

.shell.is-resizing {
  transition: none;
  user-select: none;
  cursor: col-resize;
}

.shell.is-collapsed {
  grid-template-columns: 78px minmax(0, 1fr);
}

.shell__sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 18px 14px;
  background: var(--sg-bg-subtle);
  border-right: 1px solid var(--sg-border-subtle);
  z-index: 30;
}

.brand {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 4px 6px 18px;
}

.brand__mark {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: var(--sg-primary-gradient);
  color: var(--sg-text-on-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: inset 0 1px 0 var(--sg-rim-primary), var(--sg-shadow-primary);
}

.brand__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.brand__text strong { font-size: 16px; font-weight: 750; letter-spacing: -0.02em; line-height: 1.2; }
.brand__text span { font-size: 11px; color: var(--sg-text-tertiary); }

.nav {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow-y: auto;
  overflow-x: visible;
}
.shell.is-collapsed .nav {
  overflow: visible;
}

/* Gliding Vertical Warm Tea-Forest Highlight Block */
.nav__slider {
  position: absolute;
  border-radius: 11px;
  background: var(--sg-primary-gradient);
  border: 1px solid rgba(255, 252, 244, 0.22);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.28),
    inset 0 -1px 0 rgba(18, 37, 25, 0.22),
    0 6px 16px -4px rgba(60, 115, 81, 0.45);
  transition-property: top, left, width, height, box-shadow;
  transition-timing-function: cubic-bezier(0.32, 1.18, 0.36, 1);
  pointer-events: none;
  z-index: 0;
  will-change: top, height;
}
.nav__slider.is-gliding {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.38),
    0 8px 22px -3px rgba(60, 115, 81, 0.56),
    0 0 16px rgba(138, 196, 154, 0.38);
}

.nav-group {
  position: relative;
  z-index: 1;
  border-radius: 13px;
  transition: opacity 160ms, background-color 160ms;
}
.nav-group.is-dragging { opacity: 0.4; }
.nav-group.is-drop-before::before,
.nav-group.is-drop-after::after,
.nav__child-row.is-drop-before::before,
.nav__child-row.is-drop-after::after {
  content: '';
  position: absolute;
  left: 8px;
  right: 8px;
  height: 2.5px;
  border-radius: 999px;
  background: var(--sg-primary-500);
  box-shadow: 0 0 8px rgba(60, 115, 81, 0.55);
  z-index: 5;
  pointer-events: none;
}
.nav-group.is-drop-before::before,
.nav__child-row.is-drop-before::before { top: -2px; }
.nav-group.is-drop-after::after,
.nav__child-row.is-drop-after::after { bottom: -2px; }

.nav__parent-row,
.nav__child-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
}
.nav__child-row.is-dragging { opacity: 0.4; }

.nav__grip {
  position: absolute;
  left: -2px;
  top: 50%;
  transform: translateY(-50%);
  width: 12px;
  opacity: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: currentColor;
  cursor: grab;
  pointer-events: none;
}
.nav__parent-row:hover .nav__grip,
.nav__child-row:hover .nav__grip {
  opacity: 0.42;
}

.nav__parent {
  position: relative;
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 10px 0 13px;
  border-radius: var(--sg-radius-md);
  border: 1px solid transparent;
  background: transparent;
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 13.5px;
  font-weight: 650;
  cursor: pointer;
  text-align: left;
}
.shell.is-collapsed .nav__parent {
  justify-content: center;
  padding: 0;
}
.nav__parent:hover {
  background: rgba(60, 115, 81, 0.06);
  color: var(--sg-text-primary);
}
.nav__parent.is-active { color: var(--sg-primary-600); }
.nav__parent.is-slider-host { color: #FCFBF7; }
.nav__parent.is-slider-host:hover { background: transparent; color: #FCFBF7; }
.nav__parent.is-slider-host .nav__chev { color: rgba(252, 251, 247, 0.85); }

.nav__label {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nav__chev {
  color: var(--sg-text-tertiary);
  transition: transform 240ms var(--sg-ease-spring);
}
.nav__chev.is-open { transform: rotate(180deg); }

/* Level 2 Submenu Smooth Accordion */
.nav__sub-wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 260ms var(--sg-ease-out-expo);
}
.nav__sub-wrap.is-open { grid-template-rows: 1fr; }

.nav__sub-list {
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin-left: 19px;
  padding: 4px 0 4px 10px;
  border-left: 1.5px solid var(--sg-border-default);
}

.nav__child {
  flex: 1;
  min-width: 0;
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 9px;
  height: 36px;
  padding: 0 10px 0 13px;
  border-radius: 11px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 550;
  cursor: pointer;
  text-align: left;
}

.nav__child:hover:not(.is-active) {
  background: rgba(60, 115, 81, 0.07);
  color: var(--sg-text-primary);
}
.nav__child.is-active { color: #FCFBF7; font-weight: 650; }

.nav__child-icon-stage {
  position: relative;
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.nav__child-icon {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.nav__child-icon.is-spinning {
  animation: s-nav-spin-arrive 540ms cubic-bezier(0.22, 1.26, 0.36, 1) both;
}

@keyframes s-nav-spin-arrive {
  0% { transform: scale(0.86) rotate(0deg); }
  25% { transform: scale(1.22) rotate(-22deg); }
  70% { transform: scale(1.12) rotate(376deg); }
  100% { transform: scale(1) rotate(360deg); }
}

.nav__ripple {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 24px;
  height: 24px;
  margin-left: -12px;
  margin-top: -12px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}
.nav__ripple.is-inner {
  background: radial-gradient(circle, rgba(220, 246, 226, 0.65) 0%, transparent 72%);
  border: 1.5px solid rgba(190, 232, 200, 0.9);
  animation: s-nav-wave-in 660ms cubic-bezier(0.16, 1, 0.3, 1) both;
}
.nav__ripple.is-outer {
  border: 1.5px solid rgba(236, 196, 134, 0.85);
  animation: s-nav-wave-out 800ms cubic-bezier(0.16, 1, 0.3, 1) 70ms both;
}

@keyframes s-nav-wave-in {
  0% { opacity: 0.95; transform: scale(0.45); }
  100% { opacity: 0; transform: scale(2.35); }
}
@keyframes s-nav-wave-out {
  0% { opacity: 0.85; transform: scale(0.55); }
  100% { opacity: 0; transform: scale(3.0); }
}

:deep(.is-on-forest) {
  background: rgba(255, 252, 244, 0.2) !important;
  color: #FCFBF7 !important;
  border-color: rgba(255, 252, 244, 0.25) !important;
}

/* Collapsed Sidebar Hover Flyout */
.nav__flyout {
  position: absolute;
  left: calc(100% + 10px);
  top: 0;
  min-width: 184px;
  padding: 6px;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
  opacity: 0;
  pointer-events: none;
  transform: translateX(-6px);
  transition: opacity 160ms, transform 200ms var(--sg-ease-out-expo);
  z-index: 60;
}
.nav-group:hover .nav__flyout {
  opacity: 1;
  pointer-events: auto;
  transform: translateX(0);
}
.nav__flyout-head {
  padding: 6px 10px 5px;
  font-size: 11px;
  font-weight: 700;
  color: var(--sg-text-tertiary);
}
.nav__flyout-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 9px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 550;
  cursor: pointer;
}
.nav__flyout-item:hover { background: var(--sg-bg-subtle); }
.nav__flyout-item.is-active {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  font-weight: 650;
}

.sidebar__footer {
  padding-top: 14px;
  border-top: 1px solid var(--sg-border-subtle);
}

/* Tactile Right-Edge Resize Sash */
.sidebar__resizer {
  position: absolute;
  top: 0;
  right: -5px;
  bottom: 0;
  width: 10px;
  z-index: 40;
  cursor: col-resize;
  touch-action: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sidebar__resizer-line {
  width: 2.5px;
  height: 100%;
  border-radius: 999px;
  background: transparent;
  transition: background-color 150ms;
}

.sidebar__resizer:hover .sidebar__resizer-line,
.sidebar__resizer.is-active .sidebar__resizer-line {
  background: var(--sg-primary-400);
}

.sidebar__resizer-badge {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  padding: 3px 8px;
  border-radius: 8px;
  background: #1B3B2B;
  color: #F4F7F3;
  font-family: var(--sg-font-mono);
  font-size: 11px;
  font-weight: 650;
  white-space: nowrap;
  pointer-events: none;
  box-shadow: var(--sg-shadow-md);
}

.profile-chip {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-radius: var(--sg-radius-md);
  background: var(--sg-surface-grad);
  border: 1px solid var(--sg-border-subtle);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
}
.shell.is-collapsed .profile-chip { justify-content: center; padding: 7px; }
.profile-chip__info { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.profile-chip__info strong { font-size: 13px; line-height: 1.25; }
.profile-chip__info small { font-size: 11px; color: var(--sg-text-tertiary); }

.logout-mini {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--sg-text-tertiary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 150ms, color 150ms;
}
.logout-mini:hover {
  background: var(--sg-clay-soft);
  color: var(--sg-clay-600);
}
.logout-top:hover {
  color: var(--sg-clay-600);
  border-color: var(--sg-clay-border);
}

/* Main Area */
.shell__main { display: flex; flex-direction: column; min-width: 0; }

.topbar {
  position: sticky;
  top: 0;
  z-index: var(--sg-z-sticky);
  height: 62px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  border-left: none;
  border-right: none;
  border-top: none;
}

.topbar__left,
.topbar__right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.icon-btn {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: transform 180ms var(--sg-ease-spring), color 150ms;
}
.icon-btn:hover { color: var(--sg-primary-600); transform: translateY(-1px); }
.icon-btn:active { transform: scale(0.92); }

.crumb { display: flex; align-items: center; gap: 6px; font-size: 13.5px; }
.crumb__root { color: var(--sg-text-tertiary); }
.crumb__sep { color: var(--sg-text-disabled); }
.crumb__curr { font-weight: 650; }

.cmd-trigger {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 36px;
  padding: 0 12px;
  border-radius: var(--sg-radius-md);
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-tertiary);
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: border-color 160ms, color 160ms, transform 160ms;
}
.cmd-trigger:hover { border-color: var(--sg-border-strong); color: var(--sg-text-secondary); }
.cmd-trigger kbd {
  font-family: var(--sg-font-mono);
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 6px;
  background: var(--sg-bg-subtle);
  border: 1px solid var(--sg-border-subtle);
}

.theme-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 13px;
  border-radius: var(--sg-radius-pill);
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: transform 180ms var(--sg-ease-spring), border-color 160ms;
}
.theme-pill:hover { border-color: var(--sg-primary-300); transform: translateY(-1px); }
.theme-pill:active { transform: scale(0.95); }

.shell__content {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 24px 26px 54px;
}

.mobile-only { display: none; }

.shell__backdrop {
  position: fixed;
  inset: 0;
  z-index: 45;
  background: var(--sg-bg-overlay);
  backdrop-filter: blur(4px);
}

@media (max-width: 860px) {
  .shell,
  .shell.is-collapsed { grid-template-columns: 1fr; }
  .desktop-only { display: none; }
  .mobile-only { display: inline-flex; }
  .shell__sidebar {
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    width: 266px;
    z-index: 50;
    transform: translateX(-100%);
    transition: transform 280ms var(--sg-ease-out-expo);
  }
  .shell__sidebar.is-mobile-open { transform: translateX(0); }
  .topbar { padding: 0 16px; }
  .cmd-trigger span,
  .theme-pill__text { display: none; }
  .shell__content { padding: 18px 16px 40px; }
}
</style>

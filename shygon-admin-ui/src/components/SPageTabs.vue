<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import SIcon, { type IconName } from './SIcon.vue'

export interface WorkspaceTab {
  id: string
  label: string
  icon: IconName
  affix?: boolean
}

const props = defineProps<{
  tabs: WorkspaceTab[]
  activeId: string
}>()

const emit = defineEmits<{
  select: [id: string]
  close: [id: string]
  refresh: [id: string]
  closeOthers: [id: string]
  closeRight: [id: string]
  closeAll: []
  reorder: [fromId: string, toId: string]
}>()

const dragTabId = ref<string | null>(null)
const dragOverTabId = ref<string | null>(null)

const onTabDragStart = (e: DragEvent, tab: WorkspaceTab) => {
  if (tab.affix) {
    e.preventDefault()
    return
  }
  dragTabId.value = tab.id
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', tab.id)
  }
}

const onTabDragOver = (e: DragEvent, tab: WorkspaceTab) => {
  if (!dragTabId.value || tab.affix || dragTabId.value === tab.id) return
  e.preventDefault()
  dragOverTabId.value = tab.id
}

const onTabDrop = (e: DragEvent, tab: WorkspaceTab) => {
  e.preventDefault()
  if (dragTabId.value && !tab.affix && dragTabId.value !== tab.id) {
    emit('reorder', dragTabId.value, tab.id)
  }
  dragTabId.value = null
  dragOverTabId.value = null
}

const onTabDragEnd = () => {
  dragTabId.value = null
  dragOverTabId.value = null
}

const scrollRef = ref<HTMLElement | null>(null)
const pillLeft = ref(0)
const pillWidth = ref(0)
const slideDuration = ref(420)
const isGliding = ref(false)
const arrivedId = ref(props.activeId)
const arrivalKey = ref<Record<string, number>>({})

const menuOpen = ref(false)
const ctxMenu = ref<{ x: number; y: number; tabId: string } | null>(null)
const menuRef = ref<HTMLElement | null>(null)

let glideTimer: number | null = null
let arriveTimer: number | null = null

const syncPill = async () => {
  await nextTick()
  const el = scrollRef.value
  if (!el) return
  const idx = props.tabs.findIndex((t) => t.id === props.activeId)
  const nodes = el.querySelectorAll<HTMLElement>('.s-ptab')
  const node = nodes[idx]
  if (!node) return
  pillLeft.value = node.offsetLeft
  pillWidth.value = node.offsetWidth
}

const fireArrival = (id: string, delayMs: number) => {
  if (arriveTimer) window.clearTimeout(arriveTimer)
  arriveTimer = window.setTimeout(() => {
    arrivedId.value = id
    arrivalKey.value[id] = (arrivalKey.value[id] ?? 0) + 1
  }, delayMs)
}

watch(
  () => props.activeId,
  (nextId, prevId) => {
    const nextIdx = props.tabs.findIndex((t) => t.id === nextId)
    const prevIdx = props.tabs.findIndex((t) => t.id === prevId)
    const hops = Math.max(1, Math.abs(nextIdx - prevIdx))
    const dur = Math.min(580, 300 + hops * 80)
    slideDuration.value = dur

    isGliding.value = true
    if (glideTimer) window.clearTimeout(glideTimer)
    glideTimer = window.setTimeout(() => {
      isGliding.value = false
    }, dur)

    syncPill()
    fireArrival(nextId, Math.max(140, dur - 130))
  },
)

watch(() => props.tabs.map((t) => t.id).join(','), syncPill)

const onContextMenu = (e: MouseEvent, tab: WorkspaceTab) => {
  e.preventDefault()
  const menuW = 204
  const menuH = 240
  const tabRect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const x = Math.max(10, Math.min(tabRect.left, window.innerWidth - menuW - 10))
  // Always anchor cleanly below the tab so the right-clicked tab is never covered
  const y = Math.min(tabRect.bottom + 8, window.innerHeight - menuH - 10)
  ctxMenu.value = { x, y, tabId: tab.id }
  menuOpen.value = false
}

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    ctxMenu.value = null
    menuOpen.value = false
  }
}

const closeMenus = (e: MouseEvent) => {
  ctxMenu.value = null
  if (menuOpen.value && menuRef.value && !menuRef.value.contains(e.target as Node)) {
    menuOpen.value = false
  }
}

let ro: ResizeObserver | null = null
onMounted(() => {
  document.addEventListener('click', closeMenus)
  window.addEventListener('keydown', onKeyDown)
  syncPill()
  if (scrollRef.value && typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(syncPill)
    ro.observe(scrollRef.value)
  }
})
onUnmounted(() => {
  document.removeEventListener('click', closeMenus)
  window.removeEventListener('keydown', onKeyDown)
  ro?.disconnect()
  if (glideTimer) window.clearTimeout(glideTimer)
  if (arriveTimer) window.clearTimeout(arriveTimer)
})

const targetTab = (id: string) => props.tabs.find((t) => t.id === id)
</script>

<template>
  <div class="s-ptabs" role="tablist" aria-label="多标签工作栏">
    <div ref="scrollRef" class="s-ptabs__scroll">
      <!-- Warm Tea-Forest Gliding Highlight Pill -->
      <span
        v-if="pillWidth > 0"
        class="s-ptabs__slider"
        :class="{ 'is-gliding': isGliding }"
        :style="{
          width: `${pillWidth}px`,
          transform: `translateX(${pillLeft}px)`,
          transitionDuration: `${slideDuration}ms`,
        }"
        aria-hidden="true"
      />

      <TransitionGroup name="ptab">
        <div
          v-for="tab in tabs"
          :key="tab.id"
          role="tab"
          :aria-selected="activeId === tab.id"
          :draggable="!tab.affix"
          class="s-ptab"
          :class="{
            'is-active': activeId === tab.id,
            'is-dragging': dragTabId === tab.id,
            'is-drop-over': dragOverTabId === tab.id,
          }"
          @click="
            activeId === tab.id ? fireArrival(tab.id, 0) : emit('select', tab.id)
          "
          @dragstart="onTabDragStart($event, tab)"
          @dragover="onTabDragOver($event, tab)"
          @dragleave="dragOverTabId === tab.id && (dragOverTabId = null)"
          @drop="onTabDrop($event, tab)"
          @dragend="onTabDragEnd"
          @auxclick.middle="!tab.affix && emit('close', tab.id)"
          @contextmenu="onContextMenu($event, tab)"
        >
          <span class="s-ptab__icon-stage">
            <template v-if="arrivedId === tab.id && arrivalKey[tab.id]">
              <span :key="`r1-${arrivalKey[tab.id]}`" class="s-ptab__ripple is-inner" />
              <span :key="`r2-${arrivalKey[tab.id]}`" class="s-ptab__ripple is-outer" />
            </template>
            <span
              :key="`ic-${tab.id}-${arrivalKey[tab.id] ?? 0}`"
              class="s-ptab__icon"
              :class="{ 'is-spinning': arrivedId === tab.id && (arrivalKey[tab.id] ?? 0) > 0 }"
            >
              <SIcon :name="tab.icon" :size="14" />
            </span>
          </span>
          <span class="s-ptab__label">{{ tab.label }}</span>
          <button
            v-if="!tab.affix"
            type="button"
            class="s-ptab__close"
            aria-label="关闭标签"
            @click.stop="emit('close', tab.id)"
          >
            <SIcon name="x" :size="11" />
          </button>
        </div>
      </TransitionGroup>
    </div>

    <!-- Right Quick Controls -->
    <div ref="menuRef" class="s-ptabs__ops">
      <button
        type="button"
        class="s-ptabs__op"
        title="刷新当前标签页"
        aria-label="刷新当前标签页"
        @click="emit('refresh', activeId)"
      >
        <SIcon name="refresh" :size="14" />
      </button>

      <div class="s-ptabs__dd">
        <button
          type="button"
          class="s-ptabs__op"
          title="标签批量操作"
          aria-label="标签操作菜单"
          @click.stop="menuOpen = !menuOpen"
        >
          <SIcon name="chevron-down" :size="14" />
        </button>

        <Transition name="sg-modal">
          <div v-if="menuOpen" class="s-ptabs__float s-ptabs__menu" role="menu">
            <div class="s-ptabs__float-head">
              <span class="s-ptabs__float-dot" />
              <span>{{ targetTab(activeId)?.label ?? '标签操作' }}</span>
            </div>
            <button type="button" class="s-ptabs__act" @click="(menuOpen = false), emit('refresh', activeId)">
              <span class="s-ptabs__tile is-primary"><SIcon name="refresh" :size="13" /></span>
              <span>刷新当前页</span>
            </button>
            <button
              v-if="!targetTab(activeId)?.affix"
              type="button"
              class="s-ptabs__act"
              @click="(menuOpen = false), emit('close', activeId)"
            >
              <span class="s-ptabs__tile is-neutral"><SIcon name="x" :size="13" /></span>
              <span>关闭当前标签</span>
            </button>
            <button type="button" class="s-ptabs__act" @click="(menuOpen = false), emit('closeOthers', activeId)">
              <span class="s-ptabs__tile is-mist"><SIcon name="layers" :size="13" /></span>
              <span>关闭其他标签</span>
            </button>
            <button type="button" class="s-ptabs__act" @click="(menuOpen = false), emit('closeRight', activeId)">
              <span class="s-ptabs__tile is-amber"><SIcon name="chevron-right" :size="13" /></span>
              <span>关闭右侧标签</span>
            </button>
            <div class="s-ptabs__sep" />
            <button type="button" class="s-ptabs__act is-danger" @click="(menuOpen = false), emit('closeAll')">
              <span class="s-ptabs__tile is-clay"><SIcon name="trash" :size="13" /></span>
              <span>关闭全部（保留首页）</span>
            </button>
          </div>
        </Transition>
      </div>
    </div>

    <!-- Mobile-Inspired Frosted Floating Context Menu -->
    <Teleport to="body">
      <Transition name="sg-modal">
        <div
          v-if="ctxMenu"
          class="s-ptabs__float s-ptabs__ctx"
          :style="{ left: `${ctxMenu.x}px`, top: `${ctxMenu.y}px` }"
          role="menu"
        >
          <div class="s-ptabs__float-head">
            <span class="s-ptabs__float-dot" />
            <span>{{ targetTab(ctxMenu.tabId)?.label }}</span>
          </div>
          <button type="button" class="s-ptabs__act" @click="emit('refresh', ctxMenu.tabId)">
            <span class="s-ptabs__tile is-primary"><SIcon name="refresh" :size="13" /></span>
            <span>刷新此标签</span>
          </button>
          <button
            v-if="!targetTab(ctxMenu.tabId)?.affix"
            type="button"
            class="s-ptabs__act"
            @click="emit('close', ctxMenu.tabId)"
          >
            <span class="s-ptabs__tile is-neutral"><SIcon name="x" :size="13" /></span>
            <span>关闭此标签</span>
          </button>
          <button type="button" class="s-ptabs__act" @click="emit('closeOthers', ctxMenu.tabId)">
            <span class="s-ptabs__tile is-mist"><SIcon name="layers" :size="13" /></span>
            <span>关闭其他标签</span>
          </button>
          <button type="button" class="s-ptabs__act" @click="emit('closeRight', ctxMenu.tabId)">
            <span class="s-ptabs__tile is-amber"><SIcon name="chevron-right" :size="13" /></span>
            <span>关闭右侧标签</span>
          </button>
          <div class="s-ptabs__sep" />
          <button type="button" class="s-ptabs__act is-danger" @click="emit('closeAll')">
            <span class="s-ptabs__tile is-clay"><SIcon name="trash" :size="13" /></span>
            <span>全部关闭</span>
          </button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.s-ptabs {
  position: sticky;
  top: 46px;
  z-index: 18;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  background: var(--sg-bg-subtle);
  border-bottom: 1px solid var(--sg-border-subtle);
}

.s-ptabs__scroll {
  position: relative;
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  overflow-x: auto;
  overflow-y: visible;
  scrollbar-width: none;
  padding: 3px 0;
}
.s-ptabs__scroll::-webkit-scrollbar { display: none; }

/* Gliding Warm Tea-Forest Highlight Block */
.s-ptabs__slider {
  position: absolute;
  left: 0;
  top: 4px;
  height: 26px;
  border-radius: 7px;
  background: var(--sg-primary-gradient);
  border: 1px solid rgba(255, 252, 244, 0.22);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.28),
    inset 0 -1px 0 rgba(18, 37, 25, 0.22),
    var(--sg-shadow-primary);
  transition-property: transform, width, box-shadow;
  transition-timing-function: cubic-bezier(0.32, 1.18, 0.36, 1);
  pointer-events: none;
  z-index: 0;
  will-change: transform, width;
}
.s-ptabs__slider.is-gliding {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.38),
    var(--sg-shadow-primary-hover),
    0 0 14px var(--sg-primary-glow);
}

.s-ptab {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--sg-text-secondary);
  font-size: 12.5px;
  font-weight: 550;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  transition: color 240ms var(--sg-ease-tactile), background-color 160ms;
}

.s-ptab:hover:not(.is-active) {
  background: var(--sg-primary-soft);
  color: var(--sg-text-primary);
}

.s-ptab.is-active {
  color: #FCFBF7;
  font-weight: 650;
}

.s-ptab.is-dragging {
  opacity: 0.42;
}
.s-ptab.is-drop-over {
  box-shadow: -3px 0 0 var(--sg-primary-500);
}

.s-ptab__icon-stage {
  position: relative;
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.s-ptab__icon {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.s-ptab__icon.is-spinning {
  animation: s-tab-spin-pop 520ms cubic-bezier(0.22, 1.26, 0.36, 1) both;
}

@keyframes s-tab-spin-pop {
  0% { transform: scale(0.86) rotate(0deg); }
  25% { transform: scale(1.2) rotate(-22deg); }
  72% { transform: scale(1.12) rotate(374deg); }
  100% { transform: scale(1) rotate(360deg); }
}

.s-ptab__ripple {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 22px;
  height: 22px;
  margin-left: -11px;
  margin-top: -11px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}

.s-ptab__ripple.is-inner {
  background: radial-gradient(circle, var(--sg-primary-glow) 0%, transparent 72%);
  border: 1.5px solid var(--sg-primary-200);
  animation: s-ptab-wave-in 640ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.s-ptab__ripple.is-outer {
  border: 1.5px solid rgba(236, 196, 134, 0.85);
  animation: s-ptab-wave-out 780ms cubic-bezier(0.16, 1, 0.3, 1) 70ms both;
}

@keyframes s-ptab-wave-in {
  0% { opacity: 0.95; transform: scale(0.45); }
  100% { opacity: 0; transform: scale(2.3); }
}
@keyframes s-ptab-wave-out {
  0% { opacity: 0.85; transform: scale(0.55); }
  100% { opacity: 0; transform: scale(2.9); }
}

.s-ptab__close {
  width: 17px;
  height: 17px;
  padding: 0;
  margin-left: 1px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: currentColor;
  opacity: 0.72;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 140ms, opacity 140ms, transform 160ms var(--sg-ease-spring);
}
.s-ptab__close:hover {
  opacity: 1;
  background: rgba(255, 255, 255, 0.22);
  transform: scale(1.1);
}
.s-ptab:not(.is-active) .s-ptab__close:hover {
  background: var(--sg-clay-soft);
  color: var(--sg-clay-500);
}

.s-ptabs__ops {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
}

.s-ptabs__op {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: color 140ms, transform 180ms var(--sg-ease-spring);
}
.s-ptabs__op:hover { color: var(--sg-primary-600); }
.s-ptabs__op:active { transform: scale(0.9) rotate(45deg); }

.s-ptabs__dd { position: relative; }

/* Translucent Frosted Glass Floating Menu */
.s-ptabs__float {
  min-width: 196px;
  padding: 7px;
  border-radius: 16px;
  background: rgba(252, 252, 249, 0.46);
  backdrop-filter: blur(24px) saturate(1.45);
  -webkit-backdrop-filter: blur(24px) saturate(1.45);
  border: 1px solid rgba(255, 255, 255, 0.58);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.78),
    0 18px 42px -10px rgba(24, 38, 30, 0.20),
    0 2px 8px rgba(24, 38, 30, 0.06);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

:global([data-theme="dark"]) .s-ptabs__float {
  background: rgba(24, 32, 27, 0.48);
  border-color: rgba(240, 250, 244, 0.16);
  box-shadow:
    inset 0 1px 0 rgba(240, 250, 244, 0.14),
    0 20px 44px -10px rgba(0, 0, 0, 0.55);
}

.s-ptabs__menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: var(--sg-z-dropdown);
}

.s-ptabs__ctx {
  position: fixed;
  z-index: var(--sg-z-modal);
}

.s-ptabs__float-head {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 9px 7px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--sg-text-tertiary);
  border-bottom: 1px solid var(--sg-border-subtle);
  margin-bottom: 2px;
}

.s-ptabs__float-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--sg-primary-500);
}

.s-ptabs__act {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 6px 8px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 140ms,
    border-color 140ms,
    transform 150ms var(--sg-ease-spring);
}
.s-ptabs__act:hover {
  background: rgba(255, 255, 255, 0.55);
  border-color: rgba(255, 255, 255, 0.65);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8), var(--sg-shadow-xs);
}
:global([data-theme="dark"]) .s-ptabs__act:hover {
  background: rgba(240, 250, 244, 0.10);
  border-color: rgba(240, 250, 244, 0.14);
}
.s-ptabs__act:active {
  transform: scale(0.97);
}
.s-ptabs__act.is-danger {
  color: var(--sg-clay-600);
}
.s-ptabs__act.is-danger:hover {
  background: var(--sg-clay-grad);
  border-color: var(--sg-clay-border);
}

.s-ptabs__tile {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: inset 0 1px 0 var(--sg-rim-tint);
}
.s-ptabs__tile.is-primary { background: var(--sg-soft-grad); color: var(--sg-primary-600); }
.s-ptabs__tile.is-neutral { background: var(--sg-bg-subtle); color: var(--sg-text-secondary); }
.s-ptabs__tile.is-mist { background: var(--sg-mist-soft); color: var(--sg-mist-600); }
.s-ptabs__tile.is-amber { background: var(--sg-amber-grad); color: var(--sg-amber-600); }
.s-ptabs__tile.is-clay { background: var(--sg-clay-grad); color: var(--sg-clay-600); }

.s-ptabs__sep {
  height: 1px;
  margin: 3px 6px;
  background: var(--sg-border-subtle);
}

.ptab-enter-active,
.ptab-leave-active {
  transition: opacity 200ms, transform 240ms var(--sg-ease-spring);
}
.ptab-enter-from,
.ptab-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

@media (max-width: 860px) {
  .s-ptabs { padding: 0 14px; }
}
</style>

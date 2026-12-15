<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import SmIcon, { type MobileIconName } from './SmIcon.vue'

export interface MobileTab {
  id: string
  label: string
  icon: MobileIconName
}

const active = defineModel<string>({ required: true })
const props = withDefaults(
  defineProps<{
    tabs: MobileTab[]
    hidden?: boolean
  }>(),
  { hidden: false },
)

const dockRef = ref<HTMLElement | null>(null)
const pillLeft = ref(0)
const pillWidth = ref(0)
const slideDuration = ref(460)
const isGliding = ref(false)
const dragging = ref(false)
const isSliding = ref(false)
const previewIdx = ref<number | null>(null)

// Arrival animation triggers (fired right when the sliding highlight pill lands)
const arrivalKey = ref<Record<string, number>>({})
const arrivedId = ref<string>(active.value)

let dragStartX = 0
let glideTimer: number | null = null
let arriveTimer: number | null = null

const getSlotMetrics = () => {
  const el = dockRef.value
  if (!el) return null
  const items = Array.from(el.querySelectorAll<HTMLButtonElement>('.sm-dock__item'))
  if (!items.length) return null
  return {
    items,
    minLeft: items[0].offsetLeft - 6,
    maxLeft: items[items.length - 1].offsetLeft - 6,
  }
}

const syncPill = async () => {
  await nextTick()
  const m = getSlotMetrics()
  if (!m) return
  const idx = Math.max(
    0,
    props.tabs.findIndex((t) => t.id === active.value),
  )
  const item = m.items[idx]
  if (!item) return
  pillWidth.value = item.offsetWidth
  pillLeft.value = item.offsetLeft - 6
}

const fireArrival = (id: string, delayMs: number) => {
  if (arriveTimer) window.clearTimeout(arriveTimer)
  arriveTimer = window.setTimeout(() => {
    arrivedId.value = id
    arrivalKey.value[id] = (arrivalKey.value[id] ?? 0) + 1
  }, delayMs)
}

const selectTab = (id: string) => {
  if (active.value !== id) {
    active.value = id
  } else {
    fireArrival(id, 0)
  }
}

// Direct finger/pointer slide across the bottom tab bar
const onPointerDown = (e: PointerEvent) => {
  const m = getSlotMetrics()
  if (!m || !dockRef.value) return
  dragging.value = true
  isSliding.value = false
  dragStartX = e.clientX
  const activeIdx = props.tabs.findIndex((t) => t.id === active.value)
  previewIdx.value = activeIdx >= 0 ? activeIdx : 0
}

const onPointerMove = (e: PointerEvent) => {
  if (!dragging.value) return
  if (!isSliding.value && Math.abs(e.clientX - dragStartX) > 6) {
    isSliding.value = true
    dockRef.value?.setPointerCapture(e.pointerId)
  }
  if (!isSliding.value) return
  const m = getSlotMetrics()
  if (!m || !dockRef.value) return

  const rect = dockRef.value.getBoundingClientRect()
  const raw = e.clientX - rect.left - 6 - pillWidth.value / 2
  let clamped = raw
  if (raw < m.minLeft) clamped = m.minLeft + (raw - m.minLeft) * 0.22
  else if (raw > m.maxLeft) clamped = m.maxLeft + (raw - m.maxLeft) * 0.22
  pillLeft.value = clamped

  const center = clamped + pillWidth.value / 2
  let bestIdx = 0
  let bestDist = Infinity
  m.items.forEach((btn, idx) => {
    const c = btn.offsetLeft - 6 + btn.offsetWidth / 2
    const d = Math.abs(c - center)
    if (d < bestDist) {
      bestDist = d
      bestIdx = idx
    }
  })
  previewIdx.value = bestIdx
}

const onPointerUp = (e: PointerEvent) => {
  if (!dragging.value) return
  const wasSliding = isSliding.value
  dragging.value = false
  isSliding.value = false
  if (dockRef.value?.hasPointerCapture(e.pointerId)) {
    dockRef.value.releasePointerCapture(e.pointerId)
  }

  if (wasSliding && previewIdx.value !== null) {
    const target = props.tabs[previewIdx.value]
    previewIdx.value = null
    if (target) {
      if (active.value !== target.id) {
        active.value = target.id
      } else {
        syncPill()
        fireArrival(target.id, 120)
      }
    }
    return
  }

  previewIdx.value = null
}

let ro: ResizeObserver | null = null
watch(
  () => active.value,
  (nextId, prevId) => {
    const nextIdx = props.tabs.findIndex((t) => t.id === nextId)
    const prevIdx = props.tabs.findIndex((t) => t.id === prevId)
    const hops = Math.max(1, Math.abs(nextIdx - prevIdx))
    // Distance-aware silky glide duration (1 hop: 400ms, 2 hops: 500ms, 3 hops: 580ms)
    const dur = 310 + hops * 90
    slideDuration.value = dur

    isGliding.value = true
    if (glideTimer) window.clearTimeout(glideTimer)
    glideTimer = window.setTimeout(() => {
      isGliding.value = false
    }, dur)

    syncPill()
    // Fire iconic ripple wave + icon spin right as the glowing pill reaches the target!
    fireArrival(nextId, Math.max(160, dur - 140))
  },
)

onMounted(() => {
  syncPill()
  if (dockRef.value && typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(syncPill)
    ro.observe(dockRef.value)
  }
})
onUnmounted(() => {
  ro?.disconnect()
  if (glideTimer) window.clearTimeout(glideTimer)
  if (arriveTimer) window.clearTimeout(arriveTimer)
})
</script>

<template>
  <nav
    class="sm-dock-wrap"
    :class="{ 'is-hidden': hidden }"
    aria-label="底部导航（点击或滑动切换）"
  >
    <div
      ref="dockRef"
      class="sm-dock sg-surface-glass"
      :class="{ 'is-dragging': isSliding }"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
    >
      <!-- Rich Warm Tea-Forest Glowing Sliding Highlight Block -->
      <span
        class="sm-dock__pill"
        :class="{ 'is-dragging': isSliding, 'is-gliding': isGliding }"
        :style="{
          width: `${pillWidth}px`,
          transitionDuration: isSliding ? '0ms' : `${slideDuration}ms`,
          transform: `translateX(${pillLeft}px) ${isSliding ? 'scaleX(1.08) scaleY(0.94)' : 'scale(1)'}`,
        }"
        aria-hidden="true"
      />

      <button
        v-for="(tab, idx) in tabs"
        :key="tab.id"
        type="button"
        class="sm-dock__item"
        :class="{
          'is-active':
            previewIdx !== null ? previewIdx === idx : active === tab.id,
        }"
        @click="selectTab(tab.id)"
      >
        <!-- Dual-Ring Expanding Halo Ripple Wave on Arrival -->
        <template v-if="arrivedId === tab.id && arrivalKey[tab.id]">
          <span
            :key="`r1-${arrivalKey[tab.id]}`"
            class="sm-dock__ripple sm-dock__ripple--inner"
            aria-hidden="true"
          />
          <span
            :key="`r2-${arrivalKey[tab.id]}`"
            class="sm-dock__ripple sm-dock__ripple--outer"
            aria-hidden="true"
          />
        </template>

        <span
          :key="`icon-${tab.id}-${arrivalKey[tab.id] ?? 0}`"
          class="sm-dock__icon"
          :class="{ 'is-spinning': arrivedId === tab.id && (arrivalKey[tab.id] ?? 0) > 0 }"
        >
          <SmIcon :name="tab.icon" :size="20" :filled="active === tab.id" />
        </span>
        <span class="sm-dock__label">{{ tab.label }}</span>
      </button>
    </div>
  </nav>
</template>

<style scoped>
.sm-dock-wrap {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: max(12px, env(safe-area-inset-bottom));
  z-index: 40;
  pointer-events: none;
  transition:
    transform 320ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 220ms var(--sg-ease-tactile);
  will-change: transform, opacity;
}

.sm-dock-wrap.is-hidden {
  transform: translateY(calc(100% + 26px));
  opacity: 0;
}

.sm-dock-wrap.is-hidden .sm-dock {
  pointer-events: none;
}

.sm-dock {
  pointer-events: auto;
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: 6px;
  border-radius: 26px;
  border: 1px solid var(--sg-border-default);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    0 14px 32px -8px rgba(34, 30, 22, 0.22),
    0 2px 6px rgba(34, 30, 22, 0.08);
  touch-action: none;
  user-select: none;
  cursor: grab;
}
.sm-dock.is-dragging {
  cursor: grabbing;
}

/* Bold, unmistakable Warm Tea-Forest ceramic highlight slider */
.sm-dock__pill {
  position: absolute;
  top: 6px;
  left: 6px;
  bottom: 6px;
  border-radius: 20px;
  background: var(--sg-primary-gradient);
  border: 1px solid rgba(255, 252, 244, 0.22);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.30),
    inset 0 -1px 0 rgba(18, 37, 25, 0.24),
    0 8px 20px -4px rgba(60, 115, 81, 0.48),
    0 2px 6px rgba(60, 115, 81, 0.24);
  transition-property: transform, width, box-shadow;
  transition-timing-function: cubic-bezier(0.32, 1.18, 0.36, 1);
  pointer-events: none;
  will-change: transform;
}

.sm-dock__pill.is-gliding {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.38),
    0 10px 26px -3px rgba(60, 115, 81, 0.58),
    0 0 16px rgba(138, 196, 154, 0.42);
}

.sm-dock__pill.is-dragging {
  transition-property: box-shadow;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.38),
    0 12px 26px -4px rgba(60, 115, 81, 0.56);
}

.sm-dock__item {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  height: 52px;
  border: none;
  background: transparent;
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  cursor: inherit;
  -webkit-tap-highlight-color: transparent;
  transition: color 280ms var(--sg-ease-tactile);
}

.sm-dock__item.is-active {
  color: #FCFBF7;
}

.sm-dock__icon {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 280ms var(--sg-ease-spring);
  will-change: transform;
}

.sm-dock__item.is-active .sm-dock__icon {
  transform: translateY(-1px) scale(1.06);
}

/* Joyful icon rotation triggered right when the gliding pill lands */
.sm-dock__icon.is-spinning {
  animation: sm-tab-spin-arrive 540ms cubic-bezier(0.22, 1.26, 0.36, 1) both;
}

@keyframes sm-tab-spin-arrive {
  0% {
    transform: translateY(0) scale(0.86) rotate(0deg);
  }
  24% {
    transform: translateY(-3px) scale(1.18) rotate(-22deg);
  }
  70% {
    transform: translateY(-2px) scale(1.14) rotate(376deg);
  }
  100% {
    transform: translateY(-1px) scale(1.06) rotate(360deg);
  }
}

/* Luminous Dual-Ring Expanding Halo Wave */
.sm-dock__ripple {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 46px;
  height: 46px;
  margin-left: -23px;
  margin-top: -23px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}

.sm-dock__ripple--inner {
  background: radial-gradient(
    circle,
    rgba(198, 232, 206, 0.55) 0%,
    rgba(60, 115, 81, 0.34) 55%,
    transparent 75%
  );
  border: 2px solid rgba(132, 198, 152, 0.85);
  animation: sm-halo-wave-inner 680ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.sm-dock__ripple--outer {
  border: 1.5px solid rgba(223, 178, 114, 0.72);
  box-shadow: 0 0 14px rgba(94, 149, 110, 0.45);
  animation: sm-halo-wave-outer 820ms cubic-bezier(0.16, 1, 0.3, 1) 70ms both;
}

@keyframes sm-halo-wave-inner {
  0% {
    opacity: 0.95;
    transform: scale(0.45);
  }
  65% {
    opacity: 0.55;
  }
  100% {
    opacity: 0;
    transform: scale(2.15);
  }
}

@keyframes sm-halo-wave-outer {
  0% {
    opacity: 0.85;
    transform: scale(0.55);
  }
  60% {
    opacity: 0.4;
  }
  100% {
    opacity: 0;
    transform: scale(2.65);
  }
}

.sm-dock__label {
  position: relative;
  z-index: 2;
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: 0.01em;
}
</style>

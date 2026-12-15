<script setup lang="ts">
import { ref, computed } from 'vue'
import SmIcon from './SmIcon.vue'
import { resolveOverlayTarget } from '../utils/install'

const open = defineModel<boolean>({ default: false })
const props = defineProps<{ teleport?: string | HTMLElement }>()
const teleportTarget = computed(() => resolveOverlayTarget(props.teleport))
const anchors = [120, 310, 520]
const height = ref(310)
const dragging = ref(false)
let startY = 0
let startH = 310

const onDown = (e: PointerEvent) => {
  dragging.value = true
  startY = e.clientY
  startH = height.value
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}

const onMove = (e: PointerEvent) => {
  if (!dragging.value) return
  const next = startH + (startY - e.clientY)
  height.value = Math.min(560, Math.max(96, next))
}

const onUp = () => {
  if (!dragging.value) return
  dragging.value = false
  let nearest = anchors[0]
  let best = Infinity
  for (const a of anchors) {
    const d = Math.abs(height.value - a)
    if (d < best) {
      best = d
      nearest = a
    }
  }
  height.value = nearest
}

const cycleAnchor = () => {
  const idx = anchors.indexOf(height.value)
  height.value = anchors[(idx + 1) % anchors.length]
}
</script>

<template>
  <Teleport :to="teleportTarget">
    <Transition name="sg-sheet-up">
      <section
        v-if="open"
        class="sm-fp"
        :style="{
          height: `${height}px`,
          transition: dragging ? 'none' : 'height 320ms var(--sg-ease-out-expo)',
        }"
      >
        <div
          class="sm-fp__bar"
          @pointerdown="onDown"
          @pointermove="onMove"
          @pointerup="onUp"
          @pointercancel="onUp"
          @dblclick="cycleAnchor"
        >
          <span class="sm-fp__pill" />
          <div class="sm-fp__head">
            <div>
              <strong>多停靠点悬浮面板</strong>
              <small>可上下拖拽至 3 档高度（当前 {{ height }}px）</small>
            </div>
            <button type="button" class="sm-fp__close" aria-label="关闭" @click.stop="open = false">
              <SmIcon name="x" :size="15" />
            </button>
          </div>
        </div>
        <div class="sm-fp__body">
          <slot />
        </div>
      </section>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sm-fp {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 68;
  pointer-events: auto;
  border-radius: 26px 26px 0 0;
  background: var(--sg-bg-elevated);
  border-top: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), 0 -14px 36px rgba(24, 28, 22, 0.22);
  display: flex;
  flex-direction: column;
}

.sm-fp__bar {
  padding: 10px 18px 12px;
  cursor: ns-resize;
  touch-action: none;
  border-bottom: 1px solid var(--sg-border-subtle);
}

.sm-fp__pill {
  display: block;
  width: 38px;
  height: 4.5px;
  margin: 0 auto 10px;
  border-radius: 999px;
  background: var(--sg-border-strong);
}

.sm-fp__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.sm-fp__head strong { display: block; font-size: 14.5px; }
.sm-fp__head small { font-size: 11.5px; color: var(--sg-text-tertiary); }

.sm-fp__close {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.sm-fp__body {
  flex: 1;
  overflow-y: auto;
  padding: 14px 18px 24px;
}
</style>

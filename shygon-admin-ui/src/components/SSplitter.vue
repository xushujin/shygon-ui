<script setup lang="ts">
import { ref } from 'vue'

const ratio = defineModel<number>({ default: 46 })

const props = withDefaults(
  defineProps<{
    min?: number
    max?: number
    height?: string
  }>(),
  {
    min: 22,
    max: 78,
    height: '188px',
  },
)

const containerRef = ref<HTMLElement | null>(null)
const dragging = ref(false)

const onPointerDown = (e: PointerEvent) => {
  dragging.value = true
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}

const onPointerMove = (e: PointerEvent) => {
  if (!dragging.value || !containerRef.value) return
  const rect = containerRef.value.getBoundingClientRect()
  const pct = ((e.clientX - rect.left) / rect.width) * 100
  ratio.value = Math.round(Math.min(props.max, Math.max(props.min, pct)))
}

const onPointerUp = () => {
  dragging.value = false
}
</script>

<template>
  <div ref="containerRef" class="s-split" :style="{ height }">
    <div class="s-split__pane" :style="{ width: `${ratio}%` }">
      <slot name="left" :ratio="ratio" />
    </div>

    <div
      class="s-split__bar"
      :class="{ 'is-drag': dragging }"
      role="separator"
      aria-orientation="vertical"
      :aria-valuenow="ratio"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
    >
      <span class="s-split__grip" />
    </div>

    <div class="s-split__pane is-right">
      <slot name="right" :ratio="100 - ratio" />
    </div>
  </div>
</template>

<style scoped>
.s-split {
  display: flex;
  width: 100%;
  border-radius: var(--sg-radius-lg);
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-elevated);
  overflow: hidden;
  user-select: none;
}

.s-split__pane {
  padding: 14px 16px;
  overflow: auto;
  min-width: 0;
}
.s-split__pane.is-right {
  flex: 1;
  background: var(--sg-bg-subtle);
}

.s-split__bar {
  position: relative;
  width: 12px;
  flex-shrink: 0;
  background: transparent;
  cursor: col-resize;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
  transition: background-color 160ms;
}
.s-split__bar::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
  background: var(--sg-border-default);
}
.s-split__bar:hover,
.s-split__bar.is-drag {
  background: var(--sg-primary-soft);
}

.s-split__grip {
  position: relative;
  z-index: 1;
  width: 4px;
  height: 28px;
  border-radius: 999px;
  background: var(--sg-border-strong);
  transition: background-color 160ms, height 180ms var(--sg-ease-spring);
}
.s-split__bar:hover .s-split__grip,
.s-split__bar.is-drag .s-split__grip {
  background: var(--sg-primary-500);
  height: 38px;
}
</style>

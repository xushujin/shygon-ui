<script setup lang="ts">
import { ref } from 'vue'
import SmIcon from './SmIcon.vue'

defineProps<{
  title: string
  subtitle?: string
  time?: string
}>()

const emit = defineEmits<{
  favorite: []
  delete: []
}>()

const offset = ref(0)
const actionWidth = 124
let startX = 0
let baseOffset = 0
let dragging = false

const onPointerDown = (e: PointerEvent) => {
  dragging = true
  startX = e.clientX
  baseOffset = offset.value
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}

const onPointerMove = (e: PointerEvent) => {
  if (!dragging) return
  const next = baseOffset + (e.clientX - startX)
  offset.value = Math.min(0, Math.max(-actionWidth - 18, next))
}

const onPointerUp = () => {
  if (!dragging) return
  dragging = false
  offset.value = offset.value < -actionWidth / 2 ? -actionWidth : 0
}

const toggleReveal = () => {
  offset.value = offset.value === 0 ? -actionWidth : 0
}
</script>

<template>
  <div class="sm-swipe">
    <div class="sm-swipe__actions">
      <button
        type="button"
        class="sm-swipe__act is-amber"
        @click="(offset = 0), emit('favorite')"
      >
        <SmIcon name="star" :size="16" />
        <span>收藏</span>
      </button>
      <button
        type="button"
        class="sm-swipe__act is-clay"
        @click="(offset = 0), emit('delete')"
      >
        <SmIcon name="trash" :size="16" />
        <span>删除</span>
      </button>
    </div>

    <div
      class="sm-swipe__front"
      :style="{
        transform: `translateX(${offset}px)`,
        transition: dragging ? 'none' : 'transform 280ms var(--sg-ease-out-expo)',
      }"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
    >
      <div class="sm-swipe__meta">
        <strong>{{ title }}</strong>
        <small v-if="subtitle">{{ subtitle }}</small>
      </div>
      <div class="sm-swipe__right">
        <span v-if="time" class="sm-swipe__time">{{ time }}</span>
        <button type="button" class="sm-swipe__hint" @click.stop="toggleReveal">
          {{ offset === 0 ? '左滑' : '收起' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sm-swipe {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-subtle);
  box-shadow: var(--sg-shadow-sm);
}

.sm-swipe__actions {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 124px;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.sm-swipe__act {
  border: none;
  color: #FCFBF7;
  font-family: var(--sg-font-sans);
  font-size: 11px;
  font-weight: 650;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  cursor: pointer;
}
.sm-swipe__act.is-amber { background: var(--sg-amber-500); }
.sm-swipe__act.is-clay { background: var(--sg-clay-500); }

.sm-swipe__front {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 13px 14px;
  background: var(--sg-surface-grad);
  box-shadow: inset 0 1px 0 var(--sg-rim-light);
  touch-action: pan-y;
  user-select: none;
  cursor: grab;
}

.sm-swipe__meta strong {
  display: block;
  font-size: 13.5px;
}
.sm-swipe__meta small {
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}

.sm-swipe__right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}
.sm-swipe__time {
  font-size: 11px;
  color: var(--sg-text-tertiary);
}
.sm-swipe__hint {
  border: none;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  font-size: 10.5px;
  font-weight: 650;
  cursor: pointer;
}
</style>

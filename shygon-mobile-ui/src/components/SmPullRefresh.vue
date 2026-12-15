<script setup lang="ts">
import { ref, computed } from 'vue'
import SmIcon from './SmIcon.vue'

const emit = defineEmits<{ refresh: [] }>()

const pullY = ref(0)
const status = ref<'idle' | 'pulling' | 'ready' | 'loading' | 'done'>('idle')
let startY = 0
let dragging = false
const threshold = 58

const statusText = computed(() => {
  if (status.value === 'ready') return '释放立即刷新'
  if (status.value === 'loading') return '正在同步晨露数据…'
  if (status.value === 'done') return '已更新至最新内容'
  return '向下轻拉刷新'
})

const runRefresh = () => {
  status.value = 'loading'
  pullY.value = 48
  emit('refresh')
  window.setTimeout(() => {
    status.value = 'done'
    window.setTimeout(() => {
      pullY.value = 0
      status.value = 'idle'
    }, 650)
  }, 850)
}

const onPointerDown = (e: PointerEvent) => {
  if (status.value === 'loading') return
  dragging = true
  startY = e.clientY
}

const onPointerMove = (e: PointerEvent) => {
  if (!dragging) return
  const dy = e.clientY - startY
  if (dy <= 0) {
    pullY.value = 0
    return
  }
  pullY.value = Math.min(86, dy * 0.48)
  status.value = pullY.value >= threshold ? 'ready' : 'pulling'
}

const onPointerUp = () => {
  if (!dragging) return
  dragging = false
  if (pullY.value >= threshold) {
    runRefresh()
  } else {
    pullY.value = 0
    status.value = 'idle'
  }
}
</script>

<template>
  <div
    class="sm-pr"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
  >
    <div
      class="sm-pr__head"
      :style="{
        height: `${pullY}px`,
        opacity: pullY > 6 ? 1 : 0,
        transition: dragging ? 'none' : 'height 280ms var(--sg-ease-out-expo), opacity 200ms',
      }"
    >
      <span
        class="sm-pr__seal"
        :class="{ 'is-spin': status === 'loading' }"
        :style="{ transform: status === 'loading' ? undefined : `rotate(${pullY * 3.5}deg)` }"
      >
        <SmIcon name="leaf-seal" :size="18" />
      </span>
      <span>{{ statusText }}</span>
    </div>

    <div class="sm-pr__body">
      <slot :trigger="runRefresh" :loading="status === 'loading'" />
    </div>
  </div>
</template>

<style scoped>
.sm-pr {
  border-radius: 22px;
  background: var(--sg-surface-grad);
  border: 1px solid var(--sg-border-subtle);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-sm);
  overflow: hidden;
  user-select: none;
  cursor: grab;
}

.sm-pr__head {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--sg-primary-50);
  color: var(--sg-primary-600);
  font-size: 12px;
  font-weight: 650;
  overflow: hidden;
}

.sm-pr__seal {
  display: inline-flex;
}
.sm-pr__seal.is-spin {
  animation: sg-spin 850ms linear infinite;
}

.sm-pr__body {
  padding: 15px 16px;
}
</style>

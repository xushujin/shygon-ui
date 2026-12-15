<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'

export interface MobileTabOption {
  label: string
  value: string
}

const model = defineModel<string>({ required: true })
const props = defineProps<{ items: MobileTabOption[] }>()

const barRef = ref<HTMLElement | null>(null)
const inkStyle = ref({ width: '0px', transform: 'translateX(0px)' })

const sync = async () => {
  await nextTick()
  const el = barRef.value
  if (!el) return
  const idx = props.items.findIndex((i) => i.value === model.value)
  const btn = el.querySelectorAll<HTMLButtonElement>('.sm-tabs__btn')[idx]
  if (!btn) return
  inkStyle.value = {
    width: `${btn.offsetWidth}px`,
    transform: `translateX(${btn.offsetLeft}px)`,
  }
}

let ro: ResizeObserver | null = null
watch(() => model.value, sync)
onMounted(() => {
  sync()
  if (barRef.value && typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(sync)
    ro.observe(barRef.value)
  }
})
onUnmounted(() => ro?.disconnect())
</script>

<template>
  <div ref="barRef" class="sm-tabs" role="tablist">
    <button
      v-for="item in items"
      :key="item.value"
      type="button"
      role="tab"
      :aria-selected="model === item.value"
      class="sm-tabs__btn"
      :class="{ 'is-active': model === item.value }"
      @click="model = item.value"
    >
      {{ item.label }}
    </button>
    <span class="sm-tabs__ink" :style="inkStyle" />
  </div>
</template>

<style scoped>
.sm-tabs {
  position: relative;
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 16px;
  background: var(--sg-bg-inset);
  box-shadow: var(--sg-shadow-inset);
  overflow-x: auto;
  scrollbar-width: none;
}
.sm-tabs::-webkit-scrollbar { display: none; }

.sm-tabs__btn {
  position: relative;
  z-index: 1;
  flex: 1;
  padding: 8px 10px;
  border: none;
  background: transparent;
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: color 180ms;
}
.sm-tabs__btn.is-active {
  color: var(--sg-primary-600);
  font-weight: 700;
}

.sm-tabs__ink {
  position: absolute;
  left: 0;
  top: 4px;
  bottom: 4px;
  border-radius: 12px;
  background: var(--sg-elevated-grad);
  border: 1px solid var(--sg-border-subtle);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition:
    transform 300ms var(--sg-ease-spring),
    width 240ms var(--sg-ease-out-expo);
  pointer-events: none;
}
</style>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'

export interface TabItem {
  label: string
  value: string
  count?: number
}

const model = defineModel<string>({ required: true })

const props = defineProps<{
  items: TabItem[]
}>()

const navRef = ref<HTMLElement | null>(null)
const barStyle = ref({ width: '0px', transform: 'translateX(0px)' })

const syncBar = async () => {
  await nextTick()
  const nav = navRef.value
  if (!nav) return
  const idx = props.items.findIndex((i) => i.value === model.value)
  const el = nav.querySelectorAll<HTMLButtonElement>('.s-tabs__btn')[idx]
  if (!el) return
  barStyle.value = {
    width: `${el.offsetWidth}px`,
    transform: `translateX(${el.offsetLeft}px)`,
  }
}

let ro: ResizeObserver | null = null
watch(() => model.value, syncBar)
watch(() => props.items, syncBar, { deep: true })
onMounted(() => {
  syncBar()
  if (navRef.value && typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(syncBar)
    ro.observe(navRef.value)
  }
})
onUnmounted(() => ro?.disconnect())
</script>

<template>
  <div ref="navRef" class="s-tabs" role="tablist">
    <button
      v-for="item in items"
      :key="item.value"
      type="button"
      role="tab"
      :aria-selected="model === item.value"
      class="s-tabs__btn"
      :class="{ 'is-active': model === item.value }"
      @click="model = item.value"
    >
      <span>{{ item.label }}</span>
      <span v-if="item.count !== undefined" class="s-tabs__count sg-num">{{ item.count }}</span>
    </button>
    <span class="s-tabs__ink" :style="barStyle" aria-hidden="true" />
  </div>
</template>

<style scoped>
.s-tabs {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 22px;
  border-bottom: 1px solid var(--sg-border-subtle);
}

.s-tabs__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 2px 12px;
  border: none;
  background: transparent;
  color: var(--sg-text-tertiary);
  font-family: var(--sg-font-sans);
  font-size: 13.5px;
  font-weight: 550;
  cursor: pointer;
  transition: color var(--sg-duration-fast) var(--sg-ease-tactile);
}

.s-tabs__btn:hover {
  color: var(--sg-text-primary);
}

.s-tabs__btn.is-active {
  color: var(--sg-primary-600);
  font-weight: 650;
}

.s-tabs__count {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
  transition: background-color 180ms, color 180ms;
}

.s-tabs__btn.is-active .s-tabs__count {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
}

.s-tabs__ink {
  position: absolute;
  left: 0;
  bottom: -1px;
  height: 2.5px;
  border-radius: 999px;
  background: var(--sg-primary-500);
  transition:
    transform 300ms var(--sg-ease-spring),
    width 260ms var(--sg-ease-out-expo);
}
</style>

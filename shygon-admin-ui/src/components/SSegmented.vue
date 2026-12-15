<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'

export interface SegmentOption {
  label: string
  value: string
  badge?: string | number
}

const model = defineModel<string>({ required: true })

const props = withDefaults(
  defineProps<{
    options: SegmentOption[]
    size?: 'sm' | 'md'
    block?: boolean
  }>(),
  {
    size: 'md',
    block: false,
  },
)

const containerRef = ref<HTMLElement | null>(null)
const pillStyle = ref({ width: '0px', transform: 'translateX(0px)', opacity: 0 })

const updatePill = async () => {
  await nextTick()
  const el = containerRef.value
  if (!el) return
  const idx = props.options.findIndex((o) => o.value === model.value)
  const btns = el.querySelectorAll<HTMLButtonElement>('.s-seg__item')
  const active = btns[idx]
  if (!active) return
  pillStyle.value = {
    width: `${active.offsetWidth}px`,
    transform: `translateX(${active.offsetLeft - 3}px)`,
    opacity: 1,
  }
}

let ro: ResizeObserver | null = null
watch(() => model.value, updatePill)
watch(() => props.options, updatePill, { deep: true })
onMounted(() => {
  updatePill()
  if (containerRef.value && typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(updatePill)
    ro.observe(containerRef.value)
  }
})
onUnmounted(() => ro?.disconnect())
</script>

<template>
  <div
    ref="containerRef"
    class="s-seg"
    :class="[`s-seg--${size}`, { 'is-block': block }]"
    role="tablist"
  >
    <span class="s-seg__pill" :style="pillStyle" aria-hidden="true" />
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      role="tab"
      :aria-selected="model === opt.value"
      class="s-seg__item"
      :class="{ 'is-active': model === opt.value }"
      @click="model = opt.value"
    >
      <span>{{ opt.label }}</span>
      <span v-if="opt.badge !== undefined" class="s-seg__badge sg-num">{{ opt.badge }}</span>
    </button>
  </div>
</template>

<style scoped>
.s-seg {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border-radius: var(--sg-radius-md);
  background: var(--sg-bg-inset);
  box-shadow: var(--sg-shadow-inset);
}

.s-seg.is-block {
  display: flex;
  width: 100%;
}
.s-seg.is-block .s-seg__item {
  flex: 1;
}

.s-seg__pill {
  position: absolute;
  top: 3px;
  left: 3px;
  bottom: 3px;
  border-radius: calc(var(--sg-radius-md) - 3px);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-subtle);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-xs);
  transition:
    transform 320ms var(--sg-ease-spring),
    width 280ms var(--sg-ease-out-expo),
    opacity 160ms;
  pointer-events: none;
}

.s-seg__item {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: none;
  background: transparent;
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-weight: 550;
  cursor: pointer;
  white-space: nowrap;
  transition: color var(--sg-duration-fast) var(--sg-ease-tactile);
}

.s-seg--md .s-seg__item {
  height: 30px;
  padding: 0 13px;
  font-size: 13px;
}

.s-seg--sm .s-seg__item {
  height: 25px;
  padding: 0 10px;
  font-size: 12px;
}

.s-seg__item.is-active {
  color: var(--sg-text-primary);
  font-weight: 650;
}

.s-seg__item:hover:not(.is-active) {
  color: var(--sg-text-primary);
}

.s-seg__badge {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
}
</style>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'

export interface MobileSegment {
  label: string
  value: string
}

const model = defineModel<string>({ required: true })
const props = defineProps<{ options: MobileSegment[] }>()

const wrapRef = ref<HTMLElement | null>(null)
const pillStyle = ref({ width: '0px', transform: 'translateX(0px)' })

const update = async () => {
  await nextTick()
  const el = wrapRef.value
  if (!el) return
  const idx = props.options.findIndex((o) => o.value === model.value)
  const btn = el.querySelectorAll<HTMLButtonElement>('.sm-seg__btn')[idx]
  if (!btn) return
  pillStyle.value = {
    width: `${btn.offsetWidth}px`,
    transform: `translateX(${btn.offsetLeft - 4}px)`,
  }
}

let ro: ResizeObserver | null = null
watch(() => model.value, update)
onMounted(() => {
  update()
  if (wrapRef.value && typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(update)
    ro.observe(wrapRef.value)
  }
})
onUnmounted(() => ro?.disconnect())
</script>

<template>
  <div ref="wrapRef" class="sm-seg" role="tablist">
    <span class="sm-seg__pill" :style="pillStyle" />
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      role="tab"
      :aria-selected="model === opt.value"
      class="sm-seg__btn"
      :class="{ 'is-active': model === opt.value }"
      @click="model = opt.value"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<style scoped>
.sm-seg {
  position: relative;
  display: flex;
  padding: 4px;
  border-radius: 15px;
  background: var(--sg-bg-inset);
  box-shadow: var(--sg-shadow-inset);
}

.sm-seg__pill {
  position: absolute;
  top: 4px;
  left: 4px;
  bottom: 4px;
  border-radius: 11px;
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-subtle);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition:
    transform 320ms var(--sg-ease-spring),
    width 260ms var(--sg-ease-out-expo);
  pointer-events: none;
}

.sm-seg__btn {
  position: relative;
  z-index: 1;
  flex: 1;
  height: 34px;
  border: none;
  background: transparent;
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: color 180ms;
}

.sm-seg__btn.is-active {
  color: var(--sg-text-primary);
  font-weight: 700;
}
</style>

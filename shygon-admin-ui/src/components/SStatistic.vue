<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import SIcon from './SIcon.vue'

const props = withDefaults(
  defineProps<{
    label: string
    value: number
    prefix?: string
    suffix?: string
    precision?: number
    trend?: string
    trendPositive?: boolean
  }>(),
  {
    prefix: '',
    suffix: '',
    precision: 0,
    trendPositive: true,
  },
)

const shown = ref(0)

const animateTo = (target: number) => {
  const start = shown.value
  const diff = target - start
  const t0 = performance.now()
  const dur = 680
  const tick = (now: number) => {
    const p = Math.min(1, (now - t0) / dur)
    const eased = 1 - Math.pow(1 - p, 3)
    shown.value = start + diff * eased
    if (p < 1) window.requestAnimationFrame(tick)
    else shown.value = target
  }
  window.requestAnimationFrame(tick)
}

onMounted(() => animateTo(props.value))
watch(() => props.value, animateTo)
</script>

<template>
  <div class="s-stat">
    <div class="s-stat__label">{{ label }}</div>
    <div class="s-stat__row">
      <div class="s-stat__val sg-num">
        <span v-if="prefix" class="s-stat__affix">{{ prefix }}</span>
        {{ shown.toLocaleString('zh-CN', { minimumFractionDigits: precision, maximumFractionDigits: precision }) }}
        <span v-if="suffix" class="s-stat__affix">{{ suffix }}</span>
      </div>
      <span v-if="trend" class="s-stat__trend sg-num" :class="trendPositive ? 'is-up' : 'is-down'">
        <SIcon :name="trendPositive ? 'arrow-up-right' : 'arrow-down-right'" :size="12" />
        {{ trend }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.s-stat {
  padding: 14px 16px;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-subtle);
  border: 1px solid var(--sg-border-subtle);
}
.s-stat__label {
  font-size: 12px;
  font-weight: 600;
  color: var(--sg-text-tertiary);
  margin-bottom: 6px;
}
.s-stat__row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.s-stat__val {
  font-size: 24px;
  font-weight: 750;
  letter-spacing: -0.025em;
}
.s-stat__affix {
  font-size: 14px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}
.s-stat__trend {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 11.5px;
  font-weight: 650;
  padding: 2px 7px;
  border-radius: 999px;
}
.s-stat__trend.is-up { background: var(--sg-moss-soft); color: var(--sg-moss-600); }
.s-stat__trend.is-down { background: var(--sg-clay-soft); color: var(--sg-clay-600); }
</style>

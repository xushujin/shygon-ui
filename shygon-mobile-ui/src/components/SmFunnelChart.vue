<script setup lang="ts">
import { computed } from 'vue'

export interface MobileFunnelStage {
  label: string
  value: number
}

const props = defineProps<{ stages: MobileFunnelStage[] }>()
const maxVal = computed(() => Math.max(...props.stages.map((s) => s.value), 1))
const palette = [
  'var(--sg-primary-700)',
  'var(--sg-primary-500)',
  'var(--sg-primary-400)',
  'var(--sg-amber-500)',
  'var(--sg-mist-500)',
]
</script>

<template>
  <div class="sm-fn">
    <div v-for="(s, idx) in stages" :key="s.label" class="sm-fn__row">
      <div class="sm-fn__top">
        <strong>{{ s.label }}</strong>
        <span class="sg-num">{{ s.value.toLocaleString() }}</span>
      </div>
      <div class="sm-fn__well">
        <div
          class="sm-fn__bar sg-num"
          :style="{
            width: `${Math.max(24, (s.value / maxVal) * 100)}%`,
            background: palette[idx % palette.length],
          }"
        >
          {{ Math.round((s.value / maxVal) * 100) }}%
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sm-fn {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sm-fn__top {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  margin-bottom: 4px;
}
.sm-fn__top span { color: var(--sg-text-tertiary); }
.sm-fn__well {
  display: flex;
  justify-content: center;
  padding: 3px;
  border-radius: 11px;
  background: var(--sg-bg-inset);
  box-shadow: var(--sg-shadow-inset);
}
.sm-fn__bar {
  height: 24px;
  border-radius: 8px;
  color: #FCFCF9;
  font-size: 11.5px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25);
  transition: width 480ms var(--sg-ease-out-expo);
}
</style>

<script setup lang="ts">
import { computed } from 'vue'

export interface FunnelStage {
  label: string
  value: number
  color?: string
}

const props = defineProps<{ stages: FunnelStage[] }>()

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
  <div class="s-fn">
    <div v-for="(s, idx) in stages" :key="s.label" class="s-fn__row">
      <div class="s-fn__meta">
        <strong>{{ s.label }}</strong>
        <span class="sg-num">{{ s.value.toLocaleString() }}</span>
      </div>
      <div class="s-fn__track">
        <div
          class="s-fn__bar"
          :style="{
            width: `${Math.max(18, (s.value / maxVal) * 100)}%`,
            background: s.color ?? palette[idx % palette.length],
          }"
        >
          <span class="s-fn__rate sg-num">
            {{ Math.round((s.value / maxVal) * 100) }}%
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.s-fn {
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.s-fn__row {
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
}
.s-fn__meta {
  display: flex;
  flex-direction: column;
}
.s-fn__meta strong { font-size: 12.5px; font-weight: 650; }
.s-fn__meta span { font-size: 11.5px; color: var(--sg-text-tertiary); }

.s-fn__track {
  display: flex;
  justify-content: center;
  padding: 3px;
  border-radius: 11px;
  background: var(--sg-bg-inset);
}

.s-fn__bar {
  height: 28px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FCFBF7;
  font-size: 12px;
  font-weight: 700;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22);
  transition: width 520ms var(--sg-ease-out-expo), transform 180ms var(--sg-ease-spring);
}
.s-fn__row:hover .s-fn__bar {
  transform: scale(1.02);
}
</style>

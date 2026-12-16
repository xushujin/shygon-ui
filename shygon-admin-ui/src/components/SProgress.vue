<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    tone?: 'primary' | 'amber' | 'moss' | 'clay'
    label?: string
    showValue?: boolean
    height?: number
  }>(),
  {
    tone: 'primary',
    showValue: true,
    height: 8,
  },
)

const clamped = computed(() => Math.min(100, Math.max(0, props.value)))
</script>

<template>
  <div class="s-progress">
    <div v-if="label || showValue" class="s-progress__meta">
      <span v-if="label" class="s-progress__label">{{ label }}</span>
      <span v-if="showValue" class="s-progress__val sg-num">{{ clamped }}%</span>
    </div>
    <div class="s-progress__track" :style="{ height: `${height}px` }">
      <div
        class="s-progress__fill"
        :class="`s-progress__fill--${tone}`"
        :style="{ width: `${clamped}%` }"
      />
    </div>
  </div>
</template>

<style scoped>
.s-progress {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.s-progress__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
}

.s-progress__label {
  color: var(--sg-text-secondary);
  font-weight: 500;
}

.s-progress__val {
  color: var(--sg-text-primary);
  font-weight: 650;
}

.s-progress__track {
  width: 100%;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-bg-inset);
  box-shadow: var(--sg-shadow-inset);
  overflow: hidden;
}

.s-progress__fill {
  height: 100%;
  border-radius: var(--sg-radius-pill);
  position: relative;
  transition: width 520ms var(--sg-ease-out-expo);
}

.s-progress__fill::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.25) 50%,
    transparent 100%
  );
  background-size: 200% 100%;
  animation: sg-shimmer 2.8s ease-in-out infinite;
}

.s-progress__fill--primary {
  background: linear-gradient(90deg, var(--sg-primary-500), var(--sg-primary-400));
}
.s-progress__fill--amber {
  background: linear-gradient(90deg, var(--sg-amber-600), var(--sg-amber-500));
}
.s-progress__fill--moss {
  background: linear-gradient(90deg, var(--sg-moss-600), var(--sg-moss-500));
}
.s-progress__fill--clay {
  background: linear-gradient(90deg, var(--sg-clay-600), var(--sg-clay-500));
}
</style>

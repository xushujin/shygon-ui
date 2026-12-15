<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    label?: string
    subtitle?: string
    size?: number
  }>(),
  {
    label: '系统体验健康度',
    subtitle: '优秀 · 高于行业 18%',
    size: 210,
  },
)

const clamped = computed(() => Math.min(100, Math.max(0, props.value)))
const r = 78
const halfC = Math.PI * r
const dashOffset = computed(() => halfC * (1 - clamped.value / 100))
const needleDeg = computed(() => -90 + (clamped.value / 100) * 180)
</script>

<template>
  <div class="s-gauge">
    <svg :width="size" :height="size * 0.62" viewBox="0 0 200 124" class="s-gauge__svg">
      <defs>
        <linearGradient id="sgGaugeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--sg-amber-500)" />
          <stop offset="55%" stop-color="var(--sg-primary-400)" />
          <stop offset="100%" stop-color="var(--sg-primary-600)" />
        </linearGradient>
      </defs>
      <!-- Background Arc -->
      <path
        d="M 22 104 A 78 78 0 0 1 178 104"
        fill="none"
        stroke="var(--sg-bg-inset)"
        stroke-width="14"
        stroke-linecap="round"
      />
      <!-- Value Arc -->
      <path
        d="M 22 104 A 78 78 0 0 1 178 104"
        fill="none"
        stroke="url(#sgGaugeGrad)"
        stroke-width="14"
        stroke-linecap="round"
        :stroke-dasharray="halfC"
        :stroke-dashoffset="dashOffset"
        class="s-gauge__arc"
      />
      <!-- Needle -->
      <g :transform="`translate(100, 104) rotate(${needleDeg})`" class="s-gauge__needle">
        <line x1="0" y1="0" x2="0" y2="-56" stroke="var(--sg-text-primary)" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="0" cy="0" r="6" fill="var(--sg-primary-500)" stroke="var(--sg-bg-elevated)" stroke-width="2.5" />
      </g>
    </svg>
    <div class="s-gauge__val sg-num">{{ clamped }}<small>分</small></div>
    <div class="s-gauge__lbl">{{ label }}</div>
    <div class="s-gauge__sub">{{ subtitle }}</div>
  </div>
</template>

<style scoped>
.s-gauge {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.s-gauge__arc {
  transition: stroke-dashoffset 600ms var(--sg-ease-out-expo);
}
.s-gauge__needle {
  transition: transform 640ms var(--sg-ease-spring);
}
.s-gauge__val {
  margin-top: -6px;
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.s-gauge__val small {
  font-size: 13px;
  font-weight: 600;
  margin-left: 2px;
  color: var(--sg-text-tertiary);
}
.s-gauge__lbl {
  font-size: 13.5px;
  font-weight: 650;
  margin-top: 2px;
}
.s-gauge__sub {
  font-size: 12px;
  color: var(--sg-moss-600);
  margin-top: 3px;
}
</style>

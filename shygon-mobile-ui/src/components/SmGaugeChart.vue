<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    label?: string
    subtitle?: string
  }>(),
  {
    label: '体验健康指数',
    subtitle: '表现优秀',
  },
)

const clamped = computed(() => Math.min(100, Math.max(0, props.value)))
const r = 70
const halfC = Math.PI * r
const dashOffset = computed(() => halfC * (1 - clamped.value / 100))
const needleDeg = computed(() => -90 + (clamped.value / 100) * 180)
const gid = `mgauge-${Math.random().toString(36).slice(2, 8)}`
</script>

<template>
  <div class="sm-gg">
    <svg width="184" height="110" viewBox="0 0 184 110" class="sm-gg__svg">
      <defs>
        <linearGradient :id="gid" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--sg-amber-500)" />
          <stop offset="55%" stop-color="var(--sg-primary-400)" />
          <stop offset="100%" stop-color="var(--sg-primary-600)" />
        </linearGradient>
      </defs>
      <path
        d="M 22 94 A 70 70 0 0 1 162 94"
        fill="none"
        stroke="var(--sg-bg-inset)"
        stroke-width="13"
        stroke-linecap="round"
      />
      <path
        d="M 22 94 A 70 70 0 0 1 162 94"
        fill="none"
        :stroke="`url(#${gid})`"
        stroke-width="13"
        stroke-linecap="round"
        :stroke-dasharray="halfC"
        :stroke-dashoffset="dashOffset"
        class="sm-gg__arc"
      />
      <g :transform="`translate(92, 94) rotate(${needleDeg})`" class="sm-gg__needle">
        <line x1="0" y1="0" x2="0" y2="-48" stroke="var(--sg-text-primary)" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="0" cy="0" r="5.5" fill="var(--sg-primary-500)" stroke="var(--sg-bg-elevated)" stroke-width="2.2" />
      </g>
    </svg>
    <div class="sm-gg__val sg-num">{{ clamped }}<small>分</small></div>
    <div class="sm-gg__lbl">{{ label }}</div>
    <div class="sm-gg__sub">{{ subtitle }}</div>
  </div>
</template>

<style scoped>
.sm-gg {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.sm-gg__arc {
  transition: stroke-dashoffset 580ms var(--sg-ease-out-expo);
}
.sm-gg__needle {
  transition: transform 620ms var(--sg-ease-spring);
}
.sm-gg__val {
  margin-top: -6px;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.sm-gg__val small {
  font-size: 12px;
  font-weight: 600;
  margin-left: 2px;
  color: var(--sg-text-tertiary);
}
.sm-gg__lbl { font-size: 13px; font-weight: 650; }
.sm-gg__sub { font-size: 11.5px; color: var(--sg-moss-600); margin-top: 2px; }
</style>

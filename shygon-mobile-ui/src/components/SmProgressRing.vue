<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    size?: number
    stroke?: number
    onDark?: boolean
    label?: string
  }>(),
  {
    size: 76,
    stroke: 6.5,
    onDark: false,
  },
)

const r = computed(() => (props.size - props.stroke) / 2)
const c = computed(() => 2 * Math.PI * r.value)
const clamped = computed(() => Math.min(100, Math.max(0, props.value)))
const offset = computed(() => c.value * (1 - clamped.value / 100))
const gid = `ring-${Math.random().toString(36).slice(2, 8)}`
</script>

<template>
  <div class="sm-ring" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`" class="sm-ring__svg">
      <defs>
        <linearGradient :id="gid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" :stop-color="onDark ? '#A5DCBA' : 'var(--sg-primary-500)'" />
          <stop offset="100%" :stop-color="onDark ? '#E8C58E' : 'var(--sg-amber-500)'" />
        </linearGradient>
      </defs>
      <circle
        :cx="size / 2"
        :cy="size / 2"
        :r="r"
        fill="none"
        :stroke="onDark ? 'rgba(255,255,255,0.16)' : 'var(--sg-bg-inset)'"
        :stroke-width="stroke"
      />
      <circle
        :cx="size / 2"
        :cy="size / 2"
        :r="r"
        fill="none"
        :stroke="`url(#${gid})`"
        :stroke-width="stroke"
        stroke-linecap="round"
        :stroke-dasharray="c"
        :stroke-dashoffset="offset"
        class="sm-ring__arc"
      />
    </svg>
    <div class="sm-ring__center">
      <strong class="sg-num">{{ clamped }}%</strong>
      <small v-if="label">{{ label }}</small>
    </div>
  </div>
</template>

<style scoped>
.sm-ring {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sm-ring__svg {
  transform: rotate(-90deg);
}

.sm-ring__arc {
  transition: stroke-dashoffset 600ms var(--sg-ease-out-expo);
}

.sm-ring__center {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1.1;
}
.sm-ring__center strong {
  font-size: 16px;
  font-weight: 750;
}
.sm-ring__center small {
  margin-top: 2px;
  font-size: 10px;
  opacity: 0.72;
}
</style>

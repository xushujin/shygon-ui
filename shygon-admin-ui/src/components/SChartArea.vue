<script setup lang="ts">
import { computed, ref } from 'vue'

export interface ChartPoint {
  label: string
  primary: number
  secondary: number
}

const props = withDefaults(
  defineProps<{
    data: ChartPoint[]
    primaryLabel?: string
    secondaryLabel?: string
    unit?: string
  }>(),
  {
    primaryLabel: '活跃会话',
    secondaryLabel: '自然留存',
    unit: '',
  },
)

const width = 680
const height = 240
const pad = { top: 18, right: 16, bottom: 28, left: 38 }
const innerW = width - pad.left - pad.right
const innerH = height - pad.top - pad.bottom

const activeIdx = ref<number | null>(null)

const maxVal = computed(() => {
  const raw = Math.max(
    ...props.data.map((d) => Math.max(d.primary, d.secondary)),
    10,
  )
  return Math.ceil(raw / 20) * 20
})

const yTicks = computed(() => {
  const m = maxVal.value
  return [0, 0.25, 0.5, 0.75, 1].map((r) => ({
    val: Math.round(m * r),
    y: pad.top + innerH - r * innerH,
  }))
})

const points = computed(() => {
  const step = innerW / Math.max(props.data.length - 1, 1)
  return props.data.map((d, i) => ({
    ...d,
    x: pad.left + i * step,
    y1: pad.top + innerH - (d.primary / maxVal.value) * innerH,
    y2: pad.top + innerH - (d.secondary / maxVal.value) * innerH,
  }))
})

const buildSmoothPath = (key: 'y1' | 'y2') => {
  const pts = points.value
  if (pts.length < 2) return ''
  let d = `M ${pts[0].x} ${pts[0][key]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i]
    const p1 = pts[i + 1]
    const cx = (p0.x + p1.x) / 2
    d += ` C ${cx} ${p0[key]}, ${cx} ${p1[key]}, ${p1.x} ${p1[key]}`
  }
  return d
}

const primaryLine = computed(() => buildSmoothPath('y1'))
const secondaryLine = computed(() => buildSmoothPath('y2'))
const primaryArea = computed(() => {
  const pts = points.value
  if (!pts.length) return ''
  const baseY = pad.top + innerH
  return `${primaryLine.value} L ${pts[pts.length - 1].x} ${baseY} L ${pts[0].x} ${baseY} Z`
})
const secondaryArea = computed(() => {
  const pts = points.value
  if (!pts.length) return ''
  const baseY = pad.top + innerH
  return `${secondaryLine.value} L ${pts[pts.length - 1].x} ${baseY} L ${pts[0].x} ${baseY} Z`
})

const activePoint = computed(() =>
  activeIdx.value !== null ? points.value[activeIdx.value] : null,
)
</script>

<template>
  <div class="s-chart-wrap" @mouseleave="activeIdx = null">
    <svg :viewBox="`0 0 ${width} ${height}`" class="s-chart-svg">
      <defs>
        <linearGradient id="sgChartPrimary" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--sg-primary-500)" stop-opacity="0.26" />
          <stop offset="100%" stop-color="var(--sg-primary-500)" stop-opacity="0.01" />
        </linearGradient>
        <linearGradient id="sgChartAmber" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--sg-amber-500)" stop-opacity="0.18" />
          <stop offset="100%" stop-color="var(--sg-amber-500)" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Horizontal hairline grid -->
      <g v-for="t in yTicks" :key="t.val">
        <line
          :x1="pad.left"
          :x2="width - pad.right"
          :y1="t.y"
          :y2="t.y"
          stroke="var(--sg-border-subtle)"
          stroke-dasharray="3 4"
        />
        <text
          :x="pad.left - 8"
          :y="t.y + 4"
          text-anchor="end"
          class="s-chart-axis sg-num"
        >
          {{ t.val }}
        </text>
      </g>

      <!-- Areas -->
      <path :d="secondaryArea" fill="url(#sgChartAmber)" />
      <path :d="primaryArea" fill="url(#sgChartPrimary)" />

      <!-- Curves -->
      <path
        :d="secondaryLine"
        fill="none"
        stroke="var(--sg-amber-500)"
        stroke-width="2"
        stroke-dasharray="5 4"
        stroke-linecap="round"
      />
      <path
        :d="primaryLine"
        fill="none"
        stroke="var(--sg-primary-500)"
        stroke-width="2.6"
        stroke-linecap="round"
      />

      <!-- Hover vertical hairline & glowing dots -->
      <g v-if="activePoint">
        <line
          :x1="activePoint.x"
          :x2="activePoint.x"
          :y1="pad.top"
          :y2="pad.top + innerH"
          stroke="var(--sg-border-strong)"
          stroke-width="1"
        />
        <circle
          :cx="activePoint.x"
          :cy="activePoint.y2"
          r="4.5"
          fill="var(--sg-bg-elevated)"
          stroke="var(--sg-amber-500)"
          stroke-width="2.2"
        />
        <circle
          :cx="activePoint.x"
          :cy="activePoint.y1"
          r="9"
          fill="var(--sg-primary-500)"
          opacity="0.18"
        />
        <circle
          :cx="activePoint.x"
          :cy="activePoint.y1"
          r="4.8"
          fill="var(--sg-bg-elevated)"
          stroke="var(--sg-primary-500)"
          stroke-width="2.5"
        />
      </g>

      <!-- X Labels -->
      <text
        v-for="p in points"
        :key="p.label"
        :x="p.x"
        :y="height - 6"
        text-anchor="middle"
        class="s-chart-axis"
      >
        {{ p.label }}
      </text>

      <!-- Hit zones (clamped strictly inside chart plot area) -->
      <rect
        v-for="(p, i) in points"
        :key="`hit-${p.label}`"
        :x="Math.max(pad.left, p.x - innerW / points.length / 2)"
        :y="pad.top"
        :width="
          Math.max(
            0,
            Math.min(pad.left + innerW, p.x + innerW / points.length / 2) -
              Math.max(pad.left, p.x - innerW / points.length / 2),
          )
        "
        :height="innerH"
        fill="transparent"
        style="cursor: pointer"
        @mouseenter="activeIdx = i"
      />
    </svg>

    <!-- Floating Flat 2.0 Tooltip -->
    <Transition name="sg-fade">
      <div
        v-if="activePoint"
        class="s-chart-tip"
        :style="{
          left: `${Math.min(Math.max((activePoint.x / width) * 100, 14), 80)}%`,
        }"
      >
        <div class="s-chart-tip__title">{{ activePoint.label }}</div>
        <div class="s-chart-tip__row">
          <span class="s-chart-tip__dot" style="background: var(--sg-primary-500)" />
          <span>{{ primaryLabel }}</span>
          <strong class="sg-num">{{ activePoint.primary }}{{ unit }}</strong>
        </div>
        <div class="s-chart-tip__row">
          <span class="s-chart-tip__dot" style="background: var(--sg-amber-500)" />
          <span>{{ secondaryLabel }}</span>
          <strong class="sg-num">{{ activePoint.secondary }}{{ unit }}</strong>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.s-chart-wrap {
  position: relative;
  width: 100%;
}

.s-chart-svg {
  width: 100%;
  height: auto;
  display: block;
}

.s-chart-axis {
  font-size: 11px;
  fill: var(--sg-text-tertiary);
  font-family: var(--sg-font-sans);
}

.s-chart-tip {
  position: absolute;
  top: 8px;
  transform: translateX(-50%);
  pointer-events: none;
  padding: 10px 13px;
  min-width: 148px;
  border-radius: var(--sg-radius-md);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-md);
  transition: left 180ms var(--sg-ease-out-expo);
}

.s-chart-tip__title {
  font-size: 11.5px;
  font-weight: 650;
  color: var(--sg-text-tertiary);
  margin-bottom: 6px;
}

.s-chart-tip__row {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  color: var(--sg-text-secondary);
  line-height: 1.65;
}

.s-chart-tip__row strong {
  margin-left: auto;
  color: var(--sg-text-primary);
}

.s-chart-tip__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}
</style>

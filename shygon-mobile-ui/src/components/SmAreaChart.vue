<script setup lang="ts">
import { computed, ref } from 'vue'

export interface MobileChartPoint {
  label: string
  value: number
}

const props = withDefaults(
  defineProps<{
    data: MobileChartPoint[]
    title?: string
    unit?: string
  }>(),
  {
    title: '活跃指数',
    unit: '',
  },
)

const activeIdx = ref(Math.max(0, props.data.length - 1))

const width = 320
const height = 136
const pad = { top: 14, right: 12, bottom: 22, left: 12 }
const innerW = width - pad.left - pad.right
const innerH = height - pad.top - pad.bottom

const uid = `marea-${Math.random().toString(36).slice(2, 8)}`

const maxVal = computed(() => Math.max(...props.data.map((d) => d.value), 10) * 1.12)
const minVal = computed(() => Math.min(...props.data.map((d) => d.value), 0) * 0.85)

const pts = computed(() => {
  const span = maxVal.value - minVal.value || 1
  const step = innerW / Math.max(props.data.length - 1, 1)
  return props.data.map((d, i) => ({
    ...d,
    x: pad.left + i * step,
    y: pad.top + innerH - ((d.value - minVal.value) / span) * innerH,
  }))
})

const linePath = computed(() => {
  const arr = pts.value
  if (arr.length < 2) return ''
  let d = `M ${arr[0].x} ${arr[0].y}`
  for (let i = 0; i < arr.length - 1; i++) {
    const p0 = arr[i]
    const p1 = arr[i + 1]
    const cx = (p0.x + p1.x) / 2
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`
  }
  return d
})

const areaPath = computed(() => {
  const arr = pts.value
  if (!arr.length) return ''
  const baseY = pad.top + innerH
  return `${linePath.value} L ${arr[arr.length - 1].x} ${baseY} L ${arr[0].x} ${baseY} Z`
})

const safeIdx = computed(() => Math.min(activeIdx.value, Math.max(0, pts.value.length - 1)))
const current = computed(() => pts.value[safeIdx.value])

const svgRef = ref<SVGSVGElement | null>(null)
let scrubbing = false

const pickFromClientX = (clientX: number) => {
  const svg = svgRef.value
  if (!svg || !pts.value.length) return
  const rect = svg.getBoundingClientRect()
  const rel = ((clientX - rect.left) / rect.width) * width
  let best = 0
  let bestDist = Infinity
  pts.value.forEach((p, i) => {
    const d = Math.abs(p.x - rel)
    if (d < bestDist) {
      bestDist = d
      best = i
    }
  })
  activeIdx.value = best
}

const onDown = (e: PointerEvent) => {
  scrubbing = true
  ;(e.currentTarget as Element).setPointerCapture(e.pointerId)
  pickFromClientX(e.clientX)
}
const onMove = (e: PointerEvent) => {
  if (!scrubbing) return
  pickFromClientX(e.clientX)
}
const onUp = () => {
  scrubbing = false
}
</script>

<template>
  <div class="sm-area">
    <div v-if="current" class="sm-area__head">
      <div>
        <span class="sm-area__lbl">{{ title }} · {{ current.label }}</span>
        <div class="sm-area__val sg-num">{{ current.value }}<small>{{ unit }}</small></div>
      </div>
      <span class="sm-area__hint">可滑动曲线查看</span>
    </div>

    <svg
      ref="svgRef"
      :viewBox="`0 0 ${width} ${height}`"
      class="sm-area__svg"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
    >
      <defs>
        <linearGradient :id="uid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--sg-primary-500)" stop-opacity="0.28" />
          <stop offset="100%" stop-color="var(--sg-primary-500)" stop-opacity="0.01" />
        </linearGradient>
      </defs>

      <!-- Subtle dashed guidelines -->
      <line
        v-for="r in [0.25, 0.6, 0.95]"
        :key="r"
        :x1="pad.left"
        :x2="width - pad.right"
        :y1="pad.top + innerH * r"
        :y2="pad.top + innerH * r"
        stroke="var(--sg-border-subtle)"
        stroke-dasharray="3 4"
      />

      <path :d="areaPath" :fill="`url(#${uid})`" />
      <path
        :d="linePath"
        fill="none"
        stroke="var(--sg-primary-500)"
        stroke-width="2.6"
        stroke-linecap="round"
      />

      <!-- Active scrub guide & glowing point -->
      <g v-if="current">
        <line
          :x1="current.x"
          :x2="current.x"
          :y1="pad.top"
          :y2="pad.top + innerH"
          stroke="var(--sg-primary-300)"
          stroke-width="1.2"
          stroke-dasharray="3 3"
        />
        <circle :cx="current.x" :cy="current.y" r="9.5" fill="var(--sg-primary-500)" opacity="0.2" />
        <circle
          :cx="current.x"
          :cy="current.y"
          r="4.8"
          fill="var(--sg-bg-elevated)"
          stroke="var(--sg-primary-500)"
          stroke-width="2.6"
        />
      </g>

      <!-- X Labels -->
      <text
        v-for="(p, i) in pts"
        :key="p.label"
        :x="p.x"
        :y="height - 4"
        text-anchor="middle"
        class="sm-area__axis"
        :class="{ 'is-active': i === safeIdx }"
      >
        {{ p.label }}
      </text>
    </svg>
  </div>
</template>

<style scoped>
.sm-area {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sm-area__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px;
}

.sm-area__lbl {
  display: block;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--sg-text-tertiary);
}

.sm-area__val {
  font-size: 22px;
  font-weight: 750;
  letter-spacing: -0.025em;
  color: var(--sg-text-primary);
  line-height: 1.15;
}
.sm-area__val small {
  font-size: 12px;
  font-weight: 600;
  color: var(--sg-text-tertiary);
  margin-left: 2px;
}

.sm-area__hint {
  font-size: 10.5px;
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  font-weight: 600;
}

.sm-area__svg {
  width: 100%;
  height: auto;
  display: block;
  touch-action: pan-y;
  user-select: none;
  cursor: pointer;
}

.sm-area__axis {
  font-size: 10px;
  fill: var(--sg-text-tertiary);
  font-family: var(--sg-font-sans);
}
.sm-area__axis.is-active {
  fill: var(--sg-primary-600);
  font-weight: 700;
}
</style>

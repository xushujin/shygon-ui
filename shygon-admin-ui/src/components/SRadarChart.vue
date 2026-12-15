<script setup lang="ts">
import { computed, ref } from 'vue'

export interface RadarAxis {
  label: string
  current: number // 0 - 100
  baseline: number // 0 - 100
}

const props = withDefaults(
  defineProps<{
    axes: RadarAxis[]
    currentLabel?: string
    baselineLabel?: string
    size?: number
  }>(),
  {
    currentLabel: 'Shygon 2.0',
    baselineLabel: '行业基准',
    size: 250,
  },
)

const hoverIdx = ref<number | null>(null)
const cx = computed(() => props.size / 2)
const cy = computed(() => props.size / 2)
const maxR = computed(() => props.size * 0.36)

const angleAt = (i: number) => (Math.PI * 2 * i) / props.axes.length - Math.PI / 2

const ptAt = (i: number, ratio: number) => {
  const a = angleAt(i)
  return {
    x: cx.value + Math.cos(a) * maxR.value * ratio,
    y: cy.value + Math.sin(a) * maxR.value * ratio,
  }
}

const rings = [0.25, 0.5, 0.75, 1]

const polygonPoints = (ratioOrKey: number | 'current' | 'baseline') =>
  props.axes
    .map((ax, i) => {
      const r =
        typeof ratioOrKey === 'number' ? ratioOrKey : Math.min(100, Math.max(0, ax[ratioOrKey])) / 100
      const p = ptAt(i, r)
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
    })
    .join(' ')

const vertices = computed(() =>
  props.axes.map((ax, i) => ({
    ...ax,
    pCur: ptAt(i, ax.current / 100),
    pBase: ptAt(i, ax.baseline / 100),
    pOuter: ptAt(i, 1),
    pLabel: ptAt(i, 1.2),
  })),
)
</script>

<template>
  <div class="s-radar">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`" class="s-radar__svg">
      <!-- Concentric polygons -->
      <polygon
        v-for="r in rings"
        :key="r"
        :points="polygonPoints(r)"
        fill="none"
        stroke="var(--sg-border-default)"
        stroke-dasharray="3 3"
      />
      <!-- Spokes -->
      <line
        v-for="v in vertices"
        :key="`sp-${v.label}`"
        :x1="cx"
        :y1="cy"
        :x2="v.pOuter.x"
        :y2="v.pOuter.y"
        stroke="var(--sg-border-subtle)"
      />

      <!-- Baseline Polygon (Cedar Amber) -->
      <polygon
        :points="polygonPoints('baseline')"
        fill="var(--sg-amber-500)"
        fill-opacity="0.14"
        stroke="var(--sg-amber-500)"
        stroke-width="1.8"
        stroke-dasharray="4 3"
      />

      <!-- Current Polygon (Warm Tea Forest) -->
      <polygon
        :points="polygonPoints('current')"
        fill="var(--sg-primary-500)"
        fill-opacity="0.22"
        stroke="var(--sg-primary-500)"
        stroke-width="2.4"
        stroke-linejoin="round"
      />

      <!-- Vertices & Labels -->
      <g
        v-for="(v, i) in vertices"
        :key="v.label"
        style="cursor: pointer"
        @mouseenter="hoverIdx = i"
        @mouseleave="hoverIdx = null"
      >
        <circle
          :cx="v.pCur.x"
          :cy="v.pCur.y"
          :r="hoverIdx === i ? 6 : 4"
          fill="var(--sg-bg-elevated)"
          stroke="var(--sg-primary-500)"
          stroke-width="2.4"
          class="s-radar__pt"
        />
        <text
          :x="v.pLabel.x"
          :y="v.pLabel.y + 4"
          text-anchor="middle"
          class="s-radar__lbl"
          :class="{ 'is-active': hoverIdx === i }"
        >
          {{ v.label }}
        </text>
      </g>
    </svg>

    <div class="s-radar__foot">
      <div class="s-radar__legend">
        <span><i style="background: var(--sg-primary-500)" />{{ currentLabel }}</span>
        <span><i style="background: var(--sg-amber-500)" />{{ baselineLabel }}</span>
      </div>
      <div v-if="hoverIdx !== null" class="s-radar__tip sg-num">
        <strong>{{ vertices[hoverIdx].label }}</strong>：{{ vertices[hoverIdx].current }} 分（基准 {{ vertices[hoverIdx].baseline }}）
      </div>
      <div v-else class="s-radar__tip is-muted">悬停任意维度节点查看详细得分</div>
    </div>
  </div>
</template>

<style scoped>
.s-radar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.s-radar__svg {
  overflow: visible;
}
.s-radar__pt {
  transition: r 180ms var(--sg-ease-spring);
}
.s-radar__lbl {
  font-size: 11.5px;
  fill: var(--sg-text-secondary);
  font-weight: 550;
}
.s-radar__lbl.is-active {
  fill: var(--sg-primary-600);
  font-weight: 700;
}
.s-radar__foot {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 12px;
}
.s-radar__legend {
  display: inline-flex;
  gap: 14px;
  color: var(--sg-text-secondary);
}
.s-radar__legend span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.s-radar__legend i {
  width: 8px;
  height: 8px;
  border-radius: 3px;
}
.s-radar__tip {
  color: var(--sg-text-primary);
}
.s-radar__tip.is-muted {
  color: var(--sg-text-tertiary);
}
</style>

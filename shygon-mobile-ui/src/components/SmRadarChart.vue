<script setup lang="ts">
import { computed, ref } from 'vue'

export interface MobileRadarAxis {
  label: string
  current: number
  baseline: number
}

const props = withDefaults(
  defineProps<{
    axes: MobileRadarAxis[]
    size?: number
  }>(),
  { size: 226 },
)

const activeIdx = ref<number | null>(0)
const cx = computed(() => props.size / 2)
const cy = computed(() => props.size / 2)
const maxR = computed(() => props.size * 0.35)

const ptAt = (i: number, ratio: number) => {
  const a = (Math.PI * 2 * i) / props.axes.length - Math.PI / 2
  return {
    x: cx.value + Math.cos(a) * maxR.value * ratio,
    y: cy.value + Math.sin(a) * maxR.value * ratio,
  }
}

const poly = (ratioOrKey: number | 'current' | 'baseline') =>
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
    pOuter: ptAt(i, 1),
    pLabel: ptAt(i, 1.22),
  })),
)
</script>

<template>
  <div class="sm-rad-c">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`" class="sm-rad-c__svg">
      <polygon
        v-for="r in [0.25, 0.5, 0.75, 1]"
        :key="r"
        :points="poly(r)"
        fill="none"
        stroke="var(--sg-border-default)"
        stroke-dasharray="3 3"
      />
      <line
        v-for="v in vertices"
        :key="`l-${v.label}`"
        :x1="cx"
        :y1="cy"
        :x2="v.pOuter.x"
        :y2="v.pOuter.y"
        stroke="var(--sg-border-subtle)"
      />
      <polygon
        :points="poly('baseline')"
        fill="var(--sg-amber-500)"
        fill-opacity="0.14"
        stroke="var(--sg-amber-500)"
        stroke-width="1.6"
        stroke-dasharray="4 3"
      />
      <polygon
        :points="poly('current')"
        fill="var(--sg-primary-500)"
        fill-opacity="0.22"
        stroke="var(--sg-primary-500)"
        stroke-width="2.2"
        stroke-linejoin="round"
      />
      <g
        v-for="(v, i) in vertices"
        :key="v.label"
        style="cursor: pointer"
        @click="activeIdx = i"
      >
        <circle
          :cx="v.pCur.x"
          :cy="v.pCur.y"
          :r="activeIdx === i ? 5.8 : 3.8"
          fill="var(--sg-bg-elevated)"
          stroke="var(--sg-primary-500)"
          stroke-width="2.2"
        />
        <text
          :x="v.pLabel.x"
          :y="v.pLabel.y + 4"
          text-anchor="middle"
          class="sm-rad-c__lbl"
          :class="{ 'is-active': activeIdx === i }"
        >
          {{ v.label }}
        </text>
      </g>
    </svg>

    <div v-if="activeIdx !== null && vertices[activeIdx]" class="sm-rad-c__pill sg-num">
      <span><strong>{{ vertices[activeIdx].label }}</strong>：{{ vertices[activeIdx].current }} 分</span>
      <small>行业基准 {{ vertices[activeIdx].baseline }} 分</small>
    </div>
  </div>
</template>

<style scoped>
.sm-rad-c {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.sm-rad-c__svg { overflow: visible; }
.sm-rad-c__lbl {
  font-size: 11px;
  fill: var(--sg-text-secondary);
  font-weight: 550;
}
.sm-rad-c__lbl.is-active {
  fill: var(--sg-primary-600);
  font-weight: 700;
}
.sm-rad-c__pill {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-radius: 12px;
  background: var(--sg-bg-subtle);
  border: 1px solid var(--sg-border-subtle);
  font-size: 12px;
}
.sm-rad-c__pill small { color: var(--sg-text-tertiary); }
</style>

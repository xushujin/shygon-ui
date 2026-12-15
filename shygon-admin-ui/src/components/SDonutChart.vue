<script setup lang="ts">
import { computed, ref } from 'vue'

export interface DonutSlice {
  label: string
  value: number
  color: string
}

const props = withDefaults(
  defineProps<{
    data: DonutSlice[]
    size?: number
    stroke?: number
    centerLabel?: string
  }>(),
  {
    size: 146,
    stroke: 18,
    centerLabel: '总计',
  },
)

const activeIdx = ref<number | null>(null)
const total = computed(() => props.data.reduce((s, d) => s + d.value, 0) || 1)
const r = computed(() => (props.size - props.stroke - 6) / 2)
const c = computed(() => 2 * Math.PI * r.value)

const arcs = computed(() => {
  let acc = 0
  return props.data.map((d) => {
    const ratio = d.value / total.value
    const len = ratio * c.value
    const offset = -acc
    acc += len
    return { ...d, ratio, len: Math.max(0, len - 3), offset }
  })
})
</script>

<template>
  <div class="s-donut">
    <div class="s-donut__ring" :style="{ width: `${size}px`, height: `${size}px` }">
      <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`" class="s-donut__svg">
        <circle
          v-for="(arc, i) in arcs"
          :key="arc.label"
          :cx="size / 2"
          :cy="size / 2"
          :r="r"
          fill="none"
          :stroke="arc.color"
          :stroke-width="activeIdx === i ? stroke + 4 : stroke"
          stroke-linecap="round"
          :stroke-dasharray="`${arc.len} ${c}`"
          :stroke-dashoffset="arc.offset"
          class="s-donut__arc"
          @mouseenter="activeIdx = i"
          @mouseleave="activeIdx = null"
        />
      </svg>
      <div class="s-donut__center">
        <strong class="sg-num">
          {{ activeIdx !== null ? `${Math.round(arcs[activeIdx].ratio * 100)}%` : total }}
        </strong>
        <small>{{ activeIdx !== null ? arcs[activeIdx].label : centerLabel }}</small>
      </div>
    </div>

    <ul class="s-donut__legend">
      <li
        v-for="(arc, i) in arcs"
        :key="arc.label"
        :class="{ 'is-active': activeIdx === i }"
        @mouseenter="activeIdx = i"
        @mouseleave="activeIdx = null"
      >
        <i :style="{ background: arc.color }" />
        <span>{{ arc.label }}</span>
        <strong class="sg-num">{{ arc.value }}</strong>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.s-donut {
  display: flex;
  align-items: center;
  gap: 22px;
  flex-wrap: wrap;
}
.s-donut__ring {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.s-donut__svg { transform: rotate(-90deg); }
.s-donut__arc {
  cursor: pointer;
  transition: stroke-width 200ms var(--sg-ease-spring);
}
.s-donut__center {
  position: absolute;
  text-align: center;
  pointer-events: none;
}
.s-donut__center strong {
  display: block;
  font-size: 20px;
  font-weight: 750;
  line-height: 1.1;
}
.s-donut__center small {
  font-size: 11px;
  color: var(--sg-text-tertiary);
}

.s-donut__legend {
  list-style: none;
  margin: 0;
  padding: 0;
  flex: 1;
  min-width: 130px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.s-donut__legend li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 8px;
  border-radius: 9px;
  font-size: 12.5px;
  color: var(--sg-text-secondary);
  cursor: pointer;
  transition: background-color 140ms;
}
.s-donut__legend li.is-active,
.s-donut__legend li:hover {
  background: var(--sg-bg-subtle);
  color: var(--sg-text-primary);
}
.s-donut__legend i {
  width: 9px;
  height: 9px;
  border-radius: 3px;
}
.s-donut__legend strong {
  margin-left: auto;
  color: var(--sg-text-primary);
}
</style>

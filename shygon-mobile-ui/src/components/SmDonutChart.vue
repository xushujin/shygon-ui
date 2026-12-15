<script setup lang="ts">
import { computed, ref } from 'vue'

export interface MobileDonutSlice {
  label: string
  value: number
  color: string
}

const props = withDefaults(
  defineProps<{
    data: MobileDonutSlice[]
    centerLabel?: string
  }>(),
  { centerLabel: '总计' },
)

const activeIdx = ref<number | null>(0)
const size = 124
const stroke = 15
const r = (size - stroke - 6) / 2
const c = 2 * Math.PI * r

const total = computed(() => props.data.reduce((s, d) => s + d.value, 0) || 1)

const arcs = computed(() => {
  let acc = 0
  return props.data.map((d) => {
    const ratio = d.value / total.value
    const len = ratio * c
    const offset = -acc
    acc += len
    return { ...d, ratio, len: Math.max(0, len - 3), offset }
  })
})
</script>

<template>
  <div class="sm-dn">
    <div class="sm-dn__ring">
      <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`" class="sm-dn__svg">
        <circle
          v-for="(arc, i) in arcs"
          :key="arc.label"
          :cx="size / 2"
          :cy="size / 2"
          :r="r"
          fill="none"
          :stroke="arc.color"
          :stroke-width="activeIdx === i ? stroke + 3.5 : stroke"
          stroke-linecap="round"
          :stroke-dasharray="`${arc.len} ${c}`"
          :stroke-dashoffset="arc.offset"
          class="sm-dn__arc"
          @click="activeIdx = activeIdx === i ? null : i"
        />
      </svg>
      <div class="sm-dn__center">
        <strong class="sg-num">
          {{ activeIdx !== null ? `${Math.round(arcs[activeIdx].ratio * 100)}%` : total }}
        </strong>
        <small>{{ activeIdx !== null ? arcs[activeIdx].label : centerLabel }}</small>
      </div>
    </div>

    <div class="sm-dn__legend">
      <button
        v-for="(arc, i) in arcs"
        :key="arc.label"
        type="button"
        class="sm-dn__item"
        :class="{ 'is-active': activeIdx === i }"
        @click="activeIdx = activeIdx === i ? null : i"
      >
        <i :style="{ background: arc.color }" />
        <span>{{ arc.label }}</span>
        <strong class="sg-num">{{ arc.value }}</strong>
      </button>
    </div>
  </div>
</template>

<style scoped>
.sm-dn {
  display: flex;
  align-items: center;
  gap: 14px;
}

.sm-dn__ring {
  position: relative;
  width: 124px;
  height: 124px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sm-dn__svg { transform: rotate(-90deg); }
.sm-dn__arc {
  cursor: pointer;
  transition: stroke-width 220ms var(--sg-ease-spring);
}

.sm-dn__center {
  position: absolute;
  text-align: center;
  pointer-events: none;
}
.sm-dn__center strong {
  display: block;
  font-size: 18px;
  font-weight: 750;
  line-height: 1.1;
}
.sm-dn__center small {
  font-size: 10.5px;
  color: var(--sg-text-tertiary);
}

.sm-dn__legend {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.sm-dn__item {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 6px 9px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 160ms;
}
.sm-dn__item.is-active {
  background: var(--sg-elevated-grad);
  border-color: var(--sg-border-default);
  color: var(--sg-text-primary);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
}
.sm-dn__item i {
  width: 8px;
  height: 8px;
  border-radius: 3px;
  flex-shrink: 0;
}
.sm-dn__item strong {
  margin-left: auto;
  color: var(--sg-text-primary);
}
</style>

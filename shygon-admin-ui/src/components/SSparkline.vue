<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    data: number[]
    color?: string
    width?: number
    height?: number
  }>(),
  {
    color: 'var(--sg-primary-500)',
    width: 96,
    height: 32,
  },
)

const uid = `sp-${Math.random().toString(36).slice(2, 8)}`

const paths = computed(() => {
  const pts = props.data
  if (pts.length < 2) return { line: '', area: '' }
  const min = Math.min(...pts)
  const max = Math.max(...pts)
  const range = max - min || 1
  const padY = 4
  const stepX = props.width / (pts.length - 1)
  const coords = pts.map((v, i) => ({
    x: i * stepX,
    y: props.height - padY - ((v - min) / range) * (props.height - padY * 2),
  }))

  let d = `M ${coords[0].x} ${coords[0].y}`
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i]
    const p1 = coords[i + 1]
    const cx = (p0.x + p1.x) / 2
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`
  }

  const area = `${d} L ${props.width} ${props.height} L 0 ${props.height} Z`
  return { line: d, area }
})
</script>

<template>
  <svg :width="width" :height="height" :viewBox="`0 0 ${width} ${height}`" class="s-spark">
    <defs>
      <linearGradient :id="uid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" :stop-color="color" stop-opacity="0.26" />
        <stop offset="100%" :stop-color="color" stop-opacity="0" />
      </linearGradient>
    </defs>
    <path :d="paths.area" :fill="`url(#${uid})`" />
    <path
      :d="paths.line"
      fill="none"
      :stroke="color"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<style scoped>
.s-spark {
  display: block;
  overflow: visible;
}
</style>

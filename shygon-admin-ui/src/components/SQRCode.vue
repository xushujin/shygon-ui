<script setup lang="ts">
import { computed } from 'vue'
import SIcon from './SIcon.vue'

const props = withDefaults(
  defineProps<{
    value: string
    size?: number
    color?: string
    showLogo?: boolean
    caption?: string
  }>(),
  {
    size: 132,
    color: 'var(--sg-primary-700)',
    showLogo: true,
  },
)

const dim = 21

const isFinder = (r: number, c: number) =>
  (r < 7 && c < 7) || (r < 7 && c >= dim - 7) || (r >= dim - 7 && c < 7)

const isCenter = (r: number, c: number) => r >= 8 && r <= 12 && c >= 8 && c <= 12

// Deterministic hash-seeded visual matrix keyed by `value`
const dots = computed(() => {
  let hash = 2166136261
  for (let i = 0; i < props.value.length; i++) {
    hash ^= props.value.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  const cells: { x: number; y: number }[] = []
  for (let r = 0; r < dim; r++) {
    for (let c = 0; c < dim; c++) {
      if (isFinder(r, c)) continue
      if (props.showLogo && isCenter(r, c)) continue
      const bit = Math.abs(Math.imul(hash ^ (r * 37 + c * 17), 2654435761)) % 10
      if (bit < 5) cells.push({ x: c, y: r })
    }
  }
  return cells
})
</script>

<template>
  <figure class="s-qr">
    <div class="s-qr__frame" :style="{ width: `${size + 20}px` }">
      <svg :width="size" :height="size" :viewBox="`0 0 ${dim} ${dim}`" role="img" :aria-label="`二维码: ${value}`">
        <!-- 3 Corner Finder Patterns -->
        <g v-for="[fx, fy] in [[0, 0], [14, 0], [0, 14]]" :key="`${fx}-${fy}`">
          <rect :x="fx + 0.3" :y="fy + 0.3" width="6.4" height="6.4" rx="1.4" fill="none" :stroke="color" stroke-width="0.95" />
          <rect :x="fx + 1.9" :y="fy + 1.9" width="3.2" height="3.2" rx="0.7" :fill="color" />
        </g>

        <!-- Data Modules -->
        <rect
          v-for="d in dots"
          :key="`${d.x}-${d.y}`"
          :x="d.x + 0.14"
          :y="d.y + 0.14"
          width="0.76"
          height="0.76"
          rx="0.22"
          :fill="color"
        />
      </svg>

      <span v-if="showLogo" class="s-qr__logo">
        <SIcon name="leaf-seal" :size="18" />
      </span>
    </div>
    <figcaption v-if="caption" class="s-qr__cap">{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.s-qr {
  margin: 0;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.s-qr__frame {
  position: relative;
  padding: 10px;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-surface-grad);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.s-qr__logo {
  position: absolute;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--sg-bg-elevated);
  border: 1.5px solid var(--sg-primary-400);
  color: var(--sg-primary-500);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--sg-shadow-xs);
}

.s-qr__cap {
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}
</style>

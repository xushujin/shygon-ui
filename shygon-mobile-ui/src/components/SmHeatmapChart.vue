<script setup lang="ts">
import { ref } from 'vue'

interface MobileHeatCell {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

const weeks = 11
const grid: MobileHeatCell[][] = Array.from({ length: weeks }, (_, w) =>
  Array.from({ length: 7 }, (_, d) => {
    const seed = (w * 17 + d * 11 + ((w * d) % 5)) % 19
    const count =
      seed < 4 ? 0 : seed < 9 ? 2 + (seed % 3) : seed < 14 ? 7 + (seed % 4) : seed < 17 ? 14 + (seed % 5) : 22 + (seed % 7)
    const level: 0 | 1 | 2 | 3 | 4 = count === 0 ? 0 : count < 6 ? 1 : count < 12 ? 2 : count < 19 ? 3 : 4
    const dt = new Date(2026, 11, 14)
    dt.setDate(dt.getDate() - ((weeks - 1 - w) * 7 + (6 - d)))
    return { date: `${dt.getMonth() + 1}月${dt.getDate()}日`, count, level }
  }),
)

const selected = ref<MobileHeatCell>(grid[weeks - 1][6])
</script>

<template>
  <div class="sm-hm">
    <div class="sm-hm__cols">
      <div v-for="(col, w) in grid" :key="w" class="sm-hm__col">
        <button
          v-for="cell in col"
          :key="cell.date"
          type="button"
          class="sm-hm__cell"
          :class="[`lv-${cell.level}`, { 'is-picked': selected.date === cell.date }]"
          :aria-label="`${cell.date}: ${cell.count} 次活跃`"
          @click="selected = cell"
        />
      </div>
    </div>

    <div class="sm-hm__foot">
      <span class="sg-num"><strong>{{ selected.date }}</strong> · {{ selected.count }} 次活跃</span>
      <div class="sm-hm__scale">
        <span>少</span>
        <i v-for="lv in [0, 1, 2, 3, 4]" :key="lv" class="sm-hm__dot" :class="`lv-${lv}`" />
        <span>多</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sm-hm {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sm-hm__cols {
  display: grid;
  grid-template-columns: repeat(11, 1fr);
  gap: 4px;
}
.sm-hm__col {
  display: grid;
  grid-template-rows: repeat(7, 16px);
  gap: 4px;
}
.sm-hm__cell {
  width: 100%;
  height: 16px;
  padding: 0;
  border-radius: 4px;
  border: 1px solid rgba(29, 46, 37, 0.06);
  cursor: pointer;
  transition: transform 160ms var(--sg-ease-spring);
}
.sm-hm__cell.is-picked {
  transform: scale(1.16);
  box-shadow: 0 0 0 2px var(--sg-primary-500);
  z-index: 2;
}
.lv-0 { background: var(--sg-bg-inset); }
.lv-1 { background: var(--sg-primary-100); }
.lv-2 { background: var(--sg-primary-300); }
.lv-3 { background: var(--sg-primary-500); }
.lv-4 { background: var(--sg-primary-700); }
[data-theme="dark"] .lv-1 { background: var(--sg-primary-50); }
[data-theme="dark"] .lv-2 { background: var(--sg-primary-200); }
[data-theme="dark"] .lv-3 { background: var(--sg-primary-500); }
[data-theme="dark"] .lv-4 { background: var(--sg-primary-300); }

.sm-hm__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}
.sm-hm__foot strong { color: var(--sg-text-primary); }
.sm-hm__scale {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 10.5px;
}
.sm-hm__dot {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  display: inline-block;
}
</style>

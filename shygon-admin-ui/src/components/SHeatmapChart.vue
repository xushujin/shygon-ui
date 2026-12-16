<script setup lang="ts">
import { ref } from 'vue'

export interface HeatCell {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

const props = withDefaults(
  defineProps<{
    weeks?: number
  }>(),
  { weeks: 16 },
)

const days = ['日', '一', '二', '三', '四', '五', '六']

// Deterministic warm organic activity pattern
const grid: HeatCell[][] = Array.from({ length: props.weeks }, (_, w) =>
  Array.from({ length: 7 }, (_, d) => {
    const seed = (w * 17 + d * 13 + ((w * d) % 7)) % 19
    const count = seed < 4 ? 0 : seed < 9 ? 3 + (seed % 3) : seed < 14 ? 8 + (seed % 5) : seed < 17 ? 15 + (seed % 6) : 24 + (seed % 8)
    const level: 0 | 1 | 2 | 3 | 4 = count === 0 ? 0 : count < 6 ? 1 : count < 13 ? 2 : count < 21 ? 3 : 4
    const dt = new Date(2026, 11, 14)
    dt.setDate(dt.getDate() - ((props.weeks - 1 - w) * 7 + (6 - d)))
    const date = `${dt.getMonth() + 1}月${dt.getDate()}日`
    return { date, count, level }
  }),
)

const hovered = ref<HeatCell | null>(null)
</script>

<template>
  <div class="s-hm">
    <div class="s-hm__wrap">
      <div class="s-hm__days">
        <span v-for="(d, i) in days" :key="d">{{ i % 2 === 1 ? d : '' }}</span>
      </div>
      <div class="s-hm__cols">
        <div v-for="(col, w) in grid" :key="w" class="s-hm__col">
          <button
            v-for="cell in col"
            :key="cell.date"
            type="button"
            class="s-hm__cell"
            :class="`lv-${cell.level}`"
            :aria-label="`${cell.date}: ${cell.count} 次提交`"
            @mouseenter="hovered = cell"
            @mouseleave="hovered = null"
          />
        </div>
      </div>
    </div>

    <footer class="s-hm__foot">
      <span class="s-hm__status sg-num">
        <template v-if="hovered">
          <strong>{{ hovered.date }}</strong> · {{ hovered.count }} 次组件迭代与提交
        </template>
        <template v-else>近 {{ weeks }} 周设计系统活跃贡献热力图（悬停方格查看）</template>
      </span>
      <div class="s-hm__scale">
        <span>少</span>
        <i v-for="lv in [0, 1, 2, 3, 4]" :key="lv" class="s-hm__dot" :class="`lv-${lv}`" />
        <span>多</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.s-hm {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.s-hm__wrap {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.s-hm__days {
  display: grid;
  grid-template-rows: repeat(7, 15px);
  gap: 4px;
  font-size: 10.5px;
  color: var(--sg-text-tertiary);
  line-height: 15px;
}

.s-hm__cols {
  display: flex;
  gap: 4px;
  flex: 1;
}

.s-hm__col {
  display: grid;
  grid-template-rows: repeat(7, 15px);
  gap: 4px;
  flex: 1;
  min-width: 15px;
}

.s-hm__cell {
  width: 100%;
  height: 15px;
  padding: 0;
  border-radius: 4px;
  border: 1px solid rgba(58, 50, 36, 0.06);
  cursor: pointer;
  transition: transform 160ms var(--sg-ease-spring), border-color 140ms;
}
.s-hm__cell:hover {
  transform: scale(1.22);
  border-color: var(--sg-primary-600);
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

.s-hm__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--sg-text-tertiary);
}
.s-hm__status strong { color: var(--sg-text-primary); }

.s-hm__scale {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
}
.s-hm__dot {
  width: 11px;
  height: 11px;
  border-radius: 3px;
  display: inline-block;
}
</style>

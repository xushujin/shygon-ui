<script setup lang="ts">
import { ref, computed } from 'vue'
import SmSheet from './SmSheet.vue'
import SmButton from './SmButton.vue'
import SmIcon from './SmIcon.vue'
import { useMobileConfig } from '../composables/useMobileConfig'

const open = defineModel<boolean>('open', { default: false })
const range = defineModel<[string, string]>({ default: () => ['2026-12-14', '2026-12-18'] })
const { locale } = useMobileConfig()

const viewYear = ref(2026)
const viewMonth = ref(11) // Dec (0-indexed)
const weeks = computed(() => locale.value.date.weeks)

const draftStart = ref(range.value[0])
const draftEnd = ref(range.value[1])

const fmt = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`

const cells = computed(() => {
  const first = new Date(viewYear.value, viewMonth.value, 1).getDay()
  const total = new Date(viewYear.value, viewMonth.value + 1, 0).getDate()
  const arr: { key: string; day: number | null; str: string }[] = []
  for (let i = 0; i < first; i++) arr.push({ key: `p-${i}`, day: null, str: '' })
  for (let d = 1; d <= total; d++) {
    arr.push({ key: `d-${d}`, day: d, str: fmt(viewYear.value, viewMonth.value, d) })
  }
  return arr
})

const shift = (delta: number) => {
  const dt = new Date(viewYear.value, viewMonth.value + delta, 1)
  viewYear.value = dt.getFullYear()
  viewMonth.value = dt.getMonth()
}

const pickDay = (str: string) => {
  if (!str) return
  if (!draftStart.value || (draftStart.value && draftEnd.value)) {
    draftStart.value = str
    draftEnd.value = ''
  } else if (str < draftStart.value) {
    draftEnd.value = draftStart.value
    draftStart.value = str
  } else {
    draftEnd.value = str
  }
}

const isInRange = (str: string) =>
  !!(draftStart.value && draftEnd.value && str > draftStart.value && str < draftEnd.value)

const confirm = () => {
  if (!draftStart.value) return
  range.value = [draftStart.value, draftEnd.value || draftStart.value]
  open.value = false
}
</script>

<template>
  <SmSheet
    v-model="open"
    title="选择日期区间"
    :subtitle="draftStart ? `${draftStart} 至 ${draftEnd || '请选择结束日'}` : '轻点选择起止日期'"
  >
    <div class="sm-cal__head">
      <button type="button" class="sm-cal__nav" @click="shift(-1)">
        <SmIcon name="chevron-left" :size="16" />
      </button>
      <strong class="sg-num">{{ locale.date.yearMonth(viewYear, viewMonth + 1) }}</strong>
      <button type="button" class="sm-cal__nav" @click="shift(1)">
        <SmIcon name="chevron-right" :size="16" />
      </button>
    </div>

    <div class="sm-cal__weeks">
      <span v-for="w in weeks" :key="w">{{ w }}</span>
    </div>

    <div class="sm-cal__grid">
      <template v-for="c in cells" :key="c.key">
        <span v-if="!c.day" />
        <button
          v-else
          type="button"
          class="sm-cal__day sg-num"
          :class="{
            'is-edge': c.str === draftStart || c.str === draftEnd,
            'is-mid': isInRange(c.str),
          }"
          @click="pickDay(c.str)"
        >
          {{ c.day }}
        </button>
      </template>
    </div>

    <div style="margin-top: 16px">
      <SmButton variant="primary" block :disabled="!draftStart" @click="confirm">
        确认区间
      </SmButton>
    </div>
  </SmSheet>
</template>

<style scoped>
.sm-cal__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 14.5px;
}

.sm-cal__nav {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  cursor: pointer;
}

.sm-cal__weeks,
.sm-cal__grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px 2px;
  text-align: center;
}

.sm-cal__weeks {
  margin-bottom: 8px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--sg-text-tertiary);
}

.sm-cal__day {
  height: 36px;
  border-radius: 11px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 150ms, transform 180ms var(--sg-ease-spring);
}

.sm-cal__day.is-mid {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  border-radius: 6px;
}

.sm-cal__day.is-edge {
  background: var(--sg-primary-gradient);
  color: var(--sg-text-on-primary);
  box-shadow: inset 0 1px 0 var(--sg-rim-primary), var(--sg-shadow-primary);
  transform: scale(1.04);
}
</style>

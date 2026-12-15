<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'
import { useFloating } from '../utils/floating'
import { useShygonConfig } from '../composables/useConfig'

const model = defineModel<string>({ default: '' })
const { locale } = useShygonConfig()

const props = defineProps<{
  label?: string
  placeholder?: string
}>()

const open = ref(false)
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const { floatingStyle } = useFloating(triggerRef, panelRef, open, { placement: 'bottom-start' })

const now = new Date()
const viewYear = ref(now.getFullYear())
const viewMonth = ref(now.getMonth()) // 0-11

const weekHeads = computed(() => locale.value.date.weeks)

const fmt = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`

const todayStr = fmt(now.getFullYear(), now.getMonth(), now.getDate())

const cells = computed(() => {
  const firstDay = new Date(viewYear.value, viewMonth.value, 1).getDay()
  const totalDays = new Date(viewYear.value, viewMonth.value + 1, 0).getDate()
  const list: { key: string; day: number | null; dateStr: string }[] = []
  for (let i = 0; i < firstDay; i++) {
    list.push({ key: `pad-${i}`, day: null, dateStr: '' })
  }
  for (let d = 1; d <= totalDays; d++) {
    list.push({
      key: `d-${d}`,
      day: d,
      dateStr: fmt(viewYear.value, viewMonth.value, d),
    })
  }
  return list
})

const shiftMonth = (delta: number) => {
  const dt = new Date(viewYear.value, viewMonth.value + delta, 1)
  viewYear.value = dt.getFullYear()
  viewMonth.value = dt.getMonth()
}

const selectDate = (dateStr: string) => {
  if (!dateStr) return
  model.value = dateStr
  open.value = false
}

const pickToday = () => {
  viewYear.value = now.getFullYear()
  viewMonth.value = now.getMonth()
  model.value = todayStr
  open.value = false
}

const onDocClick = (e: MouseEvent) => {
  const t = e.target as Node
  if (
    open.value &&
    rootRef.value &&
    !rootRef.value.contains(t) &&
    !panelRef.value?.contains(t)
  ) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('click', onDocClick))
onUnmounted(() => document.removeEventListener('click', onDocClick))
</script>

<template>
  <div ref="rootRef" class="s-dp">
    <label v-if="label" class="s-dp__label">{{ label }}</label>
    <button
      ref="triggerRef"
      type="button"
      class="s-dp__trigger sg-focusable"
      :class="{ 'is-open': open }"
      @click="open = !open"
    >
      <SIcon name="calendar" :size="16" class="s-dp__icon" />
      <span v-if="model" class="s-dp__val sg-num">{{ model }}</span>
      <span v-else class="s-dp__placeholder">{{ props.placeholder ?? locale.date.placeholder }}</span>
    </button>

    <Teleport to="body">
      <Transition name="sg-modal">
        <div v-if="open" ref="panelRef" class="s-dp__panel" :style="floatingStyle">
          <header class="s-dp__head">
            <button type="button" class="s-dp__nav" aria-label="上个月" @click="shiftMonth(-1)">
              <SIcon name="chevron-left" :size="15" />
            </button>
            <strong class="sg-num">{{ locale.date.yearMonth(viewYear, viewMonth + 1) }}</strong>
            <button type="button" class="s-dp__nav" aria-label="下个月" @click="shiftMonth(1)">
              <SIcon name="chevron-right" :size="15" />
            </button>
          </header>

          <div class="s-dp__weeks">
            <span v-for="w in weekHeads" :key="w">{{ w }}</span>
          </div>

          <div class="s-dp__grid">
            <template v-for="c in cells" :key="c.key">
              <span v-if="!c.day" />
              <button
                v-else
                type="button"
                class="s-dp__day sg-num"
                :class="{
                  'is-today': c.dateStr === todayStr,
                  'is-selected': c.dateStr === model,
                }"
                @click="selectDate(c.dateStr)"
              >
                {{ c.day }}
              </button>
            </template>
          </div>

          <footer class="s-dp__foot">
            <button type="button" class="s-dp__act" @click="pickToday">{{ locale.common.today }}</button>
            <button type="button" class="s-dp__act is-muted" @click="(model = ''), (open = false)">
              {{ locale.common.clear }}
            </button>
          </footer>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.s-dp {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.s-dp__label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}

.s-dp__trigger {
  height: 40px;
  padding: 0 12px;
  border-radius: var(--sg-radius-md);
  border: 1px solid var(--sg-border-default);
  background: var(--sg-bg-elevated);
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  font-family: var(--sg-font-sans);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: border-color 160ms, box-shadow 160ms;
}
.s-dp__trigger.is-open {
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3.5px var(--sg-primary-ring);
}
.s-dp__icon { color: var(--sg-primary-500); }
.s-dp__val { font-size: 13.5px; color: var(--sg-text-primary); }
.s-dp__placeholder { font-size: 13.5px; color: var(--sg-text-disabled); }

.s-dp__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: var(--sg-z-dropdown);
  width: 288px;
  padding: 14px;
  border-radius: var(--sg-radius-xl);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
}

.s-dp__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 13.5px;
}

.s-dp__nav {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.s-dp__nav:hover { background: var(--sg-primary-soft); color: var(--sg-primary-600); }

.s-dp__weeks,
.s-dp__grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 3px;
  text-align: center;
}

.s-dp__weeks {
  margin-bottom: 6px;
  font-size: 11px;
  font-weight: 600;
  color: var(--sg-text-tertiary);
}

.s-dp__day {
  height: 32px;
  border-radius: 9px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  font-weight: 550;
  cursor: pointer;
  transition: background-color 140ms, transform 160ms var(--sg-ease-spring);
}
.s-dp__day:hover { background: var(--sg-bg-subtle); }
.s-dp__day.is-today {
  border-color: var(--sg-primary-400);
  color: var(--sg-primary-600);
  font-weight: 700;
}
.s-dp__day.is-selected {
  background: var(--sg-primary-gradient);
  color: var(--sg-text-on-primary);
  border-color: transparent;
  box-shadow: var(--sg-shadow-primary);
  transform: scale(1.04);
}

.s-dp__foot {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--sg-border-subtle);
}

.s-dp__act {
  border: none;
  background: transparent;
  font-size: 12px;
  font-weight: 650;
  color: var(--sg-primary-600);
  cursor: pointer;
}
.s-dp__act.is-muted { color: var(--sg-text-tertiary); }
</style>

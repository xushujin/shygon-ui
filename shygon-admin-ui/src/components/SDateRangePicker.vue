<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'
import { useFloating } from '../utils/floating'
import { useShygonConfig } from '../composables/useConfig'

const model = defineModel<[string, string]>({ default: () => ['', ''] })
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
const leftYear = ref(now.getFullYear())
const leftMonth = ref(now.getMonth())

const rightYear = computed(() => (leftMonth.value === 11 ? leftYear.value + 1 : leftYear.value))
const rightMonth = computed(() => (leftMonth.value + 1) % 12)

const draftStart = ref(model.value[0] || '')
const draftEnd = ref(model.value[1] || '')
const hoverDate = ref('')

const fmt = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`

const buildMonth = (y: number, m: number) => {
  const first = new Date(y, m, 1).getDay()
  const total = new Date(y, m + 1, 0).getDate()
  const list: { key: string; day: number | null; str: string }[] = []
  for (let i = 0; i < first; i++) list.push({ key: `p-${y}-${m}-${i}`, day: null, str: '' })
  for (let d = 1; d <= total; d++) {
    list.push({ key: `d-${y}-${m}-${d}`, day: d, str: fmt(y, m, d) })
  }
  return list
}

const leftCells = computed(() => buildMonth(leftYear.value, leftMonth.value))
const rightCells = computed(() => buildMonth(rightYear.value, rightMonth.value))

const shift = (delta: number) => {
  const dt = new Date(leftYear.value, leftMonth.value + delta, 1)
  leftYear.value = dt.getFullYear()
  leftMonth.value = dt.getMonth()
}

const pick = (str: string) => {
  if (!str) return
  if (!draftStart.value || (draftStart.value && draftEnd.value)) {
    draftStart.value = str
    draftEnd.value = ''
  } else if (str < draftStart.value) {
    draftEnd.value = draftStart.value
    draftStart.value = str
    model.value = [draftStart.value, draftEnd.value]
    open.value = false
  } else {
    draftEnd.value = str
    model.value = [draftStart.value, draftEnd.value]
    open.value = false
  }
}

const effectiveEnd = computed(() => draftEnd.value || hoverDate.value)
const isEdge = (str: string) => str === draftStart.value || str === draftEnd.value
const isInRange = (str: string) => {
  if (!draftStart.value || !effectiveEnd.value) return false
  const [a, b] =
    draftStart.value <= effectiveEnd.value
      ? [draftStart.value, effectiveEnd.value]
      : [effectiveEnd.value, draftStart.value]
  return str > a && str < b
}

const applyPreset = (days: number) => {
  const end = new Date()
  const start = new Date()
  start.setDate(end.getDate() - (days - 1))
  const s = fmt(start.getFullYear(), start.getMonth(), start.getDate())
  const e = fmt(end.getFullYear(), end.getMonth(), end.getDate())
  draftStart.value = s
  draftEnd.value = e
  model.value = [s, e]
  open.value = false
}

const clear = () => {
  draftStart.value = ''
  draftEnd.value = ''
  model.value = ['', '']
  open.value = false
}

const displayText = computed(() =>
  model.value[0] && model.value[1] ? `${model.value[0]} ~ ${model.value[1]}` : '',
)

const onDocClick = (e: MouseEvent) => {
  const t = e.target as Node
  if (open.value && rootRef.value && !rootRef.value.contains(t) && !panelRef.value?.contains(t)) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('click', onDocClick))
onUnmounted(() => document.removeEventListener('click', onDocClick))
</script>

<template>
  <div ref="rootRef" class="s-drp">
    <label v-if="label" class="s-drp__label">{{ label }}</label>
    <button
      ref="triggerRef"
      type="button"
      class="s-drp__trigger sg-focusable"
      :class="{ 'is-open': open }"
      @click="open = !open"
    >
      <SIcon name="calendar" :size="16" class="s-drp__icon" />
      <span v-if="displayText" class="s-drp__val sg-num">{{ displayText }}</span>
      <span v-else class="s-drp__ph">{{ props.placeholder ?? locale.date.placeholder }}</span>
    </button>

    <Teleport to="body">
      <Transition name="sg-modal">
        <div v-if="open" ref="panelRef" class="s-drp__panel" :style="floatingStyle">
          <div class="s-drp__presets">
            <button type="button" @click="applyPreset(7)">近 7 天</button>
            <button type="button" @click="applyPreset(30)">近 30 天</button>
            <button type="button" @click="applyPreset(90)">近 90 天</button>
            <button type="button" class="is-muted" @click="clear">{{ locale.common.clear }}</button>
          </div>

          <div class="s-drp__months">
            <!-- Left Month -->
            <div class="s-drp__cal">
              <header class="s-drp__head">
                <button type="button" class="s-drp__nav" aria-label="上个月" @click="shift(-1)">
                  <SIcon name="chevron-left" :size="14" />
                </button>
                <strong class="sg-num">{{ locale.date.yearMonth(leftYear, leftMonth + 1) }}</strong>
                <span style="width: 26px" />
              </header>
              <div class="s-drp__weeks">
                <span v-for="w in locale.date.weeks" :key="w">{{ w }}</span>
              </div>
              <div class="s-drp__grid" @mouseleave="hoverDate = ''">
                <template v-for="c in leftCells" :key="c.key">
                  <span v-if="!c.day" />
                  <button
                    v-else
                    type="button"
                    class="s-drp__day sg-num"
                    :class="{ 'is-edge': isEdge(c.str), 'is-mid': isInRange(c.str) }"
                    @mouseenter="!draftEnd && (hoverDate = c.str)"
                    @click="pick(c.str)"
                  >
                    {{ c.day }}
                  </button>
                </template>
              </div>
            </div>

            <!-- Right Month -->
            <div class="s-drp__cal">
              <header class="s-drp__head">
                <span style="width: 26px" />
                <strong class="sg-num">{{ locale.date.yearMonth(rightYear, rightMonth + 1) }}</strong>
                <button type="button" class="s-drp__nav" aria-label="下个月" @click="shift(1)">
                  <SIcon name="chevron-right" :size="14" />
                </button>
              </header>
              <div class="s-drp__weeks">
                <span v-for="w in locale.date.weeks" :key="w">{{ w }}</span>
              </div>
              <div class="s-drp__grid" @mouseleave="hoverDate = ''">
                <template v-for="c in rightCells" :key="c.key">
                  <span v-if="!c.day" />
                  <button
                    v-else
                    type="button"
                    class="s-drp__day sg-num"
                    :class="{ 'is-edge': isEdge(c.str), 'is-mid': isInRange(c.str) }"
                    @mouseenter="!draftEnd && (hoverDate = c.str)"
                    @click="pick(c.str)"
                  >
                    {{ c.day }}
                  </button>
                </template>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.s-drp {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.s-drp__label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}
.s-drp__trigger {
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
}
.s-drp__trigger.is-open {
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3.5px var(--sg-primary-ring);
}
.s-drp__icon { color: var(--sg-primary-500); }
.s-drp__val { font-size: 13px; font-weight: 600; color: var(--sg-text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.s-drp__ph { font-size: 13px; color: var(--sg-text-disabled); }

.s-drp__panel {
  display: flex;
  border-radius: var(--sg-radius-xl);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
  overflow: hidden;
  max-width: calc(100vw - 20px);
}

.s-drp__presets {
  width: 96px;
  padding: 12px 8px;
  background: var(--sg-bg-subtle);
  border-right: 1px solid var(--sg-border-subtle);
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.s-drp__presets button {
  padding: 7px 9px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 12px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}
.s-drp__presets button:hover {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
}
.s-drp__presets button.is-muted {
  margin-top: auto;
  color: var(--sg-text-tertiary);
}

.s-drp__months {
  display: grid;
  grid-template-columns: repeat(2, 242px);
  gap: 14px;
  padding: 14px;
}

.s-drp__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 13px;
}
.s-drp__nav {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.s-drp__weeks,
.s-drp__grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
  text-align: center;
}
.s-drp__weeks {
  margin-bottom: 5px;
  font-size: 11px;
  font-weight: 600;
  color: var(--sg-text-tertiary);
}
.s-drp__day {
  height: 30px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 12px;
  font-weight: 550;
  cursor: pointer;
}
.s-drp__day:hover { background: var(--sg-bg-subtle); }
.s-drp__day.is-mid {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  border-radius: 4px;
}
.s-drp__day.is-edge {
  background: var(--sg-primary-gradient);
  color: var(--sg-text-on-primary);
  box-shadow: var(--sg-shadow-primary);
}

@media (max-width: 680px) {
  .s-drp__months {
    grid-template-columns: 242px;
  }
}
</style>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'
import { useFloating } from '../utils/floating'
import { useShygonConfig } from '../composables/useConfig'

const model = defineModel<string>({ default: '09:30' })
const { locale } = useShygonConfig()

withDefaults(
  defineProps<{
    label?: string
    placeholder?: string
  }>(),
  {
    placeholder: '选择时间 (HH:mm)',
  },
)

const open = ref(false)
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const { floatingStyle } = useFloating(triggerRef, panelRef, open, { placement: 'bottom-start' })
const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'))
const minutes = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'))

const currH = () => (model.value ? model.value.split(':')[0] || '09' : '09')
const currM = () => (model.value ? model.value.split(':')[1] || '00' : '00')

const pickHour = (h: string) => {
  model.value = `${h}:${currM()}`
}
const pickMin = (m: string) => {
  model.value = `${currH()}:${m}`
}
const pickNow = () => {
  const d = new Date()
  const h = String(d.getHours()).padStart(2, '0')
  const m = String(Math.floor(d.getMinutes() / 5) * 5).padStart(2, '0')
  model.value = `${h}:${m}`
  open.value = false
}

const onDoc = (e: MouseEvent) => {
  const t = e.target as Node
  if (open.value && rootRef.value && !rootRef.value.contains(t) && !panelRef.value?.contains(t)) {
    open.value = false
  }
}
onMounted(() => document.addEventListener('click', onDoc))
onUnmounted(() => document.removeEventListener('click', onDoc))
</script>

<template>
  <div ref="rootRef" class="s-tp">
    <label v-if="label" class="s-tp__label">{{ label }}</label>
    <button
      ref="triggerRef"
      type="button"
      class="s-tp__trigger sg-focusable"
      :class="{ 'is-open': open }"
      @click="open = !open"
    >
      <SIcon name="clock" :size="16" class="s-tp__icon" />
      <span v-if="model" class="s-tp__val sg-num">{{ model }}</span>
      <span v-else class="s-tp__ph">{{ placeholder }}</span>
    </button>

    <Teleport to="body">
      <Transition name="sg-modal">
        <div v-if="open" ref="panelRef" class="s-tp__panel" :style="floatingStyle">
          <div class="s-tp__cols">
            <div class="s-tp__col">
              <div class="s-tp__col-h">时</div>
              <div class="s-tp__scroll">
                <button
                  v-for="h in hours"
                  :key="h"
                  type="button"
                  class="s-tp__cell sg-num"
                  :class="{ 'is-active': currH() === h }"
                  @click="pickHour(h)"
                >
                  {{ h }}
                </button>
              </div>
            </div>
            <div class="s-tp__col">
              <div class="s-tp__col-h">分</div>
              <div class="s-tp__scroll">
                <button
                  v-for="m in minutes"
                  :key="m"
                  type="button"
                  class="s-tp__cell sg-num"
                  :class="{ 'is-active': currM() === m }"
                  @click="pickMin(m)"
                >
                  {{ m }}
                </button>
              </div>
            </div>
          </div>
          <footer class="s-tp__foot">
            <button type="button" class="s-tp__act" @click="pickNow">{{ locale.common.now }}</button>
            <button type="button" class="s-tp__ok" @click="open = false">{{ locale.common.ok }}</button>
          </footer>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.s-tp {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.s-tp__label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}
.s-tp__trigger {
  height: 40px;
  padding: 0 12px;
  border-radius: var(--sg-radius-md);
  border: 1px solid var(--sg-border-default);
  background: var(--sg-bg-elevated);
  display: flex;
  align-items: center;
  gap: 9px;
  font-family: var(--sg-font-sans);
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: border-color 160ms, box-shadow 160ms;
}
.s-tp__trigger.is-open {
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3.5px var(--sg-primary-ring);
}
.s-tp__icon { color: var(--sg-primary-500); }
.s-tp__val { font-size: 13.5px; font-weight: 600; color: var(--sg-text-primary); }
.s-tp__ph { font-size: 13.5px; color: var(--sg-text-disabled); }

.s-tp__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: var(--sg-z-dropdown);
  width: 210px;
  border-radius: var(--sg-radius-xl);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
  overflow: hidden;
}

.s-tp__cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.s-tp__col + .s-tp__col {
  border-left: 1px solid var(--sg-border-subtle);
}
.s-tp__col-h {
  padding: 8px 0 6px;
  text-align: center;
  font-size: 11px;
  font-weight: 650;
  color: var(--sg-text-tertiary);
  border-bottom: 1px solid var(--sg-border-subtle);
}
.s-tp__scroll {
  height: 176px;
  overflow-y: auto;
  padding: 5px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.s-tp__cell {
  height: 30px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 550;
  cursor: pointer;
}
.s-tp__cell:hover { background: var(--sg-bg-subtle); }
.s-tp__cell.is-active {
  background: var(--sg-primary-gradient);
  color: var(--sg-text-on-primary);
  font-weight: 700;
}

.s-tp__foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: var(--sg-bg-subtle);
  border-top: 1px solid var(--sg-border-subtle);
}
.s-tp__act {
  border: none;
  background: transparent;
  color: var(--sg-primary-600);
  font-size: 12px;
  font-weight: 650;
  cursor: pointer;
}
.s-tp__ok {
  border: none;
  padding: 4px 11px;
  border-radius: 8px;
  background: var(--sg-primary-500);
  color: var(--sg-text-on-primary);
  font-size: 12px;
  font-weight: 650;
  cursor: pointer;
}
</style>

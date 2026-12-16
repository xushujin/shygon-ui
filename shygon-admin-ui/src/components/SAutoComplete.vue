<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'
import { useFloating } from '../utils/floating'
import { useShygonConfig } from '../composables/useConfig'

export interface AutoCompleteOption {
  value: string
  hint?: string
}

const model = defineModel<string>({ default: '' })
const { locale } = useShygonConfig()

const props = withDefaults(
  defineProps<{
    options: (string | AutoCompleteOption)[]
    label?: string
    placeholder?: string
    disabled?: boolean
  }>(),
  {
    placeholder: '输入关键词自动联想…',
    disabled: false,
  },
)

const emit = defineEmits<{ select: [value: string] }>()

const open = ref(false)
const activeIdx = ref(0)
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)

const { floatingStyle } = useFloating(triggerRef, panelRef, open, {
  placement: 'bottom-start',
  matchWidth: true,
})

const normalized = computed<AutoCompleteOption[]>(() =>
  props.options.map((o) => (typeof o === 'string' ? { value: o } : o)),
)

const matches = computed(() => {
  const q = model.value.trim().toLowerCase()
  if (!q) return normalized.value
  return normalized.value.filter(
    (o) => o.value.toLowerCase().includes(q) || o.hint?.toLowerCase().includes(q),
  )
})

const pick = (val: string) => {
  model.value = val
  open.value = false
  emit('select', val)
}

const onKeyDown = (e: KeyboardEvent) => {
  if (!open.value && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
    open.value = true
    return
  }
  if (!open.value) return
  if (e.key === 'Escape') {
    open.value = false
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIdx.value = (activeIdx.value + 1) % Math.max(matches.value.length, 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIdx.value =
      (activeIdx.value - 1 + Math.max(matches.value.length, 1)) % Math.max(matches.value.length, 1)
  } else if (e.key === 'Enter' && matches.value[activeIdx.value]) {
    e.preventDefault()
    pick(matches.value[activeIdx.value].value)
  }
}

const splitMatch = (text: string) => {
  const q = model.value.trim()
  if (!q) return [{ text, hit: false }]
  const idx = text.toLowerCase().indexOf(q.toLowerCase())
  if (idx < 0) return [{ text, hit: false }]
  return [
    { text: text.slice(0, idx), hit: false },
    { text: text.slice(idx, idx + q.length), hit: true },
    { text: text.slice(idx + q.length), hit: false },
  ].filter((p) => p.text.length > 0)
}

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
  <div ref="rootRef" class="s-ac">
    <label v-if="label" class="s-ac__label">{{ label }}</label>
    <div ref="triggerRef" class="s-ac__box" :class="{ 'is-open': open }">
      <SIcon name="search" :size="15" class="s-ac__icon" />
      <input
        v-model="model"
        type="text"
        role="combobox"
        :aria-expanded="open"
        :placeholder="placeholder"
        :disabled="disabled"
        class="s-ac__input"
        @focus="(open = true), (activeIdx = 0)"
        @input="(open = true), (activeIdx = 0)"
        @keydown="onKeyDown"
      />
      <button
        v-if="model && !disabled"
        type="button"
        class="s-ac__clear"
        aria-label="清空"
        @click="model = ''"
      >
        <SIcon name="x" :size="11" />
      </button>
    </div>

    <Teleport to="body">
      <Transition name="sg-modal">
        <div
          v-if="open"
          ref="panelRef"
          class="s-ac__panel"
          :style="floatingStyle"
          role="listbox"
        >
          <div v-if="!matches.length" class="s-ac__empty">{{ locale.common.noMatch }}</div>
          <button
            v-for="(item, idx) in matches"
            :key="item.value"
            type="button"
            role="option"
            :aria-selected="idx === activeIdx"
            class="s-ac__opt"
            :class="{ 'is-active': idx === activeIdx }"
            @mouseenter="activeIdx = idx"
            @click="pick(item.value)"
          >
            <span class="s-ac__val">
              <template v-for="(seg, sIdx) in splitMatch(item.value)" :key="sIdx">
                <mark v-if="seg.hit" class="s-ac__mark">{{ seg.text }}</mark>
                <template v-else>{{ seg.text }}</template>
              </template>
            </span>
            <small v-if="item.hint" class="s-ac__hint">{{ item.hint }}</small>
          </button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.s-ac {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.s-ac__label {
  font-size: 12px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}
.s-ac__box {
  height: 34px;
  padding: 0 10px;
  border-radius: var(--sg-radius-md);
  border: 1px solid var(--sg-border-default);
  background: var(--sg-bg-elevated);
  display: flex;
  align-items: center;
  gap: 7px;
  box-shadow: inset 0 1px 2px rgba(24, 38, 30, 0.04), 0 1px 0 var(--sg-rim-light);
  transition: border-color 160ms, box-shadow 160ms;
}
.s-ac__box.is-open {
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3px var(--sg-primary-ring);
}
.s-ac__icon { color: var(--sg-text-tertiary); }
.s-ac__input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
}
.s-ac__input::placeholder { color: var(--sg-text-disabled); }
.s-ac__clear {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: none;
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.s-ac__panel {
  max-height: 210px;
  overflow-y: auto;
  padding: 5px;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.s-ac__opt {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 9px;
  border-radius: 7px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  text-align: left;
  cursor: pointer;
}
.s-ac__opt.is-active {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
}
.s-ac__mark {
  background: transparent;
  color: var(--sg-primary-600);
  font-weight: 750;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.s-ac__hint {
  font-size: 11px;
  color: var(--sg-text-tertiary);
}
.s-ac__empty {
  padding: 14px;
  text-align: center;
  font-size: 12px;
  color: var(--sg-text-tertiary);
}
</style>

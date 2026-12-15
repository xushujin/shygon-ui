<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'
import { useFloating } from '../utils/floating'
import { useShygonConfig } from '../composables/useConfig'

export interface SelectOption {
  label: string
  value: string
  hint?: string
  disabled?: boolean
}

const model = defineModel<string | string[]>({ required: true })
const { locale } = useShygonConfig()

const props = withDefaults(
  defineProps<{
    options: SelectOption[]
    label?: string
    placeholder?: string
    searchable?: boolean
    multiple?: boolean
    disabled?: boolean
  }>(),
  {
    placeholder: '请选择…',
    searchable: false,
    multiple: false,
    disabled: false,
  },
)

const open = ref(false)
const search = ref('')
const highlightIdx = ref(0)
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)

const { floatingStyle } = useFloating(triggerRef, panelRef, open, {
  placement: 'bottom-start',
  matchWidth: true,
})

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return props.options
  return props.options.filter(
    (o) =>
      o.label.toLowerCase().includes(q) ||
      (o.hint && o.hint.toLowerCase().includes(q)),
  )
})

const isSelected = (val: string) => {
  if (Array.isArray(model.value)) return model.value.includes(val)
  return model.value === val
}

const selectedOptions = computed(() => {
  if (Array.isArray(model.value)) {
    return props.options.filter((o) => (model.value as string[]).includes(o.value))
  }
  const found = props.options.find((o) => o.value === model.value)
  return found ? [found] : []
})

const pick = (opt: SelectOption) => {
  if (opt.disabled) return
  if (props.multiple || Array.isArray(model.value)) {
    const arr = Array.isArray(model.value) ? [...model.value] : []
    const idx = arr.indexOf(opt.value)
    if (idx >= 0) arr.splice(idx, 1)
    else arr.push(opt.value)
    model.value = arr
  } else {
    model.value = opt.value
    open.value = false
    search.value = ''
  }
}

const removeTag = (val: string) => {
  if (!Array.isArray(model.value)) return
  model.value = model.value.filter((v) => v !== val)
}

const onKeyDown = (e: KeyboardEvent) => {
  if (!open.value) {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      open.value = true
      highlightIdx.value = 0
    }
    return
  }
  if (e.key === 'Escape') {
    open.value = false
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    highlightIdx.value = (highlightIdx.value + 1) % Math.max(filtered.value.length, 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    highlightIdx.value =
      (highlightIdx.value - 1 + Math.max(filtered.value.length, 1)) %
      Math.max(filtered.value.length, 1)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const target = filtered.value[highlightIdx.value]
    if (target) pick(target)
  }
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
  <div ref="rootRef" class="s-sel">
    <label v-if="label" class="s-sel__label">{{ label }}</label>
    <button
      ref="triggerRef"
      type="button"
      role="combobox"
      :aria-expanded="open"
      class="s-sel__trigger sg-focusable"
      :class="{ 'is-open': open, 'is-disabled': disabled }"
      :disabled="disabled"
      @click="open = !open"
      @keydown="onKeyDown"
    >
      <div class="s-sel__value">
        <template v-if="multiple && Array.isArray(model) && selectedOptions.length">
          <span v-for="item in selectedOptions" :key="item.value" class="s-sel__chip">
            {{ item.label }}
            <i class="s-sel__chip-x" @click.stop="removeTag(item.value)">
              <SIcon name="x" :size="10" />
            </i>
          </span>
        </template>
        <span v-else-if="selectedOptions.length" class="s-sel__text">
          {{ selectedOptions[0].label }}
        </span>
        <span v-else class="s-sel__placeholder">{{ placeholder }}</span>
      </div>
      <SIcon name="chevron-down" :size="16" class="s-sel__arrow" :class="{ 'is-open': open }" />
    </button>

    <Teleport to="body">
      <Transition name="sg-modal">
        <div
          v-if="open"
          ref="panelRef"
          class="s-sel__panel"
          :style="floatingStyle"
          role="listbox"
        >
          <div v-if="searchable" class="s-sel__search">
            <SIcon name="search" :size="14" />
            <input
              v-model="search"
              type="text"
              :placeholder="locale.common.search"
              @keydown="onKeyDown"
            />
          </div>
          <div class="s-sel__list">
            <div v-if="!filtered.length" class="s-sel__empty">{{ locale.common.noMatch }}</div>
            <button
              v-for="(opt, idx) in filtered"
              :key="opt.value"
              type="button"
              role="option"
              :aria-selected="isSelected(opt.value)"
              class="s-sel__opt"
              :class="{
                'is-selected': isSelected(opt.value),
                'is-highlighted': idx === highlightIdx,
                'is-disabled': opt.disabled,
              }"
              @mouseenter="highlightIdx = idx"
              @click="pick(opt)"
            >
              <div class="s-sel__opt-text">
                <span>{{ opt.label }}</span>
                <small v-if="opt.hint">{{ opt.hint }}</small>
              </div>
              <SIcon v-if="isSelected(opt.value)" name="check" :size="15" class="s-sel__check" />
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.s-sel {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.s-sel__label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}

.s-sel__trigger {
  min-height: 40px;
  padding: 5px 12px;
  border-radius: var(--sg-radius-md);
  border: 1px solid var(--sg-border-default);
  background: var(--sg-bg-elevated);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
  font-family: var(--sg-font-sans);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: border-color 160ms, box-shadow 160ms;
}

.s-sel__trigger.is-open {
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3.5px var(--sg-primary-ring);
}

.s-sel__value {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  align-items: center;
  flex: 1;
  text-align: left;
}

.s-sel__text {
  font-size: 13.5px;
  color: var(--sg-text-primary);
}
.s-sel__placeholder {
  font-size: 13.5px;
  color: var(--sg-text-disabled);
}

.s-sel__chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 7px;
  border-radius: 7px;
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  font-size: 12px;
  font-weight: 600;
}
.s-sel__chip-x {
  display: inline-flex;
  cursor: pointer;
  opacity: 0.7;
}
.s-sel__chip-x:hover { opacity: 1; }

.s-sel__arrow {
  color: var(--sg-text-tertiary);
  transition: transform 220ms var(--sg-ease-spring);
}
.s-sel__arrow.is-open {
  transform: rotate(180deg);
  color: var(--sg-primary-500);
}

.s-sel__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: var(--sg-z-dropdown);
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
  overflow: hidden;
}

.s-sel__search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  border-bottom: 1px solid var(--sg-border-subtle);
  color: var(--sg-text-tertiary);
}
.s-sel__search input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 13px;
  color: var(--sg-text-primary);
}

.s-sel__list {
  max-height: 220px;
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.s-sel__opt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 8px 10px;
  border-radius: 9px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  text-align: left;
  cursor: pointer;
  transition: background-color 140ms;
}
.s-sel__opt:hover:not(.is-disabled),
.s-sel__opt.is-highlighted:not(.is-disabled):not(.is-selected) { background: var(--sg-bg-subtle); }
.s-sel__opt.is-selected {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  font-weight: 600;
}
.s-sel__opt.is-disabled { opacity: 0.45; cursor: not-allowed; }

.s-sel__opt-text {
  display: flex;
  flex-direction: column;
}
.s-sel__opt-text span { font-size: 13px; }
.s-sel__opt-text small { font-size: 11px; color: var(--sg-text-tertiary); }
.s-sel__check { color: var(--sg-primary-500); }
.s-sel__empty { padding: 18px; text-align: center; font-size: 12.5px; color: var(--sg-text-tertiary); }
</style>

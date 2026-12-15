<script setup lang="ts">
import { ref } from 'vue'
import SIcon, { type IconName } from './SIcon.vue'

const model = defineModel<string>({ default: '' })

withDefaults(
  defineProps<{
    label?: string
    placeholder?: string
    hint?: string
    error?: string
    icon?: IconName
    clearable?: boolean
    disabled?: boolean
    type?: string
    size?: 'sm' | 'md'
  }>(),
  {
    type: 'text',
    clearable: false,
    disabled: false,
    size: 'md',
  },
)

const focused = ref(false)
</script>

<template>
  <div class="s-field" :class="{ 'has-error': !!error }">
    <label v-if="label" class="s-field__label">{{ label }}</label>
    <div
      class="s-input-box"
      :class="[`s-input-box--${size}`, { 'is-focused': focused, 'is-disabled': disabled }]"
    >
      <SIcon v-if="icon" :name="icon" :size="16" class="s-input-box__icon" />
      <input
        v-model="model"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        class="s-input-box__native"
        @focus="focused = true"
        @blur="focused = false"
      />
      <button
        v-if="clearable && model && !disabled"
        type="button"
        class="s-input-box__clear"
        aria-label="清空"
        @click="model = ''"
      >
        <SIcon name="x" :size="13" />
      </button>
      <slot name="suffix" />
    </div>
    <p v-if="error" class="s-field__error">{{ error }}</p>
    <p v-else-if="hint" class="s-field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.s-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.s-field__label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}

.s-input-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  border-radius: var(--sg-radius-md);
  padding: 0 12px;
  box-shadow:
    inset 0 1px 2px rgba(45, 39, 27, 0.04),
    0 1px 0 var(--sg-rim-light);
  transition:
    border-color var(--sg-duration-fast) var(--sg-ease-tactile),
    box-shadow var(--sg-duration-fast) var(--sg-ease-tactile),
    background-color var(--sg-duration-fast) var(--sg-ease-tactile);
}

.s-input-box--md { height: 40px; }
.s-input-box--sm { height: 34px; border-radius: var(--sg-radius-sm); }

.s-input-box:hover:not(.is-disabled):not(.is-focused) {
  border-color: var(--sg-border-strong);
}

.s-input-box.is-focused {
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3.5px var(--sg-primary-ring);
}

.s-field.has-error .s-input-box {
  border-color: var(--sg-clay-500);
  animation: sg-shake 320ms var(--sg-ease-tactile);
}
.s-field.has-error .s-input-box.is-focused {
  box-shadow: 0 0 0 3.5px rgba(194, 101, 74, 0.22);
}

.s-input-box.is-disabled {
  opacity: 0.56;
  background: var(--sg-bg-subtle);
}

.s-input-box__icon {
  color: var(--sg-text-tertiary);
  transition: color var(--sg-duration-fast);
}
.s-input-box.is-focused .s-input-box__icon {
  color: var(--sg-primary-500);
}

.s-input-box__native {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 13.5px;
}

.s-input-box__native::placeholder {
  color: var(--sg-text-disabled);
}

.s-input-box__clear {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: none;
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 140ms, transform 140ms;
}
.s-input-box__clear:hover {
  background: var(--sg-bg-inset);
  transform: scale(1.06);
}

.s-field__hint {
  margin: 0;
  font-size: 12px;
  color: var(--sg-text-tertiary);
}

.s-field__error {
  margin: 0;
  font-size: 12px;
  font-weight: 500;
  color: var(--sg-clay-500);
}
</style>

<script setup lang="ts">
import { ref } from 'vue'

const model = defineModel<string>({ default: '' })

withDefaults(
  defineProps<{
    label?: string
    placeholder?: string
    rows?: number
    maxlength?: number
    showCount?: boolean
    error?: string
    disabled?: boolean
  }>(),
  {
    rows: 3,
    showCount: false,
    disabled: false,
  },
)

const focused = ref(false)
</script>

<template>
  <div class="s-ta" :class="{ 'has-error': !!error }">
    <label v-if="label" class="s-ta__label">{{ label }}</label>
    <div class="s-ta__box" :class="{ 'is-focused': focused, 'is-disabled': disabled }">
      <textarea
        v-model="model"
        :rows="rows"
        :maxlength="maxlength"
        :placeholder="placeholder"
        :disabled="disabled"
        class="s-ta__native"
        @focus="focused = true"
        @blur="focused = false"
      />
      <span v-if="showCount" class="s-ta__count sg-num">
        {{ model.length }}<template v-if="maxlength"> / {{ maxlength }}</template>
      </span>
    </div>
    <p v-if="error" class="s-ta__error">{{ error }}</p>
  </div>
</template>

<style scoped>
.s-ta {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.s-ta__label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}
.s-ta__box {
  position: relative;
  border-radius: var(--sg-radius-md);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  padding: 10px 12px 22px;
  box-shadow: inset 0 1px 2px rgba(45, 39, 27, 0.04);
  transition: border-color 160ms, box-shadow 160ms;
}
.s-ta__box.is-focused {
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3.5px var(--sg-primary-ring);
}
.s-ta.has-error .s-ta__box {
  border-color: var(--sg-clay-500);
  animation: sg-shake 320ms var(--sg-ease-tactile);
}
.s-ta__native {
  width: 100%;
  border: none;
  outline: none;
  resize: vertical;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 13.5px;
  line-height: 1.55;
}
.s-ta__native::placeholder {
  color: var(--sg-text-disabled);
}
.s-ta__count {
  position: absolute;
  right: 11px;
  bottom: 6px;
  font-size: 11px;
  color: var(--sg-text-tertiary);
}
.s-ta__error {
  margin: 0;
  font-size: 12px;
  color: var(--sg-clay-500);
}
</style>

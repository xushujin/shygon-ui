<script setup lang="ts">
import { ref } from 'vue'
import SmIcon from './SmIcon.vue'

const model = defineModel<string>({ default: '' })

withDefaults(
  defineProps<{
    label?: string
    placeholder?: string
    clearable?: boolean
    error?: string
    maxlength?: number
  }>(),
  {
    clearable: true,
  },
)

const focused = ref(false)
</script>

<template>
  <div class="sm-field" :class="{ 'has-error': !!error }">
    <div v-if="label || maxlength" class="sm-field__top">
      <label v-if="label">{{ label }}</label>
      <span v-if="maxlength" class="sm-field__cnt sg-num">{{ model.length }}/{{ maxlength }}</span>
    </div>
    <div class="sm-field__box" :class="{ 'is-focused': focused }">
      <input
        v-model="model"
        type="text"
        :placeholder="placeholder"
        :maxlength="maxlength"
        @focus="focused = true"
        @blur="focused = false"
      />
      <button
        v-if="clearable && model"
        type="button"
        class="sm-field__clear"
        aria-label="清除"
        @click="model = ''"
      >
        <SmIcon name="x" :size="12" />
      </button>
    </div>
    <p v-if="error" class="sm-field__err">{{ error }}</p>
  </div>
</template>

<style scoped>
.sm-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.sm-field__top {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}
.sm-field__cnt { color: var(--sg-text-tertiary); font-weight: 500; }

.sm-field__box {
  height: 44px;
  padding: 0 13px;
  border-radius: 14px;
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow:
    inset 0 1.5px 3px rgba(45, 39, 27, 0.055),
    0 1px 0 var(--sg-rim-light);
  transition: border-color 160ms, box-shadow 160ms;
}
.sm-field__box.is-focused {
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3px var(--sg-primary-ring);
}
.sm-field.has-error .sm-field__box {
  border-color: var(--sg-clay-500);
  animation: sg-shake 320ms var(--sg-ease-tactile);
}
.sm-field__box input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-family: var(--sg-font-sans);
  font-size: 14px;
  color: var(--sg-text-primary);
}
.sm-field__box input::placeholder { color: var(--sg-text-disabled); }

.sm-field__clear {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: none;
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.sm-field__err {
  margin: 0;
  font-size: 11.5px;
  color: var(--sg-clay-500);
}
</style>

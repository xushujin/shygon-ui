<script setup lang="ts">
export interface RadioOption {
  label: string
  value: string
  description?: string
  disabled?: boolean
}

const model = defineModel<string>({ required: true })

withDefaults(
  defineProps<{
    options: RadioOption[]
    variant?: 'default' | 'card'
    direction?: 'row' | 'column'
  }>(),
  {
    variant: 'default',
    direction: 'row',
  },
)
</script>

<template>
  <div class="s-radio-group" :class="[`is-${direction}`, `is-${variant}`]" role="radiogroup">
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      role="radio"
      :aria-checked="model === opt.value"
      :disabled="opt.disabled"
      class="s-radio sg-focusable"
      :class="{ 'is-checked': model === opt.value }"
      @click="!opt.disabled && (model = opt.value)"
    >
      <span class="s-radio__dot"><i /></span>
      <span class="s-radio__content">
        <strong class="s-radio__label">{{ opt.label }}</strong>
        <small v-if="opt.description" class="s-radio__desc">{{ opt.description }}</small>
      </span>
    </button>
  </div>
</template>

<style scoped>
.s-radio-group {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 18px;
}
.s-radio-group.is-column {
  flex-direction: column;
  gap: 10px;
}

.s-radio {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 0;
  border: none;
  background: transparent;
  font-family: var(--sg-font-sans);
  text-align: left;
  cursor: pointer;
  color: var(--sg-text-primary);
}
.s-radio:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.s-radio-group.is-card .s-radio {
  padding: 12px 14px;
  border-radius: var(--sg-radius-md);
  background: var(--sg-bg-subtle);
  border: 1.5px solid transparent;
  transition: background-color 160ms, border-color 160ms, box-shadow 160ms;
}
.s-radio-group.is-card .s-radio.is-checked {
  background: var(--sg-bg-elevated);
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3px var(--sg-primary-ring);
}

.s-radio__dot {
  width: 19px;
  height: 19px;
  border-radius: 50%;
  border: 1.5px solid var(--sg-border-strong);
  background: var(--sg-bg-elevated);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: border-color 180ms;
}

.s-radio__dot i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--sg-primary-500);
  transform: scale(0);
  transition: transform 260ms var(--sg-ease-spring);
}

.s-radio.is-checked .s-radio__dot {
  border-color: var(--sg-primary-500);
}
.s-radio.is-checked .s-radio__dot i {
  transform: scale(1);
}

.s-radio__content {
  display: flex;
  flex-direction: column;
}
.s-radio__label {
  font-size: 13.5px;
  font-weight: 550;
}
.s-radio__desc {
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}
</style>

<script setup lang="ts">
const model = defineModel<boolean>({ default: false })

withDefaults(
  defineProps<{
    label?: string
    description?: string
    disabled?: boolean
    size?: 'sm' | 'md'
  }>(),
  {
    disabled: false,
    size: 'md',
  },
)

const toggle = (disabled: boolean) => {
  if (disabled) return
  model.value = !model.value
}
</script>

<template>
  <label class="s-switch-wrap" :class="{ 'is-disabled': disabled }">
    <button
      type="button"
      role="switch"
      :aria-checked="model"
      :disabled="disabled"
      class="s-switch sg-focusable"
      :class="[`s-switch--${size}`, { 'is-checked': model }]"
      @click="toggle(disabled)"
    >
      <span class="s-switch__thumb" />
    </button>
    <span v-if="label || description" class="s-switch__text">
      <span v-if="label" class="s-switch__label">{{ label }}</span>
      <span v-if="description" class="s-switch__desc">{{ description }}</span>
    </span>
  </label>
</template>

<style scoped>
.s-switch-wrap {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  user-select: none;
}
.s-switch-wrap.is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.s-switch {
  position: relative;
  border: none;
  padding: 2.5px;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-bg-inset);
  box-shadow: var(--sg-shadow-inset);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  transition:
    background-color var(--sg-duration-normal) var(--sg-ease-tactile),
    box-shadow var(--sg-duration-normal) var(--sg-ease-tactile);
}

.s-switch--md {
  width: 44px;
  height: 25px;
}
.s-switch--sm {
  width: 36px;
  height: 21px;
}

.s-switch.is-checked {
  background: var(--sg-primary-500);
  box-shadow:
    inset 0 1px 2px rgba(18, 37, 25, 0.25),
    0 2px 8px -2px rgba(60, 115, 81, 0.35);
}

.s-switch__thumb {
  height: 20px;
  width: 20px;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-bg-elevated);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    0 1.5px 4px rgba(34, 30, 22, 0.22);
  transition:
    transform 300ms var(--sg-ease-spring),
    width 160ms var(--sg-ease-tactile);
}

.s-switch--sm .s-switch__thumb {
  height: 16px;
  width: 16px;
}

/* Craftsman elastic press stretch */
.s-switch:active:not(:disabled) .s-switch__thumb {
  width: 24px;
}
.s-switch--sm:active:not(:disabled) .s-switch__thumb {
  width: 20px;
}

.s-switch--md.is-checked .s-switch__thumb {
  transform: translateX(19px);
}
.s-switch--md.is-checked:active:not(:disabled) .s-switch__thumb {
  transform: translateX(15px);
}
.s-switch--sm.is-checked .s-switch__thumb {
  transform: translateX(15px);
}
.s-switch--sm.is-checked:active:not(:disabled) .s-switch__thumb {
  transform: translateX(11px);
}

.s-switch__text {
  display: flex;
  flex-direction: column;
}
.s-switch__label {
  font-size: 13.5px;
  font-weight: 550;
  color: var(--sg-text-primary);
  line-height: 1.3;
}
.s-switch__desc {
  font-size: 12px;
  color: var(--sg-text-tertiary);
}
</style>

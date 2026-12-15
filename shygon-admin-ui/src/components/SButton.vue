<script setup lang="ts">
import SIcon, { type IconName } from './SIcon.vue'

withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'soft' | 'ghost' | 'amber' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    icon?: IconName
    iconRight?: IconName
    loading?: boolean
    disabled?: boolean
    pill?: boolean
    block?: boolean
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    variant: 'secondary',
    size: 'md',
    loading: false,
    disabled: false,
    pill: false,
    block: false,
    type: 'button',
  },
)

const emit = defineEmits<{
  click: [e: MouseEvent]
}>()
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="s-btn sg-focusable"
    :class="[
      `s-btn--${variant}`,
      `s-btn--${size}`,
      {
        'is-pill': pill,
        'is-block': block,
        'is-loading': loading,
      },
    ]"
    @click="(e) => emit('click', e)"
  >
    <span v-if="loading" class="s-btn__spinner" aria-hidden="true" />
    <SIcon v-else-if="icon" :name="icon" :size="size === 'sm' ? 14 : size === 'lg' ? 18 : 16" />
    <span v-if="$slots.default" class="s-btn__label">
      <slot />
    </span>
    <SIcon
      v-if="iconRight && !loading"
      :name="iconRight"
      :size="size === 'sm' ? 14 : size === 'lg' ? 18 : 16"
      class="s-btn__right-icon"
    />
  </button>
</template>

<style scoped>
.s-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  font-family: var(--sg-font-sans);
  font-weight: 600;
  letter-spacing: -0.005em;
  border-radius: var(--sg-radius-md);
  border: 1px solid transparent;
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
  transition:
    transform var(--sg-duration-instant) var(--sg-ease-tactile),
    background-color var(--sg-duration-fast) var(--sg-ease-tactile),
    box-shadow var(--sg-duration-fast) var(--sg-ease-tactile),
    border-color var(--sg-duration-fast) var(--sg-ease-tactile),
    color var(--sg-duration-fast) var(--sg-ease-tactile);
}

.s-btn:active:not(:disabled) {
  transform: translateY(1px) scale(0.98);
}

.s-btn:disabled {
  opacity: 0.52;
  cursor: not-allowed;
}

.s-btn.is-pill {
  border-radius: var(--sg-radius-pill);
}

.s-btn.is-block {
  width: 100%;
}

/* Sizes */
.s-btn--sm {
  height: 32px;
  padding: 0 12px;
  font-size: 12.5px;
  border-radius: var(--sg-radius-sm);
}

.s-btn--md {
  height: 38px;
  padding: 0 16px;
  font-size: 13.5px;
}

.s-btn--lg {
  height: 44px;
  padding: 0 22px;
  font-size: 14.5px;
  border-radius: 14px;
}

/* Flat 2.0 Variants */
.s-btn--primary {
  overflow: hidden;
  background: var(--sg-primary-gradient);
  color: var(--sg-text-on-primary);
  border-color: rgba(24, 52, 34, 0.2);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-primary),
    inset 0 -1px 0 var(--sg-rim-bottom),
    var(--sg-shadow-primary);
}
.s-btn--primary::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 20%, rgba(255, 253, 248, 0.24) 48%, transparent 76%);
  transform: translateX(-130%);
  transition: transform 560ms var(--sg-ease-out-expo);
  pointer-events: none;
}
.s-btn--primary:hover:not(:disabled)::after {
  transform: translateX(130%);
}
.s-btn--primary:hover:not(:disabled) {
  background: var(--sg-primary-gradient-hover);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-primary),
    inset 0 -1px 0 var(--sg-rim-bottom),
    var(--sg-shadow-primary-hover);
  transform: translateY(-0.5px);
}

.s-btn--secondary {
  background: var(--sg-bg-elevated);
  color: var(--sg-text-primary);
  border-color: var(--sg-border-default);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-xs);
}
.s-btn--secondary:hover:not(:disabled) {
  background: var(--sg-bg-surface);
  border-color: var(--sg-border-strong);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-sm);
  transform: translateY(-0.5px);
}

.s-btn--soft {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  border-color: transparent;
}
.s-btn--soft:hover:not(:disabled) {
  background: var(--sg-primary-soft-hover);
}

.s-btn--ghost {
  background: transparent;
  color: var(--sg-text-secondary);
}
.s-btn--ghost:hover:not(:disabled) {
  background: var(--sg-bg-subtle);
  color: var(--sg-text-primary);
}

.s-btn--amber {
  background: var(--sg-amber-soft);
  color: var(--sg-amber-600);
  border-color: var(--sg-amber-border);
  box-shadow: inset 0 1px 0 var(--sg-rim-light);
}
.s-btn--amber:hover:not(:disabled) {
  filter: brightness(0.97);
  transform: translateY(-0.5px);
}

.s-btn--danger {
  background: var(--sg-clay-soft);
  color: var(--sg-clay-600);
  border-color: var(--sg-clay-border);
  box-shadow: inset 0 1px 0 var(--sg-rim-light);
}
.s-btn--danger:hover:not(:disabled) {
  background: var(--sg-clay-500);
  color: #fcfbf7;
  border-color: transparent;
}

.s-btn__right-icon {
  transition: transform var(--sg-duration-fast) var(--sg-ease-spring);
}
.s-btn:hover:not(:disabled) .s-btn__right-icon {
  transform: translateX(2px);
}

.s-btn__spinner {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid currentColor;
  border-top-color: transparent;
  animation: sg-spin 650ms linear infinite;
}
</style>

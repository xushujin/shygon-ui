<script setup lang="ts">
import SmIcon, { type MobileIconName } from './SmIcon.vue'

withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'soft' | 'amber' | 'danger' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    icon?: MobileIconName
    pill?: boolean
    block?: boolean
    loading?: boolean
    disabled?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    pill: false,
    block: false,
    loading: false,
    disabled: false,
  },
)

const emit = defineEmits<{ click: [e: MouseEvent] }>()
</script>

<template>
  <button
    type="button"
    :disabled="disabled || loading"
    class="sm-btn"
    :class="[
      `sm-btn--${variant}`,
      `sm-btn--${size}`,
      { 'is-pill': pill, 'is-block': block },
    ]"
    @click="(e) => emit('click', e)"
  >
    <span v-if="loading" class="sm-btn__spin" />
    <SmIcon v-else-if="icon" :name="icon" :size="size === 'sm' ? 15 : 18" />
    <slot />
  </button>
</template>

<style scoped>
.sm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: var(--sg-font-sans);
  font-weight: 650;
  border-radius: 14px;
  border: 1px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    transform 150ms var(--sg-ease-spring),
    box-shadow 180ms var(--sg-ease-tactile),
    background-color 180ms;
}

.sm-btn:active:not(:disabled) {
  transform: scale(0.962) translateY(1px);
}

.sm-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.sm-btn.is-pill { border-radius: var(--sg-radius-pill); }
.sm-btn.is-block { width: 100%; }

/* Mobile ergonomic touch sizes (crisp compact) */
.sm-btn--sm { height: 32px; padding: 0 11px; font-size: 12.5px; border-radius: 9px; }
.sm-btn--md { height: 39px; padding: 0 15px; font-size: 13.5px; border-radius: 11px; }
.sm-btn--lg { height: 44px; padding: 0 18px; font-size: 14.5px; border-radius: 13px; }

.sm-btn--primary {
  background: var(--sg-primary-gradient);
  color: var(--sg-text-on-primary);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-primary),
    inset 0 -1px 0 var(--sg-rim-bottom),
    var(--sg-shadow-primary);
}

.sm-btn--secondary {
  background: var(--sg-elevated-grad);
  color: var(--sg-text-primary);
  border-color: var(--sg-border-default);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    inset 0 -1px 0 rgba(58, 50, 36, 0.05),
    var(--sg-shadow-xs);
}

.sm-btn--soft {
  background: var(--sg-soft-grad);
  color: var(--sg-primary-600);
  border-color: var(--sg-primary-border);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-tint),
    var(--sg-shadow-xs);
}

.sm-btn--amber {
  background: var(--sg-amber-grad);
  color: var(--sg-amber-600);
  border-color: var(--sg-amber-border);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-tint),
    var(--sg-shadow-xs);
}

.sm-btn--danger {
  background: var(--sg-clay-grad);
  color: var(--sg-clay-600);
  border-color: var(--sg-clay-border);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-tint),
    var(--sg-shadow-xs);
}

.sm-btn--ghost {
  background: transparent;
  color: var(--sg-text-secondary);
}
.sm-btn--ghost:active:not(:disabled) {
  background: var(--sg-bg-subtle);
}

.sm-btn__spin {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  border: 2px solid currentColor;
  border-top-color: transparent;
  animation: sg-spin 650ms linear infinite;
}
</style>

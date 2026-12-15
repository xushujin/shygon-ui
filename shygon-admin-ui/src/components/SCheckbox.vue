<script setup lang="ts">
import SIcon from './SIcon.vue'

const model = defineModel<boolean>({ default: false })

withDefaults(
  defineProps<{
    label?: string
    indeterminate?: boolean
    disabled?: boolean
  }>(),
  {
    indeterminate: false,
    disabled: false,
  },
)
</script>

<template>
  <label class="s-cb" :class="{ 'is-disabled': disabled }">
    <button
      type="button"
      role="checkbox"
      :aria-checked="indeterminate ? 'mixed' : model"
      :disabled="disabled"
      class="s-cb__box sg-focusable"
      :class="{ 'is-checked': model || indeterminate }"
      @click="!disabled && (model = !model)"
    >
      <SIcon v-if="indeterminate" name="minus" :size="12" :stroke-width="2.6" />
      <SIcon v-else-if="model" name="check" :size="12" :stroke-width="2.6" />
    </button>
    <span v-if="label || $slots.default" class="s-cb__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<style scoped>
.s-cb {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
}
.s-cb.is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.s-cb__box {
  width: 19px;
  height: 19px;
  padding: 0;
  border-radius: 6px;
  border: 1.5px solid var(--sg-border-strong);
  background: var(--sg-bg-elevated);
  color: var(--sg-text-on-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: inset 0 1px 1px rgba(45, 39, 27, 0.05);
  transition:
    background-color 180ms,
    border-color 180ms,
    transform 240ms var(--sg-ease-spring),
    box-shadow 180ms;
}

.s-cb:hover:not(.is-disabled) .s-cb__box:not(.is-checked) {
  border-color: var(--sg-primary-400);
}

.s-cb__box.is-checked {
  background: var(--sg-primary-gradient);
  border-color: transparent;
  box-shadow:
    inset 0 1px 0 var(--sg-rim-primary),
    var(--sg-shadow-primary);
  transform: scale(1.04);
}
.s-cb__box:active:not(:disabled) {
  transform: scale(0.92);
}

.s-cb__label {
  font-size: 13.5px;
  color: var(--sg-text-primary);
}
</style>

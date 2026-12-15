<script setup lang="ts">
const model = defineModel<boolean>({ default: false })
withDefaults(defineProps<{ disabled?: boolean }>(), { disabled: false })
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="model"
    :disabled="disabled"
    class="sm-switch"
    :class="{ 'is-on': model }"
    @click="!disabled && (model = !model)"
  >
    <span class="sm-switch__thumb" />
  </button>
</template>

<style scoped>
.sm-switch {
  width: 50px;
  height: 30px;
  padding: 3px;
  border: none;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-bg-inset);
  box-shadow: var(--sg-shadow-inset);
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 260ms var(--sg-ease-tactile);
}

.sm-switch.is-on {
  background: var(--sg-primary-500);
}

.sm-switch__thumb {
  width: 24px;
  height: 24px;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-bg-elevated);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    0 2px 5px rgba(30, 26, 18, 0.24);
  transition:
    transform 310ms var(--sg-ease-spring),
    width 160ms var(--sg-ease-tactile);
}

.sm-switch:active:not(:disabled) .sm-switch__thumb {
  width: 29px;
}

.sm-switch.is-on .sm-switch__thumb {
  transform: translateX(20px);
}
.sm-switch.is-on:active:not(:disabled) .sm-switch__thumb {
  transform: translateX(15px);
}
</style>

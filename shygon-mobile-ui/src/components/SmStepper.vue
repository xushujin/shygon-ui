<script setup lang="ts">
import SmIcon from './SmIcon.vue'

const model = defineModel<number>({ default: 1 })
const props = withDefaults(
  defineProps<{
    min?: number
    max?: number
    step?: number
  }>(),
  { min: 0, max: 99, step: 1 },
)

const dec = () => {
  if (model.value - props.step >= props.min) model.value -= props.step
}
const inc = () => {
  if (model.value + props.step <= props.max) model.value += props.step
}
</script>

<template>
  <div class="sm-step">
    <button
      type="button"
      class="sm-step__btn"
      :disabled="model <= min"
      aria-label="减少"
      @click="dec"
    >
      <SmIcon name="minus" :size="15" />
    </button>
    <span class="sm-step__val sg-num">{{ model }}</span>
    <button
      type="button"
      class="sm-step__btn is-plus"
      :disabled="model >= max"
      aria-label="增加"
      @click="inc"
    >
      <SmIcon name="plus" :size="15" />
    </button>
  </div>
</template>

<style scoped>
.sm-step {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px;
  border-radius: 999px;
  background: var(--sg-bg-inset);
  box-shadow: var(--sg-shadow-inset);
}

.sm-step__btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: transform 150ms var(--sg-ease-spring);
}
.sm-step__btn.is-plus {
  background: var(--sg-primary-gradient);
  border-color: transparent;
  color: var(--sg-text-on-primary);
  box-shadow: inset 0 1px 0 var(--sg-rim-primary), var(--sg-shadow-primary);
}
.sm-step__btn:active:not(:disabled) { transform: scale(0.88); }
.sm-step__btn:disabled { opacity: 0.36; cursor: not-allowed; }

.sm-step__val {
  min-width: 28px;
  text-align: center;
  font-size: 14.5px;
  font-weight: 700;
}
</style>

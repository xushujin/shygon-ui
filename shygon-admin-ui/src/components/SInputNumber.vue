<script setup lang="ts">
import SIcon from './SIcon.vue'

const model = defineModel<number>({ default: 0 })

const props = withDefaults(
  defineProps<{
    min?: number
    max?: number
    step?: number
    disabled?: boolean
    suffix?: string
  }>(),
  {
    min: -Infinity,
    max: Infinity,
    step: 1,
    disabled: false,
  },
)

const clamp = (v: number) => Math.min(props.max, Math.max(props.min, v))

const dec = () => {
  if (props.disabled) return
  model.value = clamp(Number((model.value - props.step).toFixed(4)))
}
const inc = () => {
  if (props.disabled) return
  model.value = clamp(Number((model.value + props.step).toFixed(4)))
}
</script>

<template>
  <div class="s-num-box" :class="{ 'is-disabled': disabled }">
    <button
      type="button"
      class="s-num-box__btn"
      :disabled="disabled || model <= min"
      aria-label="减少"
      @click="dec"
    >
      <SIcon name="minus" :size="14" />
    </button>
    <input
      :value="model"
      type="number"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      class="s-num-box__input sg-num"
      @change="
        (e) => {
          const n = Number((e.target as HTMLInputElement).value)
          if (!Number.isNaN(n)) model = clamp(n)
        }
      "
    />
    <span v-if="suffix" class="s-num-box__suffix">{{ suffix }}</span>
    <button
      type="button"
      class="s-num-box__btn"
      :disabled="disabled || model >= max"
      aria-label="增加"
      @click="inc"
    >
      <SIcon name="plus" :size="14" />
    </button>
  </div>
</template>

<style scoped>
.s-num-box {
  display: inline-flex;
  align-items: center;
  height: 38px;
  padding: 3px;
  border-radius: var(--sg-radius-md);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
}
.s-num-box.is-disabled { opacity: 0.5; }

.s-num-box__btn {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: none;
  background: var(--sg-bg-subtle);
  color: var(--sg-text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 140ms, transform 140ms var(--sg-ease-spring);
}
.s-num-box__btn:hover:not(:disabled) {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
}
.s-num-box__btn:active:not(:disabled) {
  transform: scale(0.9);
}
.s-num-box__btn:disabled {
  opacity: 0.36;
  cursor: not-allowed;
}

.s-num-box__input {
  width: 58px;
  border: none;
  outline: none;
  background: transparent;
  text-align: center;
  font-family: var(--sg-font-sans);
  font-size: 13.5px;
  font-weight: 650;
  color: var(--sg-text-primary);
  appearance: textfield;
}
.s-num-box__input::-webkit-inner-spin-button,
.s-num-box__input::-webkit-outer-spin-button {
  -webkit-appearance: none;
}

.s-num-box__suffix {
  font-size: 12px;
  color: var(--sg-text-tertiary);
  margin-right: 6px;
}
</style>

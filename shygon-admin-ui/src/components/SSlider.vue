<script setup lang="ts">
import { computed, ref } from 'vue'

const model = defineModel<number>({ default: 50 })

const props = withDefaults(
  defineProps<{
    min?: number
    max?: number
    step?: number
    label?: string
    unit?: string
    showMarks?: boolean
    disabled?: boolean
  }>(),
  {
    min: 0,
    max: 100,
    step: 1,
    unit: '',
    showMarks: false,
    disabled: false,
  },
)

const active = ref(false)
const pct = computed(() => {
  const span = props.max - props.min || 1
  return Math.min(100, Math.max(0, ((model.value - props.min) / span) * 100))
})
</script>

<template>
  <div class="s-slider" :class="{ 'is-disabled': disabled }">
    <div v-if="label" class="s-slider__head">
      <span class="s-slider__label">{{ label }}</span>
      <strong class="s-slider__val sg-num">{{ model }}{{ unit }}</strong>
    </div>
    <div class="s-slider__track-wrap">
      <div class="s-slider__rail">
        <div class="s-slider__fill" :style="{ width: `${pct}%` }" />
      </div>
      <div class="s-slider__thumb-wrap" :style="{ left: `${pct}%` }">
        <span class="s-slider__bubble sg-num" :class="{ 'is-show': active }">
          {{ model }}{{ unit }}
        </span>
        <span class="s-slider__thumb" :class="{ 'is-active': active }" />
      </div>
      <input
        v-model.number="model"
        type="range"
        :min="min"
        :max="max"
        :step="step"
        :disabled="disabled"
        class="s-slider__native"
        @pointerdown="active = true"
        @pointerup="active = false"
        @pointercancel="active = false"
        @blur="active = false"
      />
    </div>
    <div v-if="showMarks" class="s-slider__marks sg-num">
      <span>{{ min }}{{ unit }}</span>
      <span>{{ Math.round((min + max) / 2) }}{{ unit }}</span>
      <span>{{ max }}{{ unit }}</span>
    </div>
  </div>
</template>

<style scoped>
.s-slider {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.s-slider.is-disabled { opacity: 0.48; pointer-events: none; }

.s-slider__head {
  display: flex;
  justify-content: space-between;
  font-size: 12.5px;
}
.s-slider__label { color: var(--sg-text-secondary); font-weight: 550; }
.s-slider__val { color: var(--sg-primary-600); font-weight: 700; }

.s-slider__track-wrap {
  position: relative;
  height: 24px;
  display: flex;
  align-items: center;
}

.s-slider__rail {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: var(--sg-bg-inset);
  box-shadow: var(--sg-shadow-inset);
  overflow: hidden;
}

.s-slider__fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--sg-primary-500), var(--sg-primary-400));
}

.s-slider__thumb-wrap {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.s-slider__thumb {
  display: block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--sg-bg-elevated);
  border: 2.5px solid var(--sg-primary-500);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    0 2px 6px rgba(45, 39, 27, 0.22);
  transition: transform 200ms var(--sg-ease-spring), box-shadow 180ms;
}

.s-slider__thumb.is-active {
  transform: scale(1.16);
  box-shadow: 0 0 0 5px var(--sg-primary-ring), 0 3px 8px rgba(45, 39, 27, 0.22);
}

.s-slider__bubble {
  position: absolute;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%) translateY(4px) scale(0.9);
  opacity: 0;
  padding: 3px 8px;
  border-radius: 7px;
  background: var(--sg-bg-inverse);
  color: var(--sg-text-on-dark);
  font-size: 11px;
  font-weight: 650;
  white-space: nowrap;
  transition: opacity 160ms, transform 220ms var(--sg-ease-spring);
}
.s-slider__bubble.is-show {
  opacity: 1;
  transform: translateX(-50%) translateY(0) scale(1);
}

.s-slider__native {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.s-slider__marks {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--sg-text-tertiary);
}
</style>

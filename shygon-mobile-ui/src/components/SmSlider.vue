<script setup lang="ts">
import { computed } from 'vue'

const model = defineModel<number>({ default: 60 })
const props = withDefaults(
  defineProps<{ min?: number; max?: number; unit?: string }>(),
  { min: 0, max: 100, unit: '%' },
)
const pct = computed(() =>
  Math.min(100, Math.max(0, ((model.value - props.min) / (props.max - props.min || 1)) * 100)),
)
</script>

<template>
  <div class="sm-sl">
    <div class="sm-sl__track">
      <div class="sm-sl__rail">
        <div class="sm-sl__fill" :style="{ width: `${pct}%` }" />
      </div>
      <span class="sm-sl__thumb" :style="{ left: `${pct}%` }" />
      <input v-model.number="model" type="range" :min="min" :max="max" class="sm-sl__native" />
    </div>
    <span class="sm-sl__val sg-num">{{ model }}{{ unit }}</span>
  </div>
</template>

<style scoped>
.sm-sl {
  display: flex;
  align-items: center;
  gap: 12px;
}
.sm-sl__track {
  position: relative;
  flex: 1;
  height: 30px;
  display: flex;
  align-items: center;
}
.sm-sl__rail {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: var(--sg-bg-inset);
  box-shadow: var(--sg-shadow-inset);
  overflow: hidden;
}
.sm-sl__fill {
  height: 100%;
  background: linear-gradient(90deg, var(--sg-primary-500), var(--sg-primary-400));
}
.sm-sl__thumb {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--sg-elevated-grad);
  border: 2.5px solid var(--sg-primary-500);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    0 3px 8px rgba(34, 30, 22, 0.24);
  pointer-events: none;
}
.sm-sl__native {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  margin: 0;
  cursor: pointer;
}
.sm-sl__val {
  min-width: 38px;
  text-align: right;
  font-size: 13px;
  font-weight: 700;
  color: var(--sg-primary-600);
}
</style>

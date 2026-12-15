<script setup lang="ts">
import SIcon from './SIcon.vue'

export interface StepItem {
  title: string
  description?: string
}

const current = defineModel<number>({ default: 1 })

withDefaults(
  defineProps<{
    steps: StepItem[]
    clickable?: boolean
  }>(),
  {
    clickable: true,
  },
)
</script>

<template>
  <ol class="s-steps">
    <li
      v-for="(step, idx) in steps"
      :key="step.title"
      class="s-step"
      :class="{
        'is-done': idx < current,
        'is-active': idx === current,
        'is-clickable': clickable,
      }"
      @click="clickable && (current = idx)"
    >
      <div class="s-step__top">
        <span class="s-step__num sg-num">
          <SIcon v-if="idx < current" name="check" :size="13" :stroke-width="2.5" />
          <template v-else>{{ idx + 1 }}</template>
        </span>
        <span v-if="idx < steps.length - 1" class="s-step__line" />
      </div>
      <div class="s-step__text">
        <strong>{{ step.title }}</strong>
        <small v-if="step.description">{{ step.description }}</small>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.s-steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 8px;
}

.s-step.is-clickable { cursor: pointer; }

.s-step__top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.s-step__num {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1.5px solid var(--sg-border-strong);
  background: var(--sg-bg-elevated);
  color: var(--sg-text-tertiary);
  font-size: 12.5px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 240ms var(--sg-ease-spring);
}

.s-step.is-done .s-step__num {
  background: var(--sg-primary-soft);
  border-color: var(--sg-primary-400);
  color: var(--sg-primary-600);
}

.s-step.is-active .s-step__num {
  background: var(--sg-primary-gradient);
  border-color: transparent;
  color: var(--sg-text-on-primary);
  box-shadow: 0 0 0 4px var(--sg-primary-ring), var(--sg-shadow-primary);
  transform: scale(1.06);
}

.s-step__line {
  flex: 1;
  height: 2px;
  border-radius: 99px;
  background: var(--sg-border-default);
  transition: background-color 260ms;
}
.s-step.is-done .s-step__line {
  background: var(--sg-primary-400);
}

.s-step__text strong {
  display: block;
  font-size: 13px;
  font-weight: 650;
  color: var(--sg-text-secondary);
}
.s-step.is-active .s-step__text strong,
.s-step.is-done .s-step__text strong {
  color: var(--sg-text-primary);
}
.s-step__text small {
  display: block;
  margin-top: 2px;
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}
</style>

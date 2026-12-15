<script setup lang="ts">
export interface MobileRadioOpt {
  label: string
  value: string
}
const model = defineModel<string>({ required: true })
defineProps<{ options: MobileRadioOpt[] }>()
</script>

<template>
  <div class="sm-rad-group" role="radiogroup">
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      role="radio"
      :aria-checked="model === opt.value"
      class="sm-rad"
      :class="{ 'is-on': model === opt.value }"
      @click="model = opt.value"
    >
      <span class="sm-rad__dot"><i /></span>
      <span>{{ opt.label }}</span>
    </button>
  </div>
</template>

<style scoped>
.sm-rad-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.sm-rad {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 13px;
  border-radius: 13px;
  border: 1.5px solid var(--sg-border-subtle);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: all 180ms var(--sg-ease-tactile);
}
.sm-rad:active { transform: scale(0.96); }
.sm-rad.is-on {
  background: var(--sg-soft-grad);
  border-color: var(--sg-primary-500);
  color: var(--sg-primary-600);
  box-shadow: inset 0 1px 0 var(--sg-rim-tint), 0 0 0 3px var(--sg-primary-ring);
}
.sm-rad__dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1.5px solid var(--sg-border-strong);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sm-rad.is-on .sm-rad__dot { border-color: var(--sg-primary-500); }
.sm-rad__dot i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--sg-primary-500);
  transform: scale(0);
  transition: transform 260ms var(--sg-ease-spring);
}
.sm-rad.is-on .sm-rad__dot i { transform: scale(1); }
</style>

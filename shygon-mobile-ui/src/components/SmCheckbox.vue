<script setup lang="ts">
import SmIcon from './SmIcon.vue'

const model = defineModel<boolean>({ default: false })
withDefaults(defineProps<{ label?: string; round?: boolean }>(), { round: true })
</script>

<template>
  <button type="button" class="sm-cb" @click="model = !model">
    <span class="sm-cb__box" :class="{ 'is-on': model, 'is-round': round }">
      <SmIcon v-if="model" name="check" :size="13" />
    </span>
    <span v-if="label" class="sm-cb__label">{{ label }}</span>
  </button>
</template>

<style scoped>
.sm-cb {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 4px 0;
  border: none;
  background: transparent;
  font-family: var(--sg-font-sans);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.sm-cb__box {
  width: 22px;
  height: 22px;
  border-radius: 7px;
  border: 1.5px solid var(--sg-border-strong);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-on-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1.5px 2px rgba(45, 39, 27, 0.06), 0 1px 0 var(--sg-rim-light);
  transition: all 240ms var(--sg-ease-spring);
}
.sm-cb__box.is-round { border-radius: 50%; }
.sm-cb__box.is-on {
  background: var(--sg-primary-gradient);
  border-color: transparent;
  box-shadow: inset 0 1px 0 var(--sg-rim-primary), var(--sg-shadow-primary);
  transform: scale(1.06);
}
.sm-cb__label {
  font-size: 14px;
  color: var(--sg-text-primary);
}
</style>

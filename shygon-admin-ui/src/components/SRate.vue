<script setup lang="ts">
import { ref, computed } from 'vue'
import SIcon from './SIcon.vue'

const model = defineModel<number>({ default: 4 })

const props = withDefaults(
  defineProps<{
    count?: number
    size?: number
    texts?: string[]
    disabled?: boolean
  }>(),
  {
    count: 5,
    size: 22,
    disabled: false,
  },
)

const hoverVal = ref(0)
const displayVal = computed(() => hoverVal.value || model.value)
const activeText = computed(() => {
  if (!props.texts?.length || displayVal.value <= 0) return ''
  return props.texts[Math.min(displayVal.value - 1, props.texts.length - 1)]
})
</script>

<template>
  <div
    class="s-rate"
    :class="{ 'is-disabled': disabled }"
    role="radiogroup"
    @mouseleave="hoverVal = 0"
  >
    <button
      v-for="i in count"
      :key="i"
      type="button"
      class="s-rate__star"
      :class="{ 'is-active': i <= displayVal }"
      :disabled="disabled"
      :aria-label="`${i} 星`"
      @mouseenter="!disabled && (hoverVal = i)"
      @click="!disabled && (model = i)"
    >
      <SIcon name="star" :size="size" :filled="i <= displayVal" />
    </button>
    <span v-if="activeText" class="s-rate__text">{{ activeText }}</span>
  </div>
</template>

<style scoped>
.s-rate {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.s-rate.is-disabled { opacity: 0.55; }

.s-rate__star {
  padding: 2px;
  border: none;
  background: transparent;
  color: var(--sg-border-strong);
  cursor: pointer;
  display: inline-flex;
  transition: color 160ms, transform 240ms var(--sg-ease-spring);
}
.s-rate__star:hover:not(:disabled) {
  transform: scale(1.22);
}
.s-rate__star:active:not(:disabled) {
  transform: scale(0.92);
}
.s-rate__star.is-active {
  color: var(--sg-amber-500);
}

.s-rate__text {
  margin-left: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-amber-600);
}
</style>

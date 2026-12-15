<script setup lang="ts">
import SmIcon from './SmIcon.vue'

const model = defineModel<number>({ default: 4 })
withDefaults(defineProps<{ count?: number }>(), { count: 5 })
</script>

<template>
  <div class="sm-rate">
    <button
      v-for="i in count"
      :key="i"
      type="button"
      class="sm-rate__star"
      :class="{ 'is-on': i <= model }"
      :aria-label="`${i} 星`"
      @click="model = i"
    >
      <SmIcon name="star" :size="24" :filled="i <= model" />
    </button>
    <span class="sm-rate__num sg-num">{{ model }}.0</span>
  </div>
</template>

<style scoped>
.sm-rate {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.sm-rate__star {
  padding: 2px;
  border: none;
  background: transparent;
  color: var(--sg-border-strong);
  cursor: pointer;
  transition: transform 240ms var(--sg-ease-spring), color 160ms;
}
.sm-rate__star:active { transform: scale(1.25); }
.sm-rate__star.is-on { color: var(--sg-amber-500); }
.sm-rate__num {
  margin-left: 4px;
  font-size: 13px;
  font-weight: 700;
  color: var(--sg-amber-600);
}
</style>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    content?: string | number
    dot?: boolean
    max?: number
    tone?: 'clay' | 'primary' | 'amber'
  }>(),
  {
    dot: false,
    max: 99,
    tone: 'clay',
  },
)

const display = computed(() => {
  if (typeof props.content === 'number' && props.content > props.max) {
    return `${props.max}+`
  }
  return props.content
})
</script>

<template>
  <span class="sm-badge-wrap">
    <slot />
    <span
      v-if="dot || (content !== undefined && content !== '')"
      class="sm-badge sg-num"
      :class="[`sm-badge--${tone}`, { 'is-dot': dot }]"
    >
      <template v-if="!dot">{{ display }}</template>
    </span>
  </span>
</template>

<style scoped>
.sm-badge-wrap {
  position: relative;
  display: inline-flex;
}

.sm-badge {
  position: absolute;
  top: -5px;
  right: -6px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  color: #FCFBF7;
  font-size: 10.5px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--sg-bg-surface);
  box-shadow: 0 2px 6px rgba(34, 30, 22, 0.22);
}

.sm-badge.is-dot {
  min-width: 9px;
  width: 9px;
  height: 9px;
  padding: 0;
  top: -2px;
  right: -2px;
}

.sm-badge--clay { background: var(--sg-clay-500); }
.sm-badge--primary { background: var(--sg-primary-500); }
.sm-badge--amber { background: var(--sg-amber-500); }
</style>

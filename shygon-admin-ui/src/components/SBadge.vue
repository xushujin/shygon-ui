<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'primary' | 'moss' | 'amber' | 'clay' | 'mist' | 'neutral'
    dot?: boolean
    pulse?: boolean
    size?: 'sm' | 'md'
  }>(),
  {
    tone: 'primary',
    dot: false,
    pulse: false,
    size: 'md',
  },
)
</script>

<template>
  <span class="s-badge" :class="[`s-badge--${tone}`, `s-badge--${size}`]">
    <span v-if="dot" class="s-badge__dot" :class="{ 'is-pulse': pulse }" />
    <slot />
  </span>
</template>

<style scoped>
.s-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  border-radius: var(--sg-radius-pill);
  border: 1px solid transparent;
  line-height: 1;
  white-space: nowrap;
}

.s-badge--sm {
  font-size: 11px;
  padding: 4px 8px;
}

.s-badge--md {
  font-size: 12px;
  padding: 5px 10px;
}

.s-badge--primary {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  border-color: var(--sg-primary-border);
}

.s-badge--moss {
  background: var(--sg-moss-soft);
  color: var(--sg-moss-600);
  border-color: var(--sg-moss-border);
}

.s-badge--amber {
  background: var(--sg-amber-soft);
  color: var(--sg-amber-600);
  border-color: var(--sg-amber-border);
}

.s-badge--clay {
  background: var(--sg-clay-soft);
  color: var(--sg-clay-600);
  border-color: var(--sg-clay-border);
}

.s-badge--mist {
  background: var(--sg-mist-soft);
  color: var(--sg-mist-600);
  border-color: var(--sg-mist-border);
}

.s-badge--neutral {
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
  border-color: var(--sg-border-subtle);
}

.s-badge__dot {
  position: relative;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.s-badge__dot.is-pulse::after {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: 50%;
  background: currentColor;
  animation: sg-pulse-soft 1.9s ease-in-out infinite;
}
</style>

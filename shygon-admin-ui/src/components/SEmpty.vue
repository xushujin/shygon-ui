<script setup lang="ts">
import { useShygonConfig } from '../composables/useConfig'

defineProps<{
  title?: string
  description?: string
}>()

const { locale } = useShygonConfig()
</script>

<template>
  <div class="s-empty">
    <svg width="72" height="64" viewBox="0 0 72 64" fill="none" class="s-empty__art" aria-hidden="true">
      <ellipse cx="36" cy="56" rx="24" ry="5" fill="var(--sg-bg-inset)" />
      <rect x="14" y="14" width="44" height="34" rx="10" fill="var(--sg-bg-elevated)" stroke="var(--sg-border-default)" stroke-width="1.5" />
      <path d="M24 26H48" stroke="var(--sg-border-default)" stroke-width="2" stroke-linecap="round" />
      <path d="M24 34H39" stroke="var(--sg-border-subtle)" stroke-width="2" stroke-linecap="round" />
      <circle cx="52" cy="18" r="10" fill="var(--sg-primary-soft)" />
      <path d="M52 12.5C54.6 13.7 56.2 15.8 56.2 18.4C56.2 21 54.4 23 52 23.6C49.6 23 47.8 21 47.8 18.4C47.8 15.8 49.4 13.7 52 12.5Z" stroke="var(--sg-primary-500)" stroke-width="1.5" />
      <path d="M52 15V22" stroke="var(--sg-primary-500)" stroke-width="1.4" stroke-linecap="round" />
    </svg>
    <strong class="s-empty__title">{{ title ?? locale.common.emptyTitle }}</strong>
    <p class="s-empty__desc">{{ description ?? locale.common.emptyDesc }}</p>
    <div v-if="$slots.default" class="s-empty__actions">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.s-empty {
  padding: 28px 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.s-empty__art {
  margin-bottom: 12px;
  animation: sg-float-slow 4s ease-in-out infinite;
}
.s-empty__title {
  font-size: 14.5px;
  font-weight: 650;
  color: var(--sg-text-primary);
}
.s-empty__desc {
  margin: 5px 0 0;
  max-width: 280px;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--sg-text-tertiary);
}
.s-empty__actions {
  margin-top: 14px;
}
</style>

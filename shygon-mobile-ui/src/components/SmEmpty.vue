<script setup lang="ts">
import { useMobileConfig } from '../composables/useMobileConfig'

defineProps<{
  title?: string
  description?: string
}>()

const { locale } = useMobileConfig()
</script>

<template>
  <div class="sm-empty">
    <svg width="64" height="56" viewBox="0 0 72 64" fill="none" aria-hidden="true">
      <ellipse cx="36" cy="56" rx="22" ry="4.5" fill="var(--sg-bg-inset)" />
      <rect x="15" y="14" width="42" height="32" rx="10" fill="var(--sg-bg-elevated)" stroke="var(--sg-border-default)" stroke-width="1.5" />
      <path d="M25 26H47M25 34H38" stroke="var(--sg-border-default)" stroke-width="2" stroke-linecap="round" />
      <circle cx="51" cy="18" r="9.5" fill="var(--sg-primary-soft)" />
      <path d="M51 13C53.4 14 54.8 16 54.8 18.3C54.8 20.6 53.2 22.4 51 23C48.8 22.4 47.2 20.6 47.2 18.3C47.2 16 48.6 14 51 13Z" stroke="var(--sg-primary-500)" stroke-width="1.5" />
    </svg>
    <strong>{{ title ?? locale.common.emptyTitle }}</strong>
    <p>{{ description ?? locale.common.emptyDesc }}</p>
    <div v-if="$slots.default" style="margin-top: 12px">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.sm-empty {
  padding: 22px 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.sm-empty strong {
  margin-top: 8px;
  font-size: 14px;
}
.sm-empty p {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--sg-text-tertiary);
}
</style>

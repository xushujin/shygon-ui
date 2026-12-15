<script setup lang="ts">
import SmIcon, { type MobileIconName } from './SmIcon.vue'

const props = withDefaults(
  defineProps<{
    status?: 'success' | 'warning' | 'danger'
    title: string
    subtitle?: string
  }>(),
  { status: 'success' },
)

const iconFor = (): MobileIconName =>
  props.status === 'danger' ? 'x' : props.status === 'warning' ? 'sparkles' : 'check'
</script>

<template>
  <div class="sm-res">
    <div class="sm-res__halo" :class="`is-${status}`">
      <span class="sm-res__core">
        <SmIcon :name="iconFor()" :size="22" />
      </span>
    </div>
    <h4>{{ title }}</h4>
    <p v-if="subtitle">{{ subtitle }}</p>
    <div v-if="$slots.default" class="sm-res__acts">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.sm-res {
  padding: 18px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.sm-res__halo {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
}
.sm-res__core {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  color: #FCFBF7;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 6px 14px -4px rgba(45, 39, 27, 0.28);
}
.sm-res__halo.is-success { background: var(--sg-moss-soft); border: 1px solid var(--sg-moss-border); }
.sm-res__halo.is-success .sm-res__core { background: linear-gradient(180deg, #6B9B5C 0%, #517C44 100%); }
.sm-res__halo.is-warning { background: var(--sg-amber-soft); border: 1px solid var(--sg-amber-border); }
.sm-res__halo.is-warning .sm-res__core { background: linear-gradient(180deg, #D5944E 0%, #B87735 100%); }
.sm-res__halo.is-danger { background: var(--sg-clay-soft); border: 1px solid var(--sg-clay-border); }
.sm-res__halo.is-danger .sm-res__core { background: linear-gradient(180deg, #D07358 0%, #B3583E 100%); }

.sm-res h4 { margin: 0; font-size: 15.5px; font-weight: 700; }
.sm-res p { margin: 5px 0 0; font-size: 12px; line-height: 1.55; color: var(--sg-text-secondary); }
.sm-res__acts { margin-top: 14px; display: flex; gap: 8px; }
</style>

<script setup lang="ts">
import SIcon, { type IconName } from './SIcon.vue'

const props = withDefaults(
  defineProps<{
    status?: 'success' | 'warning' | 'danger' | 'info'
    title: string
    subtitle?: string
  }>(),
  {
    status: 'success',
  },
)

const iconMap: Record<string, IconName> = {
  success: 'check',
  warning: 'alert',
  danger: 'x',
  info: 'info',
}
</script>

<template>
  <div class="s-res">
    <div class="s-res__halo" :class="`is-${props.status}`">
      <span class="s-res__core">
        <SIcon :name="iconMap[props.status]" :size="24" :stroke-width="2.4" />
      </span>
    </div>
    <h3 class="s-res__title">{{ title }}</h3>
    <p v-if="subtitle" class="s-res__sub">{{ subtitle }}</p>
    <div v-if="$slots.default" class="s-res__acts">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.s-res {
  padding: 24px 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.s-res__halo {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
  animation: sg-scale-in 380ms var(--sg-ease-spring);
}

.s-res__core {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  color: #FCFBF7;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28);
}

.s-res__halo.is-success { background: var(--sg-moss-soft); }
.s-res__halo.is-success .s-res__core { background: var(--sg-moss-500); }

.s-res__halo.is-warning { background: var(--sg-amber-soft); }
.s-res__halo.is-warning .s-res__core { background: var(--sg-amber-500); }

.s-res__halo.is-danger { background: var(--sg-clay-soft); }
.s-res__halo.is-danger .s-res__core { background: var(--sg-clay-500); }

.s-res__halo.is-info { background: var(--sg-mist-soft); }
.s-res__halo.is-info .s-res__core { background: var(--sg-mist-500); }

.s-res__title {
  margin: 0;
  font-size: 16.5px;
  font-weight: 700;
}

.s-res__sub {
  margin: 6px 0 0;
  max-width: 300px;
  font-size: 13px;
  line-height: 1.55;
  color: var(--sg-text-secondary);
}

.s-res__acts {
  margin-top: 16px;
  display: flex;
  gap: 10px;
}
</style>

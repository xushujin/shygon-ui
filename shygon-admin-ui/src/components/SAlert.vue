<script setup lang="ts">
import { ref } from 'vue'
import SIcon, { type IconName } from './SIcon.vue'

const props = withDefaults(
  defineProps<{
    tone?: 'primary' | 'moss' | 'amber' | 'clay' | 'mist'
    title: string
    description?: string
    closable?: boolean
  }>(),
  {
    tone: 'primary',
    closable: false,
  },
)

const emit = defineEmits<{ close: [] }>()
const visible = ref(true)

const iconMap: Record<string, IconName> = {
  primary: 'sparkles',
  moss: 'check-circle',
  amber: 'alert',
  clay: 'alert',
  mist: 'info',
}

const handleClose = () => {
  visible.value = false
  emit('close')
}
</script>

<template>
  <Transition name="sg-fade">
    <div v-if="visible" class="s-alert" :class="`s-alert--${props.tone}`" role="alert">
      <span class="s-alert__icon">
        <SIcon :name="iconMap[props.tone]" :size="18" />
      </span>
      <div class="s-alert__body">
        <strong class="s-alert__title">{{ title }}</strong>
        <p v-if="description || $slots.default" class="s-alert__desc">
          <slot>{{ description }}</slot>
        </p>
      </div>
      <button
        v-if="closable"
        type="button"
        class="s-alert__close"
        aria-label="关闭提示"
        @click="handleClose"
      >
        <SIcon name="x" :size="14" />
      </button>
    </div>
  </Transition>
</template>

<style scoped>
.s-alert {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding: 13px 15px;
  border-radius: var(--sg-radius-lg);
  border: 1px solid transparent;
  box-shadow: inset 0 1px 0 var(--sg-rim-light);
}

.s-alert--primary { background: var(--sg-primary-50); border-color: var(--sg-primary-border); }
.s-alert--primary .s-alert__icon { color: var(--sg-primary-500); }

.s-alert--moss { background: var(--sg-moss-soft); border-color: var(--sg-moss-border); }
.s-alert--moss .s-alert__icon { color: var(--sg-moss-500); }

.s-alert--amber { background: var(--sg-amber-soft); border-color: var(--sg-amber-border); }
.s-alert--amber .s-alert__icon { color: var(--sg-amber-500); }

.s-alert--clay { background: var(--sg-clay-soft); border-color: var(--sg-clay-border); }
.s-alert--clay .s-alert__icon { color: var(--sg-clay-500); }

.s-alert--mist { background: var(--sg-mist-soft); border-color: var(--sg-mist-border); }
.s-alert--mist .s-alert__icon { color: var(--sg-mist-500); }

.s-alert__icon {
  margin-top: 1px;
  flex-shrink: 0;
}

.s-alert__body {
  flex: 1;
  min-width: 0;
}

.s-alert__title {
  display: block;
  font-size: 13.5px;
  font-weight: 650;
  color: var(--sg-text-primary);
  line-height: 1.35;
}

.s-alert__desc {
  margin: 3px 0 0;
  font-size: 12.5px;
  color: var(--sg-text-secondary);
  line-height: 1.55;
}

.s-alert__close {
  border: none;
  background: transparent;
  color: var(--sg-text-tertiary);
  padding: 3px;
  border-radius: 6px;
  cursor: pointer;
}
.s-alert__close:hover {
  background: rgba(0, 0, 0, 0.06);
  color: var(--sg-text-primary);
}
</style>

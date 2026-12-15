<script setup lang="ts">
import { useToast, type ToastTone } from '../composables/useToast'
import SIcon, { type IconName } from './SIcon.vue'

const { toasts, remove } = useToast()

const iconFor = (tone: ToastTone): IconName => {
  switch (tone) {
    case 'success':
      return 'check-circle'
    case 'warning':
      return 'alert'
    case 'danger':
      return 'alert'
    case 'info':
      return 'info'
    default:
      return 'sparkles'
  }
}
</script>

<template>
  <Teleport to="body">
    <div class="s-toast-stack" aria-live="polite">
      <TransitionGroup name="sg-toast">
        <div
          v-for="item in toasts"
          :key="item.id"
          class="s-toast"
          :class="`s-toast--${item.tone}`"
        >
          <span class="s-toast__icon">
            <SIcon :name="iconFor(item.tone)" :size="17" />
          </span>
          <div class="s-toast__content">
            <div class="s-toast__title">{{ item.title }}</div>
            <div v-if="item.description" class="s-toast__desc">{{ item.description }}</div>
          </div>
          <button type="button" class="s-toast__close" aria-label="关闭" @click="remove(item.id)">
            <SIcon name="x" :size="14" />
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.s-toast-stack {
  position: fixed;
  top: 20px;
  right: 22px;
  z-index: var(--sg-z-toast);
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 340px;
  max-width: calc(100vw - 32px);
  pointer-events: none;
}

.s-toast {
  pointer-events: auto;
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding: 13px 14px;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-md);
  overflow: hidden;
}

.s-toast::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  bottom: 10px;
  width: 3px;
  border-radius: 0 4px 4px 0;
  background: var(--sg-primary-500);
}

.s-toast--success::before { background: var(--sg-moss-500); }
.s-toast--warning::before { background: var(--sg-amber-500); }
.s-toast--danger::before { background: var(--sg-clay-500); }
.s-toast--info::before { background: var(--sg-mist-500); }

.s-toast__icon {
  margin-top: 1px;
  color: var(--sg-primary-500);
}
.s-toast--success .s-toast__icon { color: var(--sg-moss-500); }
.s-toast--warning .s-toast__icon { color: var(--sg-amber-500); }
.s-toast--danger .s-toast__icon { color: var(--sg-clay-500); }
.s-toast--info .s-toast__icon { color: var(--sg-mist-500); }

.s-toast__content {
  flex: 1;
  min-width: 0;
}

.s-toast__title {
  font-size: 13.5px;
  font-weight: 650;
  color: var(--sg-text-primary);
  line-height: 1.35;
}

.s-toast__desc {
  margin-top: 2px;
  font-size: 12px;
  color: var(--sg-text-secondary);
  line-height: 1.45;
}

.s-toast__close {
  border: none;
  background: transparent;
  color: var(--sg-text-tertiary);
  padding: 3px;
  border-radius: 6px;
  cursor: pointer;
}
.s-toast__close:hover {
  background: var(--sg-bg-subtle);
  color: var(--sg-text-primary);
}
</style>

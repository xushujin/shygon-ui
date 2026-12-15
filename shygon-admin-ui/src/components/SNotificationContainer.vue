<script setup lang="ts">
import { useNotification, type NotificationTone } from '../composables/useNotification'
import SIcon, { type IconName } from './SIcon.vue'

const { items, close } = useNotification()

const iconFor = (tone: NotificationTone): IconName => {
  if (tone === 'success') return 'check-circle'
  if (tone === 'warning' || tone === 'danger') return 'alert'
  return 'sparkles'
}

const runAction = (id: number, fn?: () => void) => {
  fn?.()
  close(id)
}
</script>

<template>
  <Teleport to="body">
    <div class="s-noti-stack" aria-live="polite">
      <TransitionGroup name="sg-toast">
        <article
          v-for="item in items"
          :key="item.id"
          class="s-noti"
          :class="`s-noti--${item.tone}`"
        >
          <span class="s-noti__badge">
            <SIcon :name="iconFor(item.tone)" :size="18" />
          </span>
          <div class="s-noti__body">
            <div class="s-noti__head">
              <strong>{{ item.title }}</strong>
              <button type="button" class="s-noti__close" aria-label="关闭通知" @click="close(item.id)">
                <SIcon name="x" :size="14" />
              </button>
            </div>
            <p class="s-noti__msg">{{ item.message }}</p>
            <div v-if="item.actionLabel" class="s-noti__acts">
              <button
                type="button"
                class="s-noti__act"
                @click="runAction(item.id, item.onAction)"
              >
                {{ item.actionLabel }}
              </button>
              <button type="button" class="s-noti__dismiss" @click="close(item.id)">
                稍后
              </button>
            </div>
          </div>
          <span
            v-if="item.duration > 0"
            class="s-noti__bar"
            :style="{ animationDuration: `${item.duration}ms` }"
          />
        </article>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.s-noti-stack {
  position: fixed;
  right: 22px;
  bottom: 24px;
  z-index: var(--sg-z-toast);
  width: 368px;
  max-width: calc(100vw - 32px);
  display: flex;
  flex-direction: column;
  gap: 10px;
  pointer-events: none;
}

.s-noti {
  pointer-events: auto;
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 15px 16px 17px;
  border-radius: var(--sg-radius-xl);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
  overflow: hidden;
}

.s-noti__badge {
  width: 34px;
  height: 34px;
  border-radius: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.s-noti--primary .s-noti__badge { background: var(--sg-primary-soft); color: var(--sg-primary-600); }
.s-noti--success .s-noti__badge { background: var(--sg-moss-soft); color: var(--sg-moss-600); }
.s-noti--warning .s-noti__badge { background: var(--sg-amber-soft); color: var(--sg-amber-600); }
.s-noti--danger .s-noti__badge { background: var(--sg-clay-soft); color: var(--sg-clay-600); }

.s-noti__body {
  flex: 1;
  min-width: 0;
}

.s-noti__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.s-noti__head strong {
  font-size: 14px;
  font-weight: 700;
}
.s-noti__close {
  border: none;
  background: transparent;
  color: var(--sg-text-tertiary);
  padding: 3px;
  border-radius: 6px;
  cursor: pointer;
}
.s-noti__close:hover { background: var(--sg-bg-subtle); color: var(--sg-text-primary); }

.s-noti__msg {
  margin: 4px 0 0;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--sg-text-secondary);
}

.s-noti__acts {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}
.s-noti__act {
  border: none;
  padding: 5px 11px;
  border-radius: 8px;
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  font-family: var(--sg-font-sans);
  font-size: 12px;
  font-weight: 650;
  cursor: pointer;
}
.s-noti__dismiss {
  border: none;
  background: transparent;
  color: var(--sg-text-tertiary);
  font-family: var(--sg-font-sans);
  font-size: 12px;
  cursor: pointer;
}

.s-noti__bar {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 3px;
  width: 100%;
  background: var(--sg-primary-500);
  transform-origin: left;
  animation: sg-noti-shrink linear forwards;
}
.s-noti--success .s-noti__bar { background: var(--sg-moss-500); }
.s-noti--warning .s-noti__bar { background: var(--sg-amber-500); }
.s-noti--danger .s-noti__bar { background: var(--sg-clay-500); }

@keyframes sg-noti-shrink {
  from { transform: scaleX(1); }
  to { transform: scaleX(0); }
}
</style>

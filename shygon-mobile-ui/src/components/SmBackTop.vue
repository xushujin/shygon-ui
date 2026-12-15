<script setup lang="ts">
import { ref } from 'vue'

withDefaults(
  defineProps<{
    visible: boolean
    tabBarHidden?: boolean
  }>(),
  {
    tabBarHidden: false,
  },
)

const emit = defineEmits<{ launch: [] }>()
const launching = ref(false)

const handleClick = () => {
  launching.value = true
  emit('launch')
  window.setTimeout(() => {
    launching.value = false
  }, 600)
}
</script>

<template>
  <Transition name="sm-rocket-pop">
    <button
      v-if="visible"
      type="button"
      class="sm-bt"
      :class="{ 'is-low': tabBarHidden, 'is-launching': launching }"
      aria-label="回到顶部"
      title="点击小火箭回到顶部"
      @click="handleClick"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="sm-rocket" aria-hidden="true">
        <path d="M8.4 13.8L5.4 16.4C4.9 16.8 5.2 17.6 5.9 17.6H8.8" fill="var(--sg-primary-400)" opacity="0.9" />
        <path d="M15.6 13.8L18.6 16.4C19.1 16.8 18.8 17.6 18.1 17.6H15.2" fill="var(--sg-primary-400)" opacity="0.9" />
        <path
          d="M12 2.4C9.5 4.8 8.3 8.4 8.3 12.6V16.2C8.3 16.9 8.9 17.5 9.6 17.5H14.4C15.1 17.5 15.7 16.9 15.7 16.2V12.6C15.7 8.4 14.5 4.8 12 2.4Z"
          fill="var(--sg-primary-500)"
        />
        <path
          d="M12 3.2C10.5 5.1 9.6 7.8 9.4 10.8"
          stroke="rgba(255,255,255,0.45)"
          stroke-width="1.2"
          stroke-linecap="round"
        />
        <circle cx="12" cy="10.2" r="2.1" fill="#FCFCF9" stroke="var(--sg-primary-700)" stroke-width="1" />
        <circle cx="12" cy="10.2" r="0.9" fill="var(--sg-amber-500)" />
        <path
          class="sm-rocket__flame"
          d="M10.3 18.3C10.3 18.3 10.8 21.8 12 22.4C13.2 21.8 13.7 18.3 13.7 18.3H10.3Z"
          fill="var(--sg-amber-500)"
        />
        <path
          class="sm-rocket__flame-core"
          d="M11.1 18.3C11.1 18.3 11.4 20.4 12 20.9C12.6 20.4 12.9 18.3 12.9 18.3H11.1Z"
          fill="var(--sg-clay-500)"
        />
      </svg>
    </button>
  </Transition>
</template>

<style scoped>
.sm-bt {
  position: absolute;
  right: 16px;
  bottom: 88px;
  z-index: 64;
  width: 44px;
  height: 44px;
  border-radius: 15px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    0 10px 22px -6px rgba(24, 38, 30, 0.24);
  transition:
    bottom 320ms var(--sg-ease-out-expo),
    transform 220ms var(--sg-ease-spring),
    box-shadow 200ms;
}

.sm-bt.is-low {
  bottom: max(22px, env(safe-area-inset-bottom));
}

.sm-bt:active {
  transform: scale(0.92);
}

.sm-rocket {
  overflow: visible;
}

.sm-rocket__flame,
.sm-rocket__flame-core {
  transform-origin: 12px 18px;
  animation: sm-flame-idle 420ms ease-in-out infinite alternate;
}

.sm-bt.is-launching .sm-rocket {
  animation: sm-rocket-blast 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.sm-bt.is-launching .sm-rocket__flame {
  transform: scaleY(1.65) scaleX(1.15);
}

@keyframes sm-flame-idle {
  from { transform: scaleY(0.86); opacity: 0.82; }
  to { transform: scaleY(1.14); opacity: 1; }
}

@keyframes sm-rocket-blast {
  0% { transform: translateY(0) scale(1); }
  25% { transform: translateY(3px) scale(0.94); }
  100% { transform: translateY(-22px) scale(1.06); opacity: 0; }
}

.sm-rocket-pop-enter-active,
.sm-rocket-pop-leave-active {
  transition: opacity 220ms var(--sg-ease-out-expo), transform 300ms var(--sg-ease-spring);
}
.sm-rocket-pop-enter-from,
.sm-rocket-pop-leave-to {
  opacity: 0;
  transform: translateY(14px) scale(0.82);
}
</style>

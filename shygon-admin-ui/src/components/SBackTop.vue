<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = withDefaults(defineProps<{ threshold?: number }>(), { threshold: 160 })
const visible = ref(false)
const launching = ref(false)

const onScroll = () => {
  visible.value = window.scrollY > props.threshold
  if (window.scrollY <= 10) {
    launching.value = false
  }
}

const scrollToTop = () => {
  launching.value = true
  window.scrollTo({ top: 0, behavior: 'smooth' })
  window.setTimeout(() => {
    launching.value = false
  }, 680)
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <Teleport to="body">
    <Transition name="s-rocket-pop">
      <button
        v-if="visible"
        type="button"
        class="s-backtop sg-focusable"
        :class="{ 'is-launching': launching }"
        aria-label="一键回到顶部"
        title="点击小火箭回到顶部"
        @click="scrollToTop"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="s-rocket" aria-hidden="true">
          <!-- Left & Right Fins -->
          <path d="M8.4 13.8L5.4 16.4C4.9 16.8 5.2 17.6 5.9 17.6H8.8" fill="var(--sg-primary-400)" opacity="0.85" />
          <path d="M15.6 13.8L18.6 16.4C19.1 16.8 18.8 17.6 18.1 17.6H15.2" fill="var(--sg-primary-400)" opacity="0.85" />
          <!-- Rocket Hull -->
          <path
            d="M12 2.4C9.5 4.8 8.3 8.4 8.3 12.6V16.2C8.3 16.9 8.9 17.5 9.6 17.5H14.4C15.1 17.5 15.7 16.9 15.7 16.2V12.6C15.7 8.4 14.5 4.8 12 2.4Z"
            fill="var(--sg-primary-500)"
          />
          <!-- Nose Highlight -->
          <path
            d="M12 3.2C10.5 5.1 9.6 7.8 9.4 10.8"
            stroke="rgba(255,255,255,0.45)"
            stroke-width="1.2"
            stroke-linecap="round"
          />
          <!-- Warm Cedar-Amber Porthole -->
          <circle cx="12" cy="10.2" r="2.1" fill="#FCFCF9" stroke="var(--sg-primary-700)" stroke-width="1" />
          <circle cx="12" cy="10.2" r="0.9" fill="var(--sg-amber-500)" />
          <!-- Exhaust Flame -->
          <path
            class="s-rocket__flame"
            d="M10.3 18.3C10.3 18.3 10.8 21.8 12 22.4C13.2 21.8 13.7 18.3 13.7 18.3H10.3Z"
            fill="var(--sg-amber-500)"
          />
          <path
            class="s-rocket__flame-core"
            d="M11.1 18.3C11.1 18.3 11.4 20.4 12 20.9C12.6 20.4 12.9 18.3 12.9 18.3H11.1Z"
            fill="var(--sg-clay-500)"
          />
        </svg>
      </button>
    </Transition>
  </Teleport>
</template>

<style scoped>
.s-backtop {
  position: fixed;
  right: 26px;
  bottom: 28px;
  z-index: var(--sg-z-sticky);
  width: 48px;
  height: 48px;
  border-radius: 16px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-md);
  transition:
    transform 240ms var(--sg-ease-spring),
    box-shadow 220ms,
    border-color 200ms;
}

.s-backtop:hover {
  transform: translateY(-4px);
  border-color: var(--sg-primary-300);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    0 12px 26px -6px rgba(47, 110, 81, 0.30);
}

.s-backtop:active {
  transform: scale(0.92);
}

.s-rocket {
  overflow: visible;
  transition: transform 280ms var(--sg-ease-spring);
}

.s-backtop:hover .s-rocket {
  transform: translateY(-1.5px);
}

.s-rocket__flame,
.s-rocket__flame-core {
  transform-origin: 12px 18px;
  transition: transform 180ms;
}

.s-backtop:hover .s-rocket__flame {
  animation: s-flame-flicker 320ms ease-in-out infinite alternate;
}

.s-backtop.is-launching .s-rocket {
  animation: s-rocket-blast 560ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.s-backtop.is-launching .s-rocket__flame {
  transform: scaleY(1.65) scaleX(1.15);
}

@keyframes s-flame-flicker {
  from { transform: scaleY(0.88); opacity: 0.85; }
  to { transform: scaleY(1.25); opacity: 1; }
}

@keyframes s-rocket-blast {
  0% { transform: translateY(0) scale(1); }
  25% { transform: translateY(3px) scale(0.94); }
  100% { transform: translateY(-22px) scale(1.06); opacity: 0; }
}

.s-rocket-pop-enter-active,
.s-rocket-pop-leave-active {
  transition: opacity 240ms var(--sg-ease-out-expo), transform 320ms var(--sg-ease-spring);
}
.s-rocket-pop-enter-from,
.s-rocket-pop-leave-to {
  opacity: 0;
  transform: translateY(16px) scale(0.82);
}
</style>

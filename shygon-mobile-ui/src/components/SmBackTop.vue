<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SmIcon from './SmIcon.vue'

const props = withDefaults(
  defineProps<{
    targetSelector?: string
    threshold?: number
  }>(),
  {
    targetSelector: '.phone-viewport',
    threshold: 220,
  },
)

const visible = ref(false)
let scroller: HTMLElement | null = null

const onScroll = () => {
  if (!scroller) return
  visible.value = scroller.scrollTop > props.threshold
}

const toTop = () => {
  scroller?.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  scroller = document.querySelector<HTMLElement>(props.targetSelector)
  scroller?.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => {
  scroller?.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <Teleport to="#sm-overlay-host">
    <Transition name="sg-modal">
      <button
        v-if="visible"
        type="button"
        class="sm-bt"
        aria-label="回到顶部"
        @click="toTop"
      >
        <SmIcon name="chevron-down" :size="18" class="sm-bt__up" />
      </button>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sm-bt {
  position: absolute;
  left: 18px;
  bottom: 90px;
  z-index: 60;
  pointer-events: auto;
  width: 40px;
  height: 40px;
  border-radius: 14px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-bg-elevated);
  color: var(--sg-primary-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-md);
}
.sm-bt:active { transform: scale(0.92); }
.sm-bt__up { transform: rotate(180deg); }
</style>

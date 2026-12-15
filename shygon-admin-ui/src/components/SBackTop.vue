<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'

const props = withDefaults(defineProps<{ threshold?: number }>(), { threshold: 260 })
const visible = ref(false)

const onScroll = () => {
  visible.value = window.scrollY > props.threshold
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <Teleport to="body">
    <Transition name="sg-modal">
      <button
        v-if="visible"
        type="button"
        class="s-backtop sg-focusable"
        aria-label="回到顶部"
        @click="scrollToTop"
      >
        <SIcon name="chevron-up" :size="18" />
      </button>
    </Transition>
  </Teleport>
</template>

<style scoped>
.s-backtop {
  position: fixed;
  right: 26px;
  bottom: 26px;
  z-index: var(--sg-z-sticky);
  width: 44px;
  height: 44px;
  border-radius: 15px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-bg-elevated);
  color: var(--sg-primary-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-md);
  transition: transform 200ms var(--sg-ease-spring), box-shadow 200ms;
}
.s-backtop:hover {
  transform: translateY(-3px);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
}
.s-backtop:active {
  transform: scale(0.92);
}
</style>

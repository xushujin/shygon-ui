<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'
import { useFocusTrap } from '../utils/focusTrap'
import { nextZIndex } from '../utils/zIndex'

const open = defineModel<boolean>({ default: false })
const modalRef = ref<HTMLElement | null>(null)
const zIndex = ref(nextZIndex())

watch(open, (v) => {
  if (v) zIndex.value = nextZIndex()
})

useFocusTrap(modalRef, open)

withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    width?: string
  }>(),
  {
    width: '480px',
  },
)

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && open.value) open.value = false
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => window.removeEventListener('keydown', onKeyDown))
</script>

<template>
  <Teleport to="body">
    <Transition name="sg-fade">
      <div v-if="open" class="s-modal-backdrop" :style="{ zIndex }" @click.self="open = false">
        <Transition name="sg-modal" appear>
          <div ref="modalRef" tabindex="-1" class="s-modal" :style="{ maxWidth: width }" role="dialog" aria-modal="true">
            <header class="s-modal__header">
              <div>
                <h3 class="s-modal__title">{{ title }}</h3>
                <p v-if="subtitle" class="s-modal__subtitle">{{ subtitle }}</p>
              </div>
              <button type="button" class="s-modal__close" aria-label="关闭" @click="open = false">
                <SIcon name="x" :size="16" />
              </button>
            </header>
            <div class="s-modal__body">
              <slot />
            </div>
            <footer v-if="$slots.footer" class="s-modal__footer">
              <slot name="footer" />
            </footer>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.s-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--sg-z-modal);
  background: var(--sg-bg-overlay);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.s-modal {
  width: 100%;
  border-radius: var(--sg-radius-2xl);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-lg);
  overflow: hidden;
}

.s-modal__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 24px 14px;
}

.s-modal__title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.s-modal__subtitle {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--sg-text-tertiary);
}

.s-modal__close {
  width: 30px;
  height: 30px;
  border-radius: 10px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 160ms var(--sg-ease-spring), background-color 160ms;
}
.s-modal__close:hover {
  background: var(--sg-bg-inset);
  color: var(--sg-text-primary);
  transform: rotate(90deg);
}

.s-modal__body {
  padding: 6px 24px 22px;
  font-size: 13.5px;
  color: var(--sg-text-secondary);
}

.s-modal__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  padding: 14px 24px;
  background: var(--sg-bg-subtle);
  border-top: 1px solid var(--sg-border-subtle);
}
</style>

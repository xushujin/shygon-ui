<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'
import { useFocusTrap } from '../utils/focusTrap'
import { nextZIndex } from '../utils/zIndex'

const open = defineModel<boolean>({ default: false })
const drawerRef = ref<HTMLElement | null>(null)
const zIndex = ref(nextZIndex())

watch(open, (v) => {
  if (v) zIndex.value = nextZIndex()
})

useFocusTrap(drawerRef, open)

withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    width?: string
  }>(),
  {
    width: '440px',
  },
)

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && open.value) open.value = false
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <Transition name="sg-fade">
      <div v-if="open" class="s-drawer-backdrop" :style="{ zIndex }" @click.self="open = false">
        <Transition name="sg-drawer-right" appear>
          <aside ref="drawerRef" tabindex="-1" class="s-drawer" :style="{ maxWidth: width }" role="dialog" aria-modal="true">
            <header class="s-drawer__header">
              <div>
                <h3 class="s-drawer__title">{{ title }}</h3>
                <p v-if="subtitle" class="s-drawer__subtitle">{{ subtitle }}</p>
              </div>
              <button type="button" class="s-drawer__close" aria-label="关闭" @click="open = false">
                <SIcon name="x" :size="16" />
              </button>
            </header>
            <div class="s-drawer__body">
              <slot />
            </div>
            <footer v-if="$slots.footer" class="s-drawer__footer">
              <slot name="footer" />
            </footer>
          </aside>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.s-drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--sg-z-drawer);
  background: var(--sg-bg-overlay);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: flex-end;
}

.s-drawer {
  width: 100%;
  height: 100%;
  background: var(--sg-bg-elevated);
  border-left: 1px solid var(--sg-border-default);
  box-shadow: var(--sg-shadow-lg);
  display: flex;
  flex-direction: column;
}

.s-drawer__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 22px 24px 18px;
  border-bottom: 1px solid var(--sg-border-subtle);
}

.s-drawer__title {
  margin: 0;
  font-size: 16.5px;
  font-weight: 700;
}

.s-drawer__subtitle {
  margin: 3px 0 0;
  font-size: 12.5px;
  color: var(--sg-text-tertiary);
}

.s-drawer__close {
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
  transition: background-color 160ms, transform 180ms var(--sg-ease-spring);
}
.s-drawer__close:hover {
  background: var(--sg-bg-inset);
  transform: rotate(90deg);
}

.s-drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 22px 24px;
}

.s-drawer__footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 14px 24px;
  background: var(--sg-bg-subtle);
  border-top: 1px solid var(--sg-border-subtle);
}
</style>

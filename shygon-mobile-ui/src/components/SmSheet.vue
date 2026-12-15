<script setup lang="ts">
import { ref, computed } from 'vue'
import SmIcon from './SmIcon.vue'
import { resolveOverlayTarget } from '../utils/install'
import { useScrollLock } from '../utils/scrollLock'

const open = defineModel<boolean>({ default: false })
useScrollLock(open)

const props = defineProps<{
  title?: string
  subtitle?: string
  teleport?: string | HTMLElement
}>()

const teleportTarget = computed(() => resolveOverlayTarget(props.teleport))

const dragY = ref(0)
let startY = 0
let dragging = false

const onPointerDown = (e: PointerEvent) => {
  dragging = true
  startY = e.clientY
  dragY.value = 0
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}

const onPointerMove = (e: PointerEvent) => {
  if (!dragging) return
  const delta = e.clientY - startY
  dragY.value = delta > 0 ? delta : delta * 0.18
}

const onPointerUp = () => {
  if (!dragging) return
  dragging = false
  if (dragY.value > 78) {
    open.value = false
  }
  dragY.value = 0
}
</script>

<template>
  <Teleport :to="teleportTarget">
    <Transition name="sg-fade">
      <div v-if="open" class="sm-sheet-mask" @click.self="open = false">
        <Transition name="sg-sheet-up" appear>
          <div
            class="sm-sheet"
            :style="dragY !== 0 ? { transform: `translateY(${dragY}px)`, transition: 'none' } : undefined"
          >
            <div
              class="sm-sheet__drag-zone"
              @pointerdown="onPointerDown"
              @pointermove="onPointerMove"
              @pointerup="onPointerUp"
              @pointercancel="onPointerUp"
            >
              <span class="sm-sheet__handle" />
            </div>

            <header v-if="title" class="sm-sheet__header">
              <div>
                <h3>{{ title }}</h3>
                <p v-if="subtitle">{{ subtitle }}</p>
              </div>
              <button type="button" class="sm-sheet__close" aria-label="关闭" @click="open = false">
                <SmIcon name="x" :size="16" />
              </button>
            </header>

            <div class="sm-sheet__body">
              <slot />
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sm-sheet-mask {
  position: absolute;
  inset: 0;
  pointer-events: auto;
  z-index: 70;
  background: var(--sg-bg-overlay);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: flex-end;
}

.sm-sheet {
  width: 100%;
  max-height: 82%;
  border-radius: 26px 26px 0 0;
  background: var(--sg-bg-elevated);
  border-top: 1px solid var(--sg-border-default);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    0 -14px 36px rgba(20, 24, 18, 0.22);
  display: flex;
  flex-direction: column;
  padding-bottom: max(22px, env(safe-area-inset-bottom));
  transition: transform 300ms var(--sg-ease-out-expo);
}

.sm-sheet__drag-zone {
  padding: 12px 0 8px;
  display: flex;
  justify-content: center;
  cursor: grab;
  touch-action: none;
}

.sm-sheet__handle {
  width: 40px;
  height: 4.5px;
  border-radius: 999px;
  background: var(--sg-border-strong);
}

.sm-sheet__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 4px 20px 14px;
}

.sm-sheet__header h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
}

.sm-sheet__header p {
  margin: 3px 0 0;
  font-size: 12.5px;
  color: var(--sg-text-tertiary);
}

.sm-sheet__close {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.sm-sheet__body {
  padding: 4px 20px 8px;
  overflow-y: auto;
}
</style>

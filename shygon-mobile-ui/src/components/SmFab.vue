<script setup lang="ts">
import { ref, computed } from 'vue'
import SmIcon, { type MobileIconName } from './SmIcon.vue'
import { resolveOverlayTarget } from '../utils/install'

export interface FabAction {
  key: string
  label: string
  icon: MobileIconName
}

const props = defineProps<{ actions: FabAction[]; teleport?: string | HTMLElement }>()
const teleportTarget = computed(() => resolveOverlayTarget(props.teleport))
const emit = defineEmits<{ select: [key: string] }>()

const open = ref(false)

const pick = (key: string) => {
  open.value = false
  emit('select', key)
}
</script>

<template>
  <Teleport :to="teleportTarget">
    <div class="sm-fab-layer">
      <Transition name="sg-fade">
        <div v-if="open" class="sm-fab-mask" @click="open = false" />
      </Transition>

      <div class="sm-fab-wrap">
        <TransitionGroup name="sm-fab-pop">
          <button
            v-for="(act, idx) in open ? actions : []"
            :key="act.key"
            type="button"
            class="sm-fab-item"
            :style="{ transitionDelay: `${(actions.length - 1 - idx) * 35}ms` }"
            @click="pick(act.key)"
          >
            <span class="sm-fab-item__lbl">{{ act.label }}</span>
            <span class="sm-fab-item__btn">
              <SmIcon :name="act.icon" :size="17" />
            </span>
          </button>
        </TransitionGroup>

        <button
          type="button"
          class="sm-fab-main"
          :class="{ 'is-open': open }"
          aria-label="快捷操作"
          @click="open = !open"
        >
          <SmIcon name="plus" :size="22" />
        </button>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.sm-fab-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 62;
}

.sm-fab-mask {
  position: absolute;
  inset: 0;
  pointer-events: auto;
  background: rgba(24, 28, 22, 0.24);
  backdrop-filter: blur(2px);
}

.sm-fab-wrap {
  position: absolute;
  right: 16px;
  bottom: 144px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 11px;
  pointer-events: auto;
}

.sm-fab-main {
  width: 50px;
  height: 50px;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: var(--sg-primary-gradient);
  color: var(--sg-text-on-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow:
    inset 0 1px 0 var(--sg-rim-primary),
    0 12px 24px -6px rgba(60, 115, 81, 0.52);
  transition: transform 300ms var(--sg-ease-spring), border-radius 240ms;
}
.sm-fab-main:active { transform: scale(0.92); }
.sm-fab-main.is-open {
  transform: rotate(45deg);
  border-radius: 50%;
}

.sm-fab-item {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
}

.sm-fab-item__lbl {
  padding: 6px 11px;
  border-radius: 10px;
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 12px;
  font-weight: 650;
  box-shadow: var(--sg-shadow-sm);
}

.sm-fab-item__btn {
  width: 40px;
  height: 40px;
  border-radius: 14px;
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  color: var(--sg-primary-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-md);
}

.sm-fab-pop-enter-active,
.sm-fab-pop-leave-active {
  transition: opacity 220ms, transform 280ms var(--sg-ease-spring);
}
.sm-fab-pop-enter-from,
.sm-fab-pop-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.84);
}
</style>

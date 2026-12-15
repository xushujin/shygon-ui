<script setup lang="ts">
import { computed } from 'vue'
import SmIcon, { type MobileIconName } from './SmIcon.vue'
import { resolveOverlayTarget } from '../utils/install'
import { useScrollLock } from '../utils/scrollLock'

export interface ActionSheetItem {
  key: string
  label: string
  sublabel?: string
  icon?: MobileIconName
  danger?: boolean
}

const open = defineModel<boolean>({ default: false })
useScrollLock(open)
const props = defineProps<{
  title?: string
  actions: ActionSheetItem[]
  teleport?: string | HTMLElement
}>()

const teleportTarget = computed(() => resolveOverlayTarget(props.teleport))

const emit = defineEmits<{ select: [key: string] }>()

const pick = (key: string) => {
  open.value = false
  emit('select', key)
}
</script>

<template>
  <Teleport :to="teleportTarget">
    <Transition name="sg-fade">
      <div v-if="open" class="sm-as-mask" @click.self="open = false">
        <Transition name="sg-sheet-up" appear>
          <div class="sm-as">
            <div class="sm-as__group">
              <div v-if="title" class="sm-as__title">{{ title }}</div>
              <button
                v-for="act in actions"
                :key="act.key"
                type="button"
                class="sm-as__btn"
                :class="{ 'is-danger': act.danger }"
                @click="pick(act.key)"
              >
                <SmIcon v-if="act.icon" :name="act.icon" :size="18" />
                <div>
                  <strong>{{ act.label }}</strong>
                  <small v-if="act.sublabel">{{ act.sublabel }}</small>
                </div>
              </button>
            </div>
            <button type="button" class="sm-as__cancel" @click="open = false">取消</button>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sm-as-mask {
  position: absolute;
  inset: 0;
  pointer-events: auto;
  z-index: 75;
  background: var(--sg-bg-overlay);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: flex-end;
  padding: 12px 12px max(16px, env(safe-area-inset-bottom));
}

.sm-as {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sm-as__group {
  border-radius: 22px;
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
  overflow: hidden;
}

.sm-as__title {
  padding: 12px 16px;
  text-align: center;
  font-size: 12px;
  color: var(--sg-text-tertiary);
  border-bottom: 1px solid var(--sg-border-subtle);
}

.sm-as__btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 14px 16px;
  border: none;
  border-bottom: 1px solid var(--sg-border-subtle);
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  cursor: pointer;
}
.sm-as__btn:last-child { border-bottom: none; }
.sm-as__btn:active { background: var(--sg-primary-50); }
.sm-as__btn strong { display: block; font-size: 15px; font-weight: 600; }
.sm-as__btn small { display: block; font-size: 11.5px; color: var(--sg-text-tertiary); }
.sm-as__btn.is-danger { color: var(--sg-clay-500); }

.sm-as__cancel {
  height: 50px;
  border-radius: 18px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-bg-elevated);
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 15px;
  font-weight: 650;
  cursor: pointer;
  box-shadow: var(--sg-shadow-sm);
}
</style>

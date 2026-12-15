<script setup lang="ts">
import { computed } from 'vue'
import SmButton from './SmButton.vue'
import { resolveOverlayTarget } from '../utils/install'
import { useScrollLock } from '../utils/scrollLock'

const open = defineModel<boolean>({ default: false })
useScrollLock(open)
const props = withDefaults(
  defineProps<{
    title: string
    message: string
    confirmText?: string
    cancelText?: string
    showCancel?: boolean
    teleport?: string | HTMLElement
  }>(),
  {
    confirmText: '确认',
    cancelText: '取消',
    showCancel: true,
  },
)

const teleportTarget = computed(() => resolveOverlayTarget(props.teleport))

const emit = defineEmits<{ confirm: []; cancel: [] }>()
</script>

<template>
  <Teleport :to="teleportTarget">
    <Transition name="sg-fade">
      <div v-if="open" class="sm-dlg-mask" @click.self="open = false">
        <Transition name="sg-modal" appear>
          <div class="sm-dlg" role="dialog" aria-modal="true">
            <h3 class="sm-dlg__title">{{ title }}</h3>
            <p class="sm-dlg__msg">{{ message }}</p>
            <div class="sm-dlg__acts">
              <SmButton
                v-if="showCancel"
                variant="secondary"
                size="sm"
                block
                @click="emit('cancel'), (open = false)"
              >
                {{ cancelText }}
              </SmButton>
              <SmButton
                variant="primary"
                size="sm"
                block
                @click="emit('confirm'), (open = false)"
              >
                {{ confirmText }}
              </SmButton>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sm-dlg-mask {
  position: absolute;
  inset: 0;
  pointer-events: auto;
  z-index: 80;
  background: var(--sg-bg-overlay);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.sm-dlg {
  width: 100%;
  max-width: 310px;
  padding: 22px 20px 18px;
  border-radius: 24px;
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
  text-align: center;
}

.sm-dlg__title {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 700;
}

.sm-dlg__msg {
  margin: 0 0 18px;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--sg-text-secondary);
}

.sm-dlg__acts {
  display: flex;
  gap: 10px;
}
</style>

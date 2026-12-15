<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'
import SButton from './SButton.vue'

withDefaults(
  defineProps<{
    title: string
    description?: string
    confirmText?: string
    cancelText?: string
    danger?: boolean
  }>(),
  {
    confirmText: '确认',
    cancelText: '取消',
    danger: false,
  },
)

const emit = defineEmits<{ confirm: []; cancel: [] }>()
const open = ref(false)
const rootRef = ref<HTMLElement | null>(null)

const onDoc = (e: MouseEvent) => {
  if (open.value && rootRef.value && !rootRef.value.contains(e.target as Node)) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('click', onDoc))
onUnmounted(() => document.removeEventListener('click', onDoc))

const handleConfirm = () => {
  open.value = false
  emit('confirm')
}
const handleCancel = () => {
  open.value = false
  emit('cancel')
}
</script>

<template>
  <span ref="rootRef" class="s-pop">
    <span class="s-pop__trigger" @click="open = !open">
      <slot />
    </span>
    <Transition name="sg-modal">
      <div v-if="open" class="s-pop__card" role="dialog">
        <div class="s-pop__head">
          <span class="s-pop__icon" :class="{ 'is-danger': danger }">
            <SIcon name="alert" :size="16" />
          </span>
          <div>
            <strong>{{ title }}</strong>
            <p v-if="description">{{ description }}</p>
          </div>
        </div>
        <div class="s-pop__actions">
          <SButton size="sm" variant="ghost" @click="handleCancel">{{ cancelText }}</SButton>
          <SButton size="sm" :variant="danger ? 'danger' : 'primary'" @click="handleConfirm">
            {{ confirmText }}
          </SButton>
        </div>
      </div>
    </Transition>
  </span>
</template>

<style scoped>
.s-pop {
  position: relative;
  display: inline-flex;
}
.s-pop__trigger {
  display: inline-flex;
}

.s-pop__card {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%);
  z-index: var(--sg-z-dropdown);
  width: 248px;
  padding: 14px;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
}

.s-pop__head {
  display: flex;
  align-items: flex-start;
  gap: 9px;
}
.s-pop__icon {
  color: var(--sg-amber-500);
  margin-top: 1px;
}
.s-pop__icon.is-danger {
  color: var(--sg-clay-500);
}
.s-pop__head strong {
  display: block;
  font-size: 13px;
  color: var(--sg-text-primary);
}
.s-pop__head p {
  margin: 3px 0 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--sg-text-secondary);
}

.s-pop__actions {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
  margin-top: 12px;
}
</style>

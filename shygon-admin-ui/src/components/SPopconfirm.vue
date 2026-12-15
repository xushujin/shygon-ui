<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'
import SButton from './SButton.vue'
import { useFloating } from '../utils/floating'
import { useShygonConfig } from '../composables/useConfig'

const props = withDefaults(
  defineProps<{
    title: string
    description?: string
    confirmText?: string
    cancelText?: string
    danger?: boolean
  }>(),
  {
    danger: false,
  },
)

const emit = defineEmits<{ confirm: []; cancel: [] }>()
const { locale } = useShygonConfig()
const open = ref(false)
const rootRef = ref<HTMLElement | null>(null)
const cardRef = ref<HTMLElement | null>(null)

const { floatingStyle } = useFloating(rootRef, cardRef, open, {
  placement: 'top-center',
  offset: 10,
})

const onDoc = (e: MouseEvent) => {
  const t = e.target as Node
  if (open.value && rootRef.value && !rootRef.value.contains(t) && !cardRef.value?.contains(t)) {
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
    <Teleport to="body">
      <Transition name="sg-modal">
        <div v-if="open" ref="cardRef" class="s-pop__card" :style="floatingStyle" role="dialog">
          <div class="s-pop__head">
            <span class="s-pop__icon" :class="{ 'is-danger': props.danger }">
              <SIcon name="alert" :size="16" />
            </span>
            <div>
              <strong>{{ props.title }}</strong>
              <p v-if="props.description">{{ props.description }}</p>
            </div>
          </div>
          <div class="s-pop__actions">
            <SButton size="sm" variant="ghost" @click="handleCancel">
              {{ props.cancelText ?? locale.common.cancel }}
            </SButton>
            <SButton size="sm" :variant="props.danger ? 'danger' : 'primary'" @click="handleConfirm">
              {{ props.confirmText ?? locale.common.confirm }}
            </SButton>
          </div>
        </div>
      </Transition>
    </Teleport>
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

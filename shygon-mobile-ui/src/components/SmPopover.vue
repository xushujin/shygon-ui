<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SmIcon, { type MobileIconName } from './SmIcon.vue'

export interface MobilePopoverAction {
  key: string
  label: string
  icon?: MobileIconName
}

defineProps<{
  actions: MobilePopoverAction[]
  align?: 'left' | 'right'
}>()

const emit = defineEmits<{ select: [key: string] }>()
const open = ref(false)
const rootRef = ref<HTMLElement | null>(null)

const pick = (key: string) => {
  open.value = false
  emit('select', key)
}

const onDoc = (e: MouseEvent) => {
  if (open.value && rootRef.value && !rootRef.value.contains(e.target as Node)) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('click', onDoc))
onUnmounted(() => document.removeEventListener('click', onDoc))
</script>

<template>
  <span ref="rootRef" class="sm-pop">
    <span class="sm-pop__trigger" @click="open = !open">
      <slot />
    </span>
    <Transition name="sg-modal">
      <div
        v-if="open"
        class="sm-pop__menu"
        :class="{ 'is-right': align === 'right' }"
        role="menu"
      >
        <button
          v-for="act in actions"
          :key="act.key"
          type="button"
          role="menuitem"
          class="sm-pop__item"
          @click="pick(act.key)"
        >
          <SmIcon v-if="act.icon" :name="act.icon" :size="16" />
          <span>{{ act.label }}</span>
        </button>
      </div>
    </Transition>
  </span>
</template>

<style scoped>
.sm-pop {
  position: relative;
  display: inline-flex;
}
.sm-pop__trigger { display: inline-flex; }

.sm-pop__menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  z-index: 65;
  min-width: 144px;
  padding: 5px;
  border-radius: 14px;
  background: var(--sg-bg-inverse);
  color: var(--sg-text-on-dark);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 14px 32px -8px rgba(14, 28, 20, 0.48);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.sm-pop__menu.is-right { left: auto; right: 0; }

.sm-pop__item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 11px;
  border-radius: 9px;
  border: none;
  background: transparent;
  color: #F4F7F3;
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
}
.sm-pop__item:active {
  background: rgba(255, 255, 255, 0.14);
}
</style>

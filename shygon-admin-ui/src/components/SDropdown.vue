<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SIcon, { type IconName } from './SIcon.vue'

export interface DropdownItem {
  key: string
  label: string
  icon?: IconName
  danger?: boolean
  divided?: boolean
}

defineProps<{
  items: DropdownItem[]
  align?: 'left' | 'right'
}>()

const emit = defineEmits<{ select: [key: string] }>()
const open = ref(false)
const rootRef = ref<HTMLElement | null>(null)

const onDoc = (e: MouseEvent) => {
  if (open.value && rootRef.value && !rootRef.value.contains(e.target as Node)) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('click', onDoc))
onUnmounted(() => document.removeEventListener('click', onDoc))

const pick = (key: string) => {
  open.value = false
  emit('select', key)
}
</script>

<template>
  <div ref="rootRef" class="s-dd">
    <div class="s-dd__trigger" @click="open = !open">
      <slot />
    </div>
    <Transition name="sg-modal">
      <div
        v-if="open"
        class="s-dd__menu"
        :class="{ 'is-right': align === 'right' }"
        role="menu"
      >
        <template v-for="item in items" :key="item.key">
          <div v-if="item.divided" class="s-dd__sep" />
          <button
            type="button"
            role="menuitem"
            class="s-dd__item"
            :class="{ 'is-danger': item.danger }"
            @click="pick(item.key)"
          >
            <SIcon v-if="item.icon" :name="item.icon" :size="15" />
            <span>{{ item.label }}</span>
          </button>
        </template>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.s-dd {
  position: relative;
  display: inline-flex;
}
.s-dd__trigger { display: inline-flex; }

.s-dd__menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: var(--sg-z-dropdown);
  min-width: 172px;
  padding: 6px;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.s-dd__menu.is-right { left: auto; right: 0; }

.s-dd__item {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 8px 10px;
  border-radius: 9px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 550;
  cursor: pointer;
  text-align: left;
  transition: background-color 140ms, color 140ms;
}
.s-dd__item:hover {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
}
.s-dd__item.is-danger {
  color: var(--sg-clay-500);
}
.s-dd__item.is-danger:hover {
  background: var(--sg-clay-soft);
  color: var(--sg-clay-600);
}

.s-dd__sep {
  height: 1px;
  margin: 4px 6px;
  background: var(--sg-border-subtle);
}
</style>

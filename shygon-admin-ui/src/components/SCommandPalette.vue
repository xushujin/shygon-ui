<script setup lang="ts">
import { computed, ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import SIcon, { type IconName } from './SIcon.vue'

export interface CommandAction {
  id: string
  label: string
  hint: string
  group: string
  icon: IconName
  shortcut?: string
  run: () => void
}

const open = defineModel<boolean>({ default: false })
const props = defineProps<{ actions: CommandAction[] }>()

const query = ref('')
const activeIdx = ref(0)
const inputRef = ref<HTMLInputElement | null>(null)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return props.actions
  return props.actions.filter(
    (a) =>
      a.label.toLowerCase().includes(q) ||
      a.hint.toLowerCase().includes(q) ||
      a.group.toLowerCase().includes(q),
  )
})

watch(open, async (val) => {
  if (val) {
    query.value = ''
    activeIdx.value = 0
    await nextTick()
    inputRef.value?.focus()
  }
})

watch(query, () => {
  activeIdx.value = 0
})

const execute = (action: CommandAction | undefined) => {
  if (!action) return
  open.value = false
  action.run()
}

const onKeyDown = (e: KeyboardEvent) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    open.value = !open.value
    return
  }
  if (!open.value) return
  if (e.key === 'Escape') {
    open.value = false
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIdx.value = (activeIdx.value + 1) % Math.max(filtered.value.length, 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIdx.value =
      (activeIdx.value - 1 + Math.max(filtered.value.length, 1)) %
      Math.max(filtered.value.length, 1)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    execute(filtered.value[activeIdx.value])
  }
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => window.removeEventListener('keydown', onKeyDown))
</script>

<template>
  <Teleport to="body">
    <Transition name="sg-fade">
      <div v-if="open" class="s-cmd-backdrop" @click.self="open = false">
        <Transition name="sg-modal" appear>
          <div class="s-cmd" role="dialog" aria-modal="true" aria-label="快捷指令面板">
            <div class="s-cmd__search">
              <SIcon name="search" :size="17" class="s-cmd__search-icon" />
              <input
                ref="inputRef"
                v-model="query"
                type="text"
                class="s-cmd__input"
                placeholder="输入页面名称、组件或快捷操作…"
              />
              <kbd class="s-cmd__kbd">ESC</kbd>
            </div>
            <div class="s-cmd__list">
              <div v-if="!filtered.length" class="s-cmd__empty">
                <SIcon name="inbox" :size="22" />
                <span>没有找到与「{{ query }}」匹配的指令</span>
              </div>
              <button
                v-for="(item, idx) in filtered"
                :key="item.id"
                type="button"
                class="s-cmd__item"
                :class="{ 'is-active': idx === activeIdx }"
                @mouseenter="activeIdx = idx"
                @click="execute(item)"
              >
                <span class="s-cmd__item-icon">
                  <SIcon :name="item.icon" :size="16" />
                </span>
                <span class="s-cmd__item-text">
                  <strong>{{ item.label }}</strong>
                  <small>{{ item.hint }}</small>
                </span>
                <span class="s-cmd__item-group">{{ item.group }}</span>
              </button>
            </div>
            <footer class="s-cmd__footer">
              <span>↑↓ 选择</span>
              <span>↵ 执行</span>
              <span>⌘K 随时唤起</span>
            </footer>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.s-cmd-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--sg-z-modal);
  background: var(--sg-bg-overlay);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 12vh 18px 20px;
}

.s-cmd {
  width: 100%;
  max-width: 540px;
  border-radius: var(--sg-radius-2xl);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow:
    inset 0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-lg);
  overflow: hidden;
}

.s-cmd__search {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 18px;
  border-bottom: 1px solid var(--sg-border-subtle);
}

.s-cmd__search-icon {
  color: var(--sg-primary-500);
}

.s-cmd__input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-family: var(--sg-font-sans);
  font-size: 14.5px;
  color: var(--sg-text-primary);
}
.s-cmd__input::placeholder {
  color: var(--sg-text-disabled);
}

.s-cmd__kbd {
  font-family: var(--sg-font-mono);
  font-size: 11px;
  padding: 3px 7px;
  border-radius: 6px;
  background: var(--sg-bg-subtle);
  border: 1px solid var(--sg-border-subtle);
  color: var(--sg-text-tertiary);
}

.s-cmd__list {
  max-height: 330px;
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.s-cmd__item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px 12px;
  border-radius: var(--sg-radius-md);
  border: 1px solid transparent;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: background-color 140ms, border-color 140ms;
}

.s-cmd__item.is-active {
  background: var(--sg-primary-soft);
  border-color: var(--sg-primary-border);
}

.s-cmd__item-icon {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.s-cmd__item.is-active .s-cmd__item-icon {
  background: var(--sg-primary-500);
  color: var(--sg-text-on-primary);
}

.s-cmd__item-text {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.s-cmd__item-text strong {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--sg-text-primary);
}
.s-cmd__item-text small {
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}

.s-cmd__item-group {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-bg-subtle);
  color: var(--sg-text-tertiary);
}

.s-cmd__empty {
  padding: 36px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: var(--sg-text-tertiary);
  font-size: 13px;
}

.s-cmd__footer {
  display: flex;
  gap: 16px;
  padding: 10px 18px;
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
  background: var(--sg-bg-subtle);
  border-top: 1px solid var(--sg-border-subtle);
}
</style>

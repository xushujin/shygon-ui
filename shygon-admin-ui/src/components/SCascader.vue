<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'
import { useFloating } from '../utils/floating'

export interface CascaderNode {
  label: string
  value: string
  children?: CascaderNode[]
}

const model = defineModel<string[]>({ default: () => [] })

const props = withDefaults(
  defineProps<{
    options: CascaderNode[]
    label?: string
    placeholder?: string
  }>(),
  {
    placeholder: '请选择多级路径…',
  },
)

const open = ref(false)
const activePath = ref<string[]>([...model.value])
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const { floatingStyle } = useFloating(triggerRef, panelRef, open, { placement: 'bottom-start' })

const columns = computed(() => {
  const cols: CascaderNode[][] = [props.options]
  let list = props.options
  for (const val of activePath.value) {
    const found = list.find((n) => n.value === val)
    if (found?.children?.length) {
      cols.push(found.children)
      list = found.children
    } else {
      break
    }
  }
  return cols
})

const displayLabel = computed(() => {
  if (!model.value.length) return ''
  const labels: string[] = []
  let list = props.options
  for (const val of model.value) {
    const found = list.find((n) => n.value === val)
    if (!found) break
    labels.push(found.label)
    list = found.children ?? []
  }
  return labels.join(' / ')
})

const selectNode = (colIdx: number, node: CascaderNode) => {
  const next = activePath.value.slice(0, colIdx)
  next.push(node.value)
  activePath.value = next
  if (!node.children || !node.children.length) {
    model.value = [...next]
    open.value = false
  }
}

const openPanel = () => {
  open.value = !open.value
  if (open.value) activePath.value = [...model.value]
}

const onDoc = (e: MouseEvent) => {
  const t = e.target as Node
  if (open.value && rootRef.value && !rootRef.value.contains(t) && !panelRef.value?.contains(t)) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('click', onDoc))
onUnmounted(() => document.removeEventListener('click', onDoc))
</script>

<template>
  <div ref="rootRef" class="s-cas">
    <label v-if="label" class="s-cas__label">{{ label }}</label>
    <button
      ref="triggerRef"
      type="button"
      class="s-cas__trigger sg-focusable"
      :class="{ 'is-open': open }"
      @click="openPanel"
    >
      <span v-if="displayLabel" class="s-cas__val">{{ displayLabel }}</span>
      <span v-else class="s-cas__placeholder">{{ placeholder }}</span>
      <div class="s-cas__right">
        <span
          v-if="model.length"
          class="s-cas__clear"
          aria-label="清除"
          @click.stop="(model = []), (activePath = [])"
        >
          <SIcon name="x" :size="12" />
        </span>
        <SIcon name="chevron-down" :size="15" class="s-cas__arrow" :class="{ 'is-open': open }" />
      </div>
    </button>

    <Teleport to="body">
      <Transition name="sg-modal">
        <div v-if="open" ref="panelRef" class="s-cas__panel" :style="floatingStyle">
          <div v-for="(col, colIdx) in columns" :key="colIdx" class="s-cas__col">
            <button
              v-for="node in col"
              :key="node.value"
              type="button"
              class="s-cas__opt"
              :class="{ 'is-active': activePath[colIdx] === node.value }"
              @click="selectNode(colIdx, node)"
            >
              <span>{{ node.label }}</span>
              <SIcon v-if="node.children?.length" name="chevron-right" :size="13" />
              <SIcon
                v-else-if="model[colIdx] === node.value"
                name="check"
                :size="14"
                class="s-cas__check"
              />
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.s-cas {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.s-cas__label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}
.s-cas__trigger {
  height: 40px;
  padding: 0 12px;
  border-radius: var(--sg-radius-md);
  border: 1px solid var(--sg-border-default);
  background: var(--sg-bg-elevated);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--sg-font-sans);
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: border-color 160ms, box-shadow 160ms;
}
.s-cas__trigger.is-open {
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3.5px var(--sg-primary-ring);
}
.s-cas__val { font-size: 13.5px; color: var(--sg-text-primary); }
.s-cas__placeholder { font-size: 13.5px; color: var(--sg-text-disabled); }
.s-cas__right { display: inline-flex; align-items: center; gap: 6px; color: var(--sg-text-tertiary); }
.s-cas__clear {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--sg-bg-subtle);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.s-cas__arrow { transition: transform 220ms var(--sg-ease-spring); }
.s-cas__arrow.is-open { transform: rotate(180deg); color: var(--sg-primary-500); }

.s-cas__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: var(--sg-z-dropdown);
  display: flex;
  max-width: min(92vw, 560px);
  overflow-x: auto;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
}

.s-cas__col {
  min-width: 148px;
  max-height: 220px;
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.s-cas__col + .s-cas__col {
  border-left: 1px solid var(--sg-border-subtle);
}

.s-cas__opt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  cursor: pointer;
  white-space: nowrap;
}
.s-cas__opt:hover { background: var(--sg-bg-subtle); }
.s-cas__opt.is-active {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  font-weight: 650;
}
.s-cas__check { color: var(--sg-primary-500); }
</style>

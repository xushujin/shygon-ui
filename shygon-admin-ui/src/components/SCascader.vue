<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import SIcon from './SIcon.vue'
import { useFloating } from '../utils/floating'

export interface CascaderNode {
  label: string
  value: string
  disabled?: boolean
  children?: CascaderNode[]
}

interface FlatPathOption {
  values: string[]
  labels: string[]
  fullText: string
  depth: number
}

const model = defineModel<string[]>({ default: () => [] })

const props = withDefaults(
  defineProps<{
    options: CascaderNode[]
    label?: string
    placeholder?: string
    searchable?: boolean
    searchPlaceholder?: string
    /** Collapse middle segments on trigger when depth exceeds this value (e.g. 10 levels -> L1 / … / L9 / L10) */
    maxDisplayLevels?: number
    /** When false, trigger only shows the last selected segment */
    showAllLevels?: boolean
    /** Max columns visible simultaneously inside the sliding column viewport */
    maxVisibleCols?: number
    /** Allow confirming any intermediate non-leaf node */
    checkStrictly?: boolean
  }>(),
  {
    placeholder: '请选择多级路径…',
    searchable: true,
    searchPlaceholder: '搜索任意层级路径或末级节点…',
    maxDisplayLevels: 3,
    showAllLevels: true,
    maxVisibleCols: 3,
    checkStrictly: false,
  },
)

const open = ref(false)
const query = ref('')
const activePath = ref<string[]>([...model.value])
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const colsRef = ref<HTMLElement | null>(null)
const crumbRef = ref<HTMLElement | null>(null)

const { floatingStyle } = useFloating(triggerRef, panelRef, open, { placement: 'bottom-start' })

const COL_WIDTH = 156

const resolveLabels = (path: string[]): string[] => {
  const labels: string[] = []
  let list = props.options
  for (const val of path) {
    const found = list.find((n) => n.value === val)
    if (!found) break
    labels.push(found.label)
    list = found.children ?? []
  }
  return labels
}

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

const selectedLabels = computed(() => resolveLabels(model.value))
const activeLabels = computed(() => resolveLabels(activePath.value))

const fullDisplayLabel = computed(() => selectedLabels.value.join(' / '))

const triggerDisplayLabel = computed(() => {
  const labels = selectedLabels.value
  if (!labels.length) return ''
  if (!props.showAllLevels) return labels[labels.length - 1]
  if (labels.length <= props.maxDisplayLevels) return labels.join(' / ')
  // Smart head + tail collapse for deep paths (e.g. 10 levels -> L1 / … / L9 / L10)
  return `${labels[0]} / … / ${labels[labels.length - 2]} / ${labels[labels.length - 1]}`
})

const isDeepSelection = computed(() => selectedLabels.value.length > props.maxDisplayLevels)

const flatPaths = computed<FlatPathOption[]>(() => {
  const out: FlatPathOption[] = []
  const walk = (nodes: CascaderNode[], vals: string[], lbls: string[]) => {
    for (const node of nodes) {
      if (node.disabled) continue
      const nextVals = [...vals, node.value]
      const nextLbls = [...lbls, node.label]
      const isLeaf = !node.children || node.children.length === 0
      if (isLeaf || props.checkStrictly) {
        out.push({
          values: nextVals,
          labels: nextLbls,
          fullText: nextLbls.join(' / '),
          depth: nextVals.length,
        })
      }
      if (node.children?.length) {
        walk(node.children, nextVals, nextLbls)
      }
    }
  }
  walk(props.options, [], [])
  return out
})

const searchResults = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return []
  return flatPaths.value
    .filter((item) => item.fullText.toLowerCase().includes(q))
    .slice(0, 40)
})

const colsViewportStyle = computed(() => ({
  '--cas-col-w': `${COL_WIDTH}px`,
  '--cas-max-w': `${Math.max(1, props.maxVisibleCols) * COL_WIDTH}px`,
}))

const scrollColumnsToEnd = (smooth = true) => {
  nextTick(() => {
    const el = colsRef.value
    if (el) {
      const target = Math.max(0, el.scrollWidth - el.clientWidth)
      if (typeof el.scrollTo === 'function') {
        el.scrollTo({ left: target, behavior: smooth ? 'smooth' : 'auto' })
      } else {
        el.scrollLeft = target
      }
    }
    const crumbEl = crumbRef.value
    if (crumbEl) {
      const target = Math.max(0, crumbEl.scrollWidth - crumbEl.clientWidth)
      if (typeof crumbEl.scrollTo === 'function') {
        crumbEl.scrollTo({ left: target, behavior: smooth ? 'smooth' : 'auto' })
      } else {
        crumbEl.scrollLeft = target
      }
    }
  })
}

const scrollColumnsBy = (dir: -1 | 1) => {
  const el = colsRef.value
  if (!el) return
  const nextLeft = Math.max(0, el.scrollLeft + dir * COL_WIDTH)
  if (typeof el.scrollTo === 'function') {
    el.scrollTo({ left: nextLeft, behavior: 'smooth' })
  } else {
    el.scrollLeft = nextLeft
  }
}

const selectNode = (colIdx: number, node: CascaderNode) => {
  if (node.disabled) return
  const next = activePath.value.slice(0, colIdx)
  next.push(node.value)
  activePath.value = next
  if (!node.children || !node.children.length) {
    model.value = [...next]
    query.value = ''
    open.value = false
  } else {
    scrollColumnsToEnd(true)
  }
}

const confirmActivePath = () => {
  if (!activePath.value.length) return
  model.value = [...activePath.value]
  query.value = ''
  open.value = false
}

const jumpToLevel = (levelIdx: number) => {
  if (levelIdx < 0) {
    activePath.value = []
  } else {
    activePath.value = activePath.value.slice(0, levelIdx + 1)
  }
  scrollColumnsToEnd(true)
}

const pickSearchResult = (item: FlatPathOption) => {
  activePath.value = [...item.values]
  model.value = [...item.values]
  query.value = ''
  open.value = false
}

const openPanel = () => {
  open.value = !open.value
  if (open.value) {
    activePath.value = [...model.value]
    query.value = ''
    scrollColumnsToEnd(false)
  }
}

watch(
  () => model.value,
  (val) => {
    if (!open.value) activePath.value = [...val]
  },
)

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
      :title="fullDisplayLabel || placeholder"
      @click="openPanel"
    >
      <span v-if="triggerDisplayLabel" class="s-cas__val">{{ triggerDisplayLabel }}</span>
      <span v-else class="s-cas__placeholder">{{ placeholder }}</span>
      <div class="s-cas__right">
        <span v-if="isDeepSelection" class="s-cas__depth-pill sg-num" :title="fullDisplayLabel">
          {{ selectedLabels.length }}级
        </span>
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
        <div
          v-if="open"
          ref="panelRef"
          class="s-cas__panel"
          :style="[floatingStyle, colsViewportStyle]"
        >
          <!-- Instant Full-Path Search (jumps straight to any depth, e.g. Level 10) -->
          <div v-if="searchable" class="s-cas__search">
            <SIcon name="search" :size="14" class="s-cas__search-ico" />
            <input
              v-model="query"
              type="text"
              class="s-cas__search-input"
              :placeholder="searchPlaceholder"
              @keydown.esc="query ? (query = '') : (open = false)"
            />
            <button
              v-if="query"
              type="button"
              class="s-cas__search-clear"
              aria-label="清空搜索"
              @click="query = ''"
            >
              <SIcon name="x" :size="12" />
            </button>
          </div>

          <!-- Search Results List -->
          <div v-if="query.trim()" class="s-cas__results">
            <button
              v-for="item in searchResults"
              :key="item.values.join('/')"
              type="button"
              class="s-cas__res-item"
              :class="{ 'is-selected': item.values.join('/') === model.join('/') }"
              @click="pickSearchResult(item)"
            >
              <span class="s-cas__res-path">{{ item.fullText }}</span>
              <span class="s-cas__res-depth sg-num">{{ item.depth }}级</span>
            </button>
            <div v-if="!searchResults.length" class="s-cas__empty">
              未找到匹配「{{ query }}」的层级节点
            </div>
          </div>

          <!-- Multi-Column Deep Hierarchy Explorer -->
          <template v-else>
            <!-- Interactive Breadcrumb Bar for fast jump-back on deep trees -->
            <div v-if="activeLabels.length > 0 || columns.length > maxVisibleCols" class="s-cas__bar">
              <div ref="crumbRef" class="s-cas__crumbs">
                <button
                  type="button"
                  class="s-cas__crumb"
                  @click="jumpToLevel(-1)"
                >
                  全部
                </button>
                <template v-for="(lbl, idx) in activeLabels" :key="`${idx}-${lbl}`">
                  <span class="s-cas__crumb-sep">/</span>
                  <button
                    type="button"
                    class="s-cas__crumb"
                    :class="{ 'is-current': idx === activeLabels.length - 1 }"
                    @click="jumpToLevel(idx)"
                  >
                    {{ lbl }}
                  </button>
                </template>
              </div>
              <div class="s-cas__bar-tools">
                <span class="s-cas__bar-depth sg-num">L{{ columns.length }}</span>
                <template v-if="columns.length > maxVisibleCols">
                  <button
                    type="button"
                    class="s-cas__step"
                    aria-label="向左查看上级列"
                    @click="scrollColumnsBy(-1)"
                  >
                    <SIcon name="chevron-left" :size="13" />
                  </button>
                  <button
                    type="button"
                    class="s-cas__step"
                    aria-label="向右查看下级列"
                    @click="scrollColumnsBy(1)"
                  >
                    <SIcon name="chevron-right" :size="13" />
                  </button>
                </template>
                <button
                  v-if="checkStrictly && activePath.length"
                  type="button"
                  class="s-cas__confirm"
                  @click="confirmActivePath"
                >
                  选定
                </button>
              </div>
            </div>

            <!-- Auto-sliding column viewport (max N columns visible at once) -->
            <div ref="colsRef" class="s-cas__cols">
              <div v-for="(col, colIdx) in columns" :key="colIdx" class="s-cas__col">
                <div class="s-cas__col-head sg-num">第 {{ colIdx + 1 }} 级</div>
                <div class="s-cas__col-body">
                  <button
                    v-for="node in col"
                    :key="node.value"
                    type="button"
                    class="s-cas__opt"
                    :class="{
                      'is-active': activePath[colIdx] === node.value,
                      'is-disabled': node.disabled,
                    }"
                    :disabled="node.disabled"
                    :title="node.label"
                    @click="selectNode(colIdx, node)"
                  >
                    <span class="s-cas__opt-label">{{ node.label }}</span>
                    <SIcon v-if="node.children?.length" name="chevron-right" :size="13" class="s-cas__opt-ico" />
                    <SIcon
                      v-else-if="model[colIdx] === node.value && model.length === colIdx + 1"
                      name="check"
                      :size="14"
                      class="s-cas__check"
                    />
                  </button>
                </div>
              </div>
            </div>
          </template>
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
  min-width: 0;
}
.s-cas__label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}
.s-cas__trigger {
  width: 100%;
  min-width: 0;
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
.s-cas__val {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: left;
  font-size: 13.5px;
  color: var(--sg-text-primary);
}
.s-cas__placeholder {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: left;
  font-size: 13.5px;
  color: var(--sg-text-disabled);
}
.s-cas__right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  color: var(--sg-text-tertiary);
}
.s-cas__depth-pill {
  font-size: 11px;
  font-weight: 650;
  padding: 1px 6px;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  border: 1px solid var(--sg-primary-border);
}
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
  flex-direction: column;
  width: max-content;
  min-width: 240px;
  max-width: min(92vw, var(--cas-max-w, 468px));
  overflow: hidden;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-lg);
}

/* Search Bar */
.s-cas__search {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 10px;
  border-bottom: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-surface);
}
.s-cas__search-ico {
  color: var(--sg-text-tertiary);
  flex-shrink: 0;
}
.s-cas__search-input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  color: var(--sg-text-primary);
}
.s-cas__search-input::placeholder {
  color: var(--sg-text-disabled);
}
.s-cas__search-clear {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: none;
  background: var(--sg-bg-subtle);
  color: var(--sg-text-tertiary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* Search Results */
.s-cas__results {
  max-height: 240px;
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.s-cas__res-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 8px 10px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
}
.s-cas__res-item:hover {
  background: var(--sg-bg-subtle);
}
.s-cas__res-item.is-selected {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  font-weight: 600;
}
.s-cas__res-path {
  flex: 1;
  min-width: 0;
  line-height: 1.4;
  word-break: break-word;
}
.s-cas__res-depth {
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-bg-subtle);
  color: var(--sg-text-tertiary);
}
.s-cas__empty {
  padding: 20px 12px;
  text-align: center;
  font-size: 12.5px;
  color: var(--sg-text-tertiary);
}

/* Interactive Breadcrumb Bar */
.s-cas__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 8px;
  border-bottom: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-subtle);
}
.s-cas__crumbs {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 2px;
  overflow-x: auto;
  scrollbar-width: none;
}
.s-cas__crumbs::-webkit-scrollbar {
  display: none;
}
.s-cas__crumb {
  flex-shrink: 0;
  border: none;
  background: transparent;
  padding: 2px 5px;
  border-radius: 5px;
  font-family: var(--sg-font-sans);
  font-size: 11.5px;
  color: var(--sg-text-secondary);
  cursor: pointer;
  white-space: nowrap;
}
.s-cas__crumb:hover {
  background: var(--sg-bg-elevated);
  color: var(--sg-primary-600);
}
.s-cas__crumb.is-current {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  font-weight: 650;
}
.s-cas__crumb-sep {
  flex-shrink: 0;
  font-size: 10.5px;
  color: var(--sg-text-disabled);
}
.s-cas__bar-tools {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.s-cas__bar-depth {
  font-size: 10.5px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--sg-bg-elevated);
  color: var(--sg-primary-600);
  border: 1px solid var(--sg-border-subtle);
}
.s-cas__step {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-elevated);
  color: var(--sg-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.s-cas__step:hover {
  border-color: var(--sg-primary-300);
  color: var(--sg-primary-600);
}
.s-cas__confirm {
  height: 20px;
  padding: 0 7px;
  border-radius: 5px;
  border: none;
  background: var(--sg-primary-500);
  color: var(--sg-text-on-primary);
  font-family: var(--sg-font-sans);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

/* Sliding Column Viewport */
.s-cas__cols {
  display: flex;
  overflow-x: auto;
  scroll-behavior: smooth;
  max-width: 100%;
}
.s-cas__col {
  width: var(--cas-col-w, 156px);
  min-width: var(--cas-col-w, 156px);
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
}
.s-cas__col + .s-cas__col {
  border-left: 1px solid var(--sg-border-subtle);
}
.s-cas__col-head {
  padding: 5px 10px 4px;
  font-size: 10.5px;
  font-weight: 650;
  color: var(--sg-text-tertiary);
  background: var(--sg-bg-surface);
  border-bottom: 1px solid var(--sg-border-subtle);
}
.s-cas__col-body {
  max-height: 212px;
  overflow-y: auto;
  padding: 5px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.s-cas__opt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 7px 9px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  cursor: pointer;
  min-width: 0;
}
.s-cas__opt:hover:not(:disabled) { background: var(--sg-bg-subtle); }
.s-cas__opt.is-active {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  font-weight: 650;
}
.s-cas__opt.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.s-cas__opt-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: left;
}
.s-cas__opt-ico,
.s-cas__check {
  flex-shrink: 0;
}
.s-cas__check { color: var(--sg-primary-500); }
</style>

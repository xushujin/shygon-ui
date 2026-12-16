<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import SmSheet from './SmSheet.vue'
import SmIcon from './SmIcon.vue'

export interface MobileCasNode {
  label: string
  value: string
  disabled?: boolean
  children?: MobileCasNode[]
}

interface FlatMobilePath {
  labels: string[]
  fullText: string
  depth: number
}

const open = defineModel<boolean>('open', { default: false })
const selectedPath = defineModel<string[]>({ default: () => [] })

const props = withDefaults(
  defineProps<{
    title?: string
    options: MobileCasNode[]
    searchable?: boolean
    searchPlaceholder?: string
  }>(),
  {
    searchable: true,
    searchPlaceholder: '搜索任意层级路径直达…',
  },
)

const activeTab = ref(0)
const draft = ref<MobileCasNode[]>([])
const query = ref('')
const tabsRef = ref<HTMLElement | null>(null)

const scrollTabsToEnd = (smooth = true) => {
  nextTick(() => {
    const el = tabsRef.value
    if (!el) return
    const target = Math.max(0, el.scrollWidth - el.clientWidth)
    if (typeof el.scrollTo === 'function') {
      el.scrollTo({ left: target, behavior: smooth ? 'smooth' : 'auto' })
    } else {
      el.scrollLeft = target
    }
  })
}

const syncDraftFromSelected = () => {
  const nodes: MobileCasNode[] = []
  let list = props.options
  for (const label of selectedPath.value) {
    const found = list.find((n) => n.label === label || n.value === label)
    if (!found) break
    nodes.push(found)
    list = found.children ?? []
  }
  draft.value = nodes
  const last = nodes[nodes.length - 1]
  activeTab.value = !nodes.length ? 0 : last?.children?.length ? nodes.length : nodes.length - 1
  scrollTabsToEnd(false)
}

watch(open, (val) => {
  if (val) {
    query.value = ''
    syncDraftFromSelected()
  }
})

const currentList = computed(() => {
  if (activeTab.value === 0) return props.options
  return draft.value[activeTab.value - 1]?.children ?? []
})

const tabs = computed(() => {
  const list = draft.value.map((n) => n.label)
  const last = draft.value[draft.value.length - 1]
  if (!draft.value.length || last?.children?.length) {
    list.push('请选择')
  }
  return list
})

const flatPaths = computed<FlatMobilePath[]>(() => {
  const out: FlatMobilePath[] = []
  const walk = (nodes: MobileCasNode[], lbls: string[]) => {
    for (const node of nodes) {
      if (node.disabled) continue
      const nextLbls = [...lbls, node.label]
      if (!node.children || !node.children.length) {
        out.push({ labels: nextLbls, fullText: nextLbls.join(' / '), depth: nextLbls.length })
      } else {
        walk(node.children, nextLbls)
      }
    }
  }
  walk(props.options, [])
  return out
})

const searchResults = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return []
  return flatPaths.value.filter((item) => item.fullText.toLowerCase().includes(q)).slice(0, 30)
})

const pick = (node: MobileCasNode) => {
  if (node.disabled) return
  const next = draft.value.slice(0, activeTab.value)
  next.push(node)
  draft.value = next
  if (node.children?.length) {
    activeTab.value = next.length
    scrollTabsToEnd(true)
  } else {
    selectedPath.value = next.map((n) => n.label)
    query.value = ''
    open.value = false
  }
}

const pickSearch = (item: FlatMobilePath) => {
  selectedPath.value = [...item.labels]
  query.value = ''
  open.value = false
}
</script>

<template>
  <SmSheet
    v-model="open"
    :title="props.title ?? '级联区域选择'"
    :subtitle="`逐级点选或搜索直达 · 当前第 ${activeTab + 1} 级`"
  >
    <!-- Instant Full-Path Search for deep (e.g. 10-level) mobile trees -->
    <div v-if="searchable" class="sm-cas__search">
      <SmIcon name="search" :size="15" class="sm-cas__search-ico" />
      <input
        v-model="query"
        type="text"
        class="sm-cas__search-input"
        :placeholder="searchPlaceholder"
      />
      <button
        v-if="query"
        type="button"
        class="sm-cas__search-clear"
        aria-label="清空"
        @click="query = ''"
      >
        <SmIcon name="x" :size="12" />
      </button>
    </div>

    <!-- Search Results -->
    <div v-if="query.trim()" class="sm-cas__list">
      <button
        v-for="item in searchResults"
        :key="item.fullText"
        type="button"
        class="sm-cas__row sm-cas__row--res"
        @click="pickSearch(item)"
      >
        <span class="sm-cas__res-path">{{ item.fullText }}</span>
        <span class="sm-cas__depth sg-num">{{ item.depth }}级</span>
      </button>
      <div v-if="!searchResults.length" class="sm-cas__empty">
        未找到匹配「{{ query }}」的层级节点
      </div>
    </div>

    <template v-else>
      <div class="sm-cas__tabbar">
        <div ref="tabsRef" class="sm-cas__tabs">
          <button
            v-for="(t, i) in tabs"
            :key="`${i}-${t}`"
            type="button"
            class="sm-cas__tab"
            :class="{ 'is-active': activeTab === i }"
            @click="activeTab = i"
          >
            <span class="sm-cas__tab-lvl sg-num">L{{ i + 1 }}</span>
            <span>{{ t }}</span>
          </button>
        </div>
        <span class="sm-cas__badge sg-num">第 {{ activeTab + 1 }} 级</span>
      </div>

      <div class="sm-cas__list">
        <button
          v-for="node in currentList"
          :key="node.value"
          type="button"
          class="sm-cas__row"
          :class="{ 'is-picked': draft[activeTab]?.value === node.value, 'is-disabled': node.disabled }"
          :disabled="node.disabled"
          @click="pick(node)"
        >
          <span class="sm-cas__row-lbl">{{ node.label }}</span>
          <SmIcon
            v-if="draft[activeTab]?.value === node.value"
            name="check"
            :size="16"
            class="sm-cas__check"
          />
          <SmIcon v-else-if="node.children?.length" name="chevron-right" :size="15" />
        </button>
      </div>
    </template>
  </SmSheet>
</template>

<style scoped>
.sm-cas__search {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 12px;
  margin-bottom: 10px;
  border-radius: 12px;
  background: var(--sg-bg-inset);
  border: 1px solid var(--sg-border-subtle);
}
.sm-cas__search-ico {
  color: var(--sg-text-tertiary);
  flex-shrink: 0;
}
.sm-cas__search-input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-family: var(--sg-font-sans);
  font-size: 13px;
  color: var(--sg-text-primary);
}
.sm-cas__search-input::placeholder {
  color: var(--sg-text-disabled);
}
.sm-cas__search-clear {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: none;
  background: var(--sg-bg-surface);
  color: var(--sg-text-tertiary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.sm-cas__tabbar {
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid var(--sg-border-subtle);
  margin-bottom: 10px;
}
.sm-cas__tabs {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  overflow-x: auto;
  scrollbar-width: none;
  scroll-behavior: smooth;
}
.sm-cas__tabs::-webkit-scrollbar {
  display: none;
}
.sm-cas__tab {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 8px 2px 10px;
  border: none;
  border-bottom: 2.5px solid transparent;
  background: transparent;
  color: var(--sg-text-tertiary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
}
.sm-cas__tab-lvl {
  font-size: 10px;
  font-weight: 700;
  opacity: 0.7;
}
.sm-cas__tab.is-active {
  color: var(--sg-primary-600);
  border-bottom-color: var(--sg-primary-500);
}
.sm-cas__badge {
  flex-shrink: 0;
  font-size: 10.5px;
  font-weight: 650;
  padding: 2px 7px;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  margin-bottom: 4px;
}

.sm-cas__list {
  max-height: 240px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sm-cas__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 11px 12px;
  border-radius: 12px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 14px;
  text-align: left;
  cursor: pointer;
}
.sm-cas__row:active:not(:disabled) { background: var(--sg-bg-subtle); }
.sm-cas__row.is-picked {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  font-weight: 650;
}
.sm-cas__row.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.sm-cas__row-lbl {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sm-cas__row--res {
  font-size: 13px;
  align-items: flex-start;
}
.sm-cas__res-path {
  flex: 1;
  min-width: 0;
  line-height: 1.45;
  word-break: break-word;
}
.sm-cas__depth {
  flex-shrink: 0;
  font-size: 10.5px;
  font-weight: 650;
  padding: 2px 7px;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-bg-subtle);
  color: var(--sg-text-tertiary);
}
.sm-cas__empty {
  padding: 24px 12px;
  text-align: center;
  font-size: 13px;
  color: var(--sg-text-tertiary);
}
.sm-cas__check { color: var(--sg-primary-500); flex-shrink: 0; }
</style>

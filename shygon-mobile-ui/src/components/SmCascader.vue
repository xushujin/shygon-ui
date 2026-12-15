<script setup lang="ts">
import { ref, computed } from 'vue'
import SmSheet from './SmSheet.vue'
import SmIcon from './SmIcon.vue'

export interface MobileCasNode {
  label: string
  value: string
  children?: MobileCasNode[]
}

const open = defineModel<boolean>('open', { default: false })
const selectedPath = defineModel<string[]>({ default: () => [] })

const props = defineProps<{
  title?: string
  options: MobileCasNode[]
}>()

const activeTab = ref(0)
const draft = ref<MobileCasNode[]>([])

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

const pick = (node: MobileCasNode) => {
  const next = draft.value.slice(0, activeTab.value)
  next.push(node)
  draft.value = next
  if (node.children?.length) {
    activeTab.value = next.length
  } else {
    selectedPath.value = next.map((n) => n.label)
    open.value = false
  }
}
</script>

<template>
  <SmSheet v-model="open" :title="props.title ?? '级联区域选择'" subtitle="逐级点选自动完成回填">
    <div class="sm-cas__tabs">
      <button
        v-for="(t, i) in tabs"
        :key="t + i"
        type="button"
        class="sm-cas__tab"
        :class="{ 'is-active': activeTab === i }"
        @click="activeTab = i"
      >
        {{ t }}
      </button>
    </div>

    <div class="sm-cas__list">
      <button
        v-for="node in currentList"
        :key="node.value"
        type="button"
        class="sm-cas__row"
        :class="{ 'is-picked': draft[activeTab]?.value === node.value }"
        @click="pick(node)"
      >
        <span>{{ node.label }}</span>
        <SmIcon
          v-if="draft[activeTab]?.value === node.value"
          name="check"
          :size="16"
          class="sm-cas__check"
        />
        <SmIcon v-else-if="node.children?.length" name="chevron-right" :size="15" />
      </button>
    </div>
  </SmSheet>
</template>

<style scoped>
.sm-cas__tabs {
  display: flex;
  gap: 14px;
  border-bottom: 1px solid var(--sg-border-subtle);
  margin-bottom: 10px;
}
.sm-cas__tab {
  padding: 8px 2px 10px;
  border: none;
  border-bottom: 2.5px solid transparent;
  background: transparent;
  color: var(--sg-text-tertiary);
  font-family: var(--sg-font-sans);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}
.sm-cas__tab.is-active {
  color: var(--sg-primary-600);
  border-bottom-color: var(--sg-primary-500);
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
  padding: 11px 12px;
  border-radius: 12px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 14px;
  cursor: pointer;
}
.sm-cas__row:active { background: var(--sg-bg-subtle); }
.sm-cas__row.is-picked {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  font-weight: 650;
}
.sm-cas__check { color: var(--sg-primary-500); }
</style>

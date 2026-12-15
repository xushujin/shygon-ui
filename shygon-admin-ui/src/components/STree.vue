<script setup lang="ts">
import { ref } from 'vue'
import STreeNode, { type TreeNodeData } from './STreeNode.vue'

const selectedId = defineModel<string>('selected', { default: '' })
const checkedIds = defineModel<string[]>('checked', { default: () => [] })

const props = withDefaults(
  defineProps<{
    data: TreeNodeData[]
    checkable?: boolean
    defaultExpanded?: string[]
  }>(),
  {
    checkable: true,
    defaultExpanded: () => [],
  },
)

const expandedIds = ref<string[]>([...props.defaultExpanded])

const toggleExpand = (id: string) => {
  if (expandedIds.value.includes(id)) {
    expandedIds.value = expandedIds.value.filter((x) => x !== id)
  } else {
    expandedIds.value = [...expandedIds.value, id]
  }
}

const collectIds = (node: TreeNodeData): string[] => {
  const ids = [node.id]
  node.children?.forEach((c) => ids.push(...collectIds(c)))
  return ids
}

const toggleCheck = (node: TreeNodeData) => {
  const subtree = collectIds(node)
  const currentlyChecked = checkedIds.value.includes(node.id)
  if (currentlyChecked) {
    checkedIds.value = checkedIds.value.filter((id) => !subtree.includes(id))
  } else {
    const merged = new Set([...checkedIds.value, ...subtree])
    checkedIds.value = Array.from(merged)
  }
}
</script>

<template>
  <ul class="s-tree" role="tree">
    <STreeNode
      v-for="node in data"
      :key="node.id"
      :node="node"
      :level="0"
      :expanded-ids="expandedIds"
      :checked-ids="checkedIds"
      :selected-id="selectedId"
      :checkable="checkable"
      @toggle-expand="toggleExpand"
      @toggle-check="toggleCheck"
      @select="(id) => (selectedId = id)"
    />
  </ul>
</template>

<style scoped>
.s-tree {
  margin: 0;
  padding: 6px;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-subtle);
  box-shadow: inset 0 1px 0 var(--sg-rim-light);
}
</style>

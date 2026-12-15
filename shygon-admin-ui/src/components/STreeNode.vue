<script setup lang="ts">
import SIcon from './SIcon.vue'

export interface TreeNodeData {
  id: string
  label: string
  badge?: string | number
  children?: TreeNodeData[]
}

const props = defineProps<{
  node: TreeNodeData
  level: number
  expandedIds: string[]
  checkedIds: string[]
  selectedId: string
  checkable?: boolean
}>()

const emit = defineEmits<{
  toggleExpand: [id: string]
  toggleCheck: [node: TreeNodeData]
  select: [id: string]
}>()

const hasChildren = () => !!(props.node.children && props.node.children.length)
const isExpanded = () => props.expandedIds.includes(props.node.id)
const isChecked = () => props.checkedIds.includes(props.node.id)
</script>

<template>
  <li class="s-tn">
    <div
      class="s-tn__row"
      :class="{ 'is-selected': selectedId === node.id }"
      :style="{ paddingLeft: `${level * 18 + 8}px` }"
      @click="emit('select', node.id)"
    >
      <button
        v-if="hasChildren()"
        type="button"
        class="s-tn__exp"
        :class="{ 'is-open': isExpanded() }"
        aria-label="展开/收起"
        @click.stop="emit('toggleExpand', node.id)"
      >
        <SIcon name="chevron-right" :size="14" />
      </button>
      <span v-else class="s-tn__spacer" />

      <button
        v-if="checkable"
        type="button"
        class="s-tn__cb"
        :class="{ 'is-checked': isChecked() }"
        aria-label="勾选节点"
        @click.stop="emit('toggleCheck', node)"
      >
        <SIcon v-if="isChecked()" name="check" :size="11" :stroke-width="2.6" />
      </button>

      <SIcon
        :name="hasChildren() ? 'folder' : 'file'"
        :size="15"
        class="s-tn__icon"
        :class="{ 'is-folder': hasChildren() }"
      />

      <span class="s-tn__label">{{ node.label }}</span>
      <span v-if="node.badge !== undefined" class="s-tn__badge sg-num">{{ node.badge }}</span>
    </div>

    <div v-if="hasChildren()" class="s-tn__children-wrap" :class="{ 'is-open': isExpanded() }">
      <ul class="s-tn__children">
        <STreeNode
          v-for="child in node.children"
          :key="child.id"
          :node="child"
          :level="level + 1"
          :expanded-ids="expandedIds"
          :checked-ids="checkedIds"
          :selected-id="selectedId"
          :checkable="checkable"
          @toggle-expand="(id) => emit('toggleExpand', id)"
          @toggle-check="(n) => emit('toggleCheck', n)"
          @select="(id) => emit('select', id)"
        />
      </ul>
    </div>
  </li>
</template>

<style scoped>
.s-tn {
  list-style: none;
}

.s-tn__row {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding-right: 10px;
  border-radius: 9px;
  cursor: pointer;
  user-select: none;
  transition: background-color 140ms, color 140ms;
}
.s-tn__row:hover {
  background: var(--sg-bg-subtle);
}
.s-tn__row.is-selected {
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  font-weight: 600;
}

.s-tn__exp {
  width: 20px;
  height: 20px;
  border: none;
  background: transparent;
  color: var(--sg-text-tertiary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: transform 220ms var(--sg-ease-spring), color 140ms;
}
.s-tn__exp.is-open {
  transform: rotate(90deg);
  color: var(--sg-primary-500);
}
.s-tn__spacer {
  width: 20px;
  flex-shrink: 0;
}

.s-tn__cb {
  width: 16px;
  height: 16px;
  padding: 0;
  border-radius: 5px;
  border: 1.5px solid var(--sg-border-strong);
  background: var(--sg-bg-elevated);
  color: var(--sg-text-on-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 180ms var(--sg-ease-spring);
}
.s-tn__cb.is-checked {
  background: var(--sg-primary-500);
  border-color: var(--sg-primary-500);
}

.s-tn__icon {
  color: var(--sg-text-tertiary);
}
.s-tn__icon.is-folder {
  color: var(--sg-amber-500);
}
.s-tn__row.is-selected .s-tn__icon {
  color: var(--sg-primary-500);
}

.s-tn__label {
  flex: 1;
  font-size: 13px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.s-tn__badge {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--sg-bg-subtle);
  color: var(--sg-text-tertiary);
}

.s-tn__children-wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 240ms var(--sg-ease-out-expo);
}
.s-tn__children-wrap.is-open {
  grid-template-rows: 1fr;
}
.s-tn__children {
  overflow: hidden;
  margin: 0;
  padding: 0;
}
</style>

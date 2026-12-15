<script setup lang="ts">
import { ref, computed } from 'vue'
import SIcon from './SIcon.vue'

export interface TransferItem {
  key: string
  label: string
  tag?: string
}

const targetKeys = defineModel<string[]>({ default: () => [] })

const props = withDefaults(
  defineProps<{
    data: TransferItem[]
    leftTitle?: string
    rightTitle?: string
  }>(),
  {
    leftTitle: '可选组件',
    rightTitle: '已启用',
  },
)

const leftQuery = ref('')
const rightQuery = ref('')
const leftChecked = ref<string[]>([])
const rightChecked = ref<string[]>([])

const leftList = computed(() =>
  props.data.filter(
    (d) =>
      !targetKeys.value.includes(d.key) &&
      d.label.toLowerCase().includes(leftQuery.value.trim().toLowerCase()),
  ),
)

const rightList = computed(() =>
  props.data.filter(
    (d) =>
      targetKeys.value.includes(d.key) &&
      d.label.toLowerCase().includes(rightQuery.value.trim().toLowerCase()),
  ),
)

const toggle = (list: 'left' | 'right', key: string) => {
  const arr = list === 'left' ? leftChecked : rightChecked
  if (arr.value.includes(key)) arr.value = arr.value.filter((k) => k !== key)
  else arr.value = [...arr.value, key]
}

const moveRight = () => {
  if (!leftChecked.value.length) return
  targetKeys.value = [...targetKeys.value, ...leftChecked.value]
  leftChecked.value = []
}

const moveLeft = () => {
  if (!rightChecked.value.length) return
  targetKeys.value = targetKeys.value.filter((k) => !rightChecked.value.includes(k))
  rightChecked.value = []
}
</script>

<template>
  <div class="s-tr">
    <!-- Left Panel -->
    <div class="s-tr__panel">
      <header class="s-tr__head">
        <strong>{{ leftTitle }}</strong>
        <span class="sg-num">{{ leftChecked.length }} / {{ leftList.length }}</span>
      </header>
      <div class="s-tr__search">
        <SIcon name="search" :size="13" />
        <input v-model="leftQuery" type="text" placeholder="筛选…" />
      </div>
      <div class="s-tr__list">
        <button
          v-for="item in leftList"
          :key="item.key"
          type="button"
          class="s-tr__item"
          :class="{ 'is-checked': leftChecked.includes(item.key) }"
          @click="toggle('left', item.key)"
        >
          <span class="s-tr__cb">
            <SIcon v-if="leftChecked.includes(item.key)" name="check" :size="11" :stroke-width="2.6" />
          </span>
          <span class="s-tr__label">{{ item.label }}</span>
          <small v-if="item.tag">{{ item.tag }}</small>
        </button>
        <div v-if="!leftList.length" class="s-tr__empty">暂无可选项</div>
      </div>
    </div>

    <!-- Middle Controls -->
    <div class="s-tr__ops">
      <button
        type="button"
        class="s-tr__move"
        :disabled="!leftChecked.length"
        aria-label="移入右侧"
        @click="moveRight"
      >
        <SIcon name="chevron-right" :size="16" />
      </button>
      <button
        type="button"
        class="s-tr__move"
        :disabled="!rightChecked.length"
        aria-label="移回左侧"
        @click="moveLeft"
      >
        <SIcon name="chevron-left" :size="16" />
      </button>
    </div>

    <!-- Right Panel -->
    <div class="s-tr__panel">
      <header class="s-tr__head">
        <strong>{{ rightTitle }}</strong>
        <span class="sg-num">{{ rightChecked.length }} / {{ rightList.length }}</span>
      </header>
      <div class="s-tr__search">
        <SIcon name="search" :size="13" />
        <input v-model="rightQuery" type="text" placeholder="筛选…" />
      </div>
      <div class="s-tr__list">
        <button
          v-for="item in rightList"
          :key="item.key"
          type="button"
          class="s-tr__item"
          :class="{ 'is-checked': rightChecked.includes(item.key) }"
          @click="toggle('right', item.key)"
        >
          <span class="s-tr__cb">
            <SIcon v-if="rightChecked.includes(item.key)" name="check" :size="11" :stroke-width="2.6" />
          </span>
          <span class="s-tr__label">{{ item.label }}</span>
          <small v-if="item.tag">{{ item.tag }}</small>
        </button>
        <div v-if="!rightList.length" class="s-tr__empty">尚未启用</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.s-tr {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 44px minmax(0, 1fr);
  gap: 10px;
  align-items: center;
}

.s-tr__panel {
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-subtle);
  box-shadow: inset 0 1px 0 var(--sg-rim-light);
  overflow: hidden;
}

.s-tr__head {
  display: flex;
  justify-content: space-between;
  padding: 10px 12px;
  background: var(--sg-bg-subtle);
  border-bottom: 1px solid var(--sg-border-subtle);
  font-size: 12.5px;
}
.s-tr__head span { color: var(--sg-text-tertiary); }

.s-tr__search {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 11px;
  border-bottom: 1px solid var(--sg-border-subtle);
  color: var(--sg-text-tertiary);
}
.s-tr__search input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-size: 12.5px;
  color: var(--sg-text-primary);
}

.s-tr__list {
  height: 176px;
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.s-tr__item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 8px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
}
.s-tr__item:hover { background: var(--sg-bg-subtle); }
.s-tr__item.is-checked { background: var(--sg-primary-soft); }

.s-tr__cb {
  width: 15px;
  height: 15px;
  border-radius: 5px;
  border: 1.5px solid var(--sg-border-strong);
  background: var(--sg-bg-elevated);
  color: var(--sg-text-on-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.s-tr__item.is-checked .s-tr__cb {
  background: var(--sg-primary-500);
  border-color: var(--sg-primary-500);
}

.s-tr__label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.s-tr__item small {
  font-size: 11px;
  color: var(--sg-text-tertiary);
}

.s-tr__empty {
  margin: auto;
  font-size: 12px;
  color: var(--sg-text-tertiary);
}

.s-tr__ops {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.s-tr__move {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: var(--sg-primary-gradient);
  color: var(--sg-text-on-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: var(--sg-shadow-primary);
  transition: transform 150ms var(--sg-ease-spring), opacity 150ms;
}
.s-tr__move:active:not(:disabled) { transform: scale(0.9); }
.s-tr__move:disabled {
  background: var(--sg-bg-subtle);
  color: var(--sg-text-disabled);
  border-color: var(--sg-border-subtle);
  box-shadow: none;
  cursor: not-allowed;
}

@media (max-width: 640px) {
  .s-tr {
    grid-template-columns: 1fr;
  }
  .s-tr__ops {
    flex-direction: row;
    justify-content: center;
  }
}
</style>

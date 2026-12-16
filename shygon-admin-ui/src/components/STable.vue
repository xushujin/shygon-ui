<script setup lang="ts" generic="T extends Record<string, any>">
import { ref, computed } from 'vue'
import SIcon from './SIcon.vue'
import SSpin from './SSpin.vue'
import SEmpty from './SEmpty.vue'
import { useShygonConfig } from '../composables/useConfig'

export interface TableColumn {
  key: string
  title: string
  width?: string
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
  fixed?: 'left' | 'right'
}

const selectedKeys = defineModel<string[]>('selectedKeys', { default: () => [] })

const props = withDefaults(
  defineProps<{
    columns: TableColumn[]
    data: T[]
    rowKey?: string
    selectable?: boolean
    expandable?: boolean
    loading?: boolean
    striped?: boolean
    showToolbar?: boolean
    density?: 'compact' | 'default' | 'comfortable'
    emptyText?: string
  }>(),
  {
    rowKey: 'id',
    selectable: false,
    expandable: false,
    loading: false,
    striped: false,
    showToolbar: false,
    density: 'default',
  },
)

const emit = defineEmits<{
  rowClick: [row: T]
  sortChange: [payload: { key: string; order: 'asc' | 'desc' | null }]
}>()

const { locale } = useShygonConfig()

const sortKey = ref<string>('')
const sortOrder = ref<'asc' | 'desc' | null>(null)
const expandedKeys = ref<string[]>([])
const activeDensity = ref<'compact' | 'default' | 'comfortable'>(props.density)
const hiddenColKeys = ref<string[]>([])
const colMenuOpen = ref(false)

const visibleColumns = computed(() =>
  props.columns.filter((c) => !hiddenColKeys.value.includes(c.key)),
)

const toggleColumn = (key: string) => {
  if (hiddenColKeys.value.includes(key)) {
    hiddenColKeys.value = hiddenColKeys.value.filter((k) => k !== key)
  } else if (visibleColumns.value.length > 1) {
    hiddenColKeys.value = [...hiddenColKeys.value, key]
  }
}

const keyOf = (row: T, idx: number): string => String(row[props.rowKey] ?? idx)

const toggleSort = (col: TableColumn) => {
  if (!col.sortable) return
  if (sortKey.value !== col.key) {
    sortKey.value = col.key
    sortOrder.value = 'asc'
  } else if (sortOrder.value === 'asc') {
    sortOrder.value = 'desc'
  } else {
    sortKey.value = ''
    sortOrder.value = null
  }
  emit('sortChange', { key: sortKey.value, order: sortOrder.value })
}

const sortedData = computed(() => {
  if (!sortKey.value || !sortOrder.value) return props.data
  const key = sortKey.value
  const dir = sortOrder.value === 'asc' ? 1 : -1
  return [...props.data].sort((a, b) => {
    const va = a[key]
    const vb = b[key]
    if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir
    return String(va ?? '').localeCompare(String(vb ?? ''), 'zh-CN') * dir
  })
})

const allKeys = computed(() => sortedData.value.map((r, i) => keyOf(r, i)))
const allChecked = computed(
  () => allKeys.value.length > 0 && allKeys.value.every((k) => selectedKeys.value.includes(k)),
)
const indeterminate = computed(
  () => !allChecked.value && allKeys.value.some((k) => selectedKeys.value.includes(k)),
)

const toggleAll = () => {
  selectedKeys.value = allChecked.value ? [] : [...allKeys.value]
}

const toggleRow = (k: string) => {
  if (selectedKeys.value.includes(k)) {
    selectedKeys.value = selectedKeys.value.filter((x) => x !== k)
  } else {
    selectedKeys.value = [...selectedKeys.value, k]
  }
}

const toggleExpand = (k: string) => {
  if (expandedKeys.value.includes(k)) {
    expandedKeys.value = expandedKeys.value.filter((x) => x !== k)
  } else {
    expandedKeys.value = [...expandedKeys.value, k]
  }
}

const totalCols = computed(
  () => visibleColumns.value.length + (props.selectable ? 1 : 0) + (props.expandable ? 1 : 0),
)
</script>

<template>
  <SSpin :spinning="loading" :tip="locale.common.loading">
    <!-- Optional ProTable Density & Column Configurator Bar -->
    <div v-if="showToolbar" class="s-tbl-probar">
      <div class="s-tbl-probar__left">
        <slot name="toolbar" />
      </div>
      <div class="s-tbl-probar__right">
        <div class="s-tbl-dens" role="group" aria-label="表格密度">
          <button
            v-for="d in [
              { id: 'compact' as const, label: '紧凑' },
              { id: 'default' as const, label: '标准' },
              { id: 'comfortable' as const, label: '舒展' },
            ]"
            :key="d.id"
            type="button"
            :class="{ 'is-on': activeDensity === d.id }"
            @click="activeDensity = d.id"
          >
            {{ d.label }}
          </button>
        </div>

        <div class="s-tbl-cols">
          <button type="button" class="s-tbl-colbtn" @click="colMenuOpen = !colMenuOpen">
            <SIcon name="sliders" :size="13" />
            <span>列设置</span>
          </button>
          <Transition name="sg-modal">
            <div v-if="colMenuOpen" class="s-tbl-colmenu">
              <label v-for="col in columns" :key="col.key" class="s-tbl-colitem">
                <input
                  type="checkbox"
                  :checked="!hiddenColKeys.includes(col.key)"
                  @change="toggleColumn(col.key)"
                />
                <span>{{ col.title }}</span>
              </label>
            </div>
          </Transition>
        </div>
      </div>
    </div>

    <div class="s-tbl-wrap">
      <table class="s-tbl" :class="[`is-${activeDensity}`, { 'is-striped': striped }]">
        <thead>
          <tr>
            <th v-if="expandable" style="width: 38px" />
            <th v-if="selectable" style="width: 44px">
              <button
                type="button"
                class="s-tbl__cb"
                :class="{ 'is-checked': allChecked || indeterminate }"
                :aria-label="locale.table.selectAll"
                @click="toggleAll"
              >
                <SIcon v-if="indeterminate" name="minus" :size="12" :stroke-width="2.6" />
                <SIcon v-else-if="allChecked" name="check" :size="12" :stroke-width="2.6" />
              </button>
            </th>
            <th
              v-for="col in visibleColumns"
              :key="col.key"
              :style="{ width: col.width, textAlign: col.align ?? 'left' }"
              :class="{
                'is-sortable': col.sortable,
                'is-fixed-left': col.fixed === 'left',
                'is-fixed-right': col.fixed === 'right',
              }"
              @click="toggleSort(col)"
            >
              <span class="s-tbl__th-inner">
                <span>{{ col.title }}</span>
                <span v-if="col.sortable" class="s-tbl__sort" aria-hidden="true">
                  <i :class="{ 'is-on': sortKey === col.key && sortOrder === 'asc' }">▲</i>
                  <i :class="{ 'is-on': sortKey === col.key && sortOrder === 'desc' }">▼</i>
                </span>
              </span>
            </th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="!sortedData.length">
            <td :colspan="totalCols" style="padding: 18px 0">
              <SEmpty :title="emptyText ?? locale.table.emptyText" :description="locale.common.emptyDesc" />
            </td>
          </tr>

          <template v-for="(row, rIdx) in sortedData" :key="keyOf(row, rIdx)">
            <tr
              class="s-tbl__row"
              :class="{ 'is-selected': selectedKeys.includes(keyOf(row, rIdx)) }"
              @click="emit('rowClick', row)"
            >
              <td v-if="expandable" @click.stop>
                <button
                  type="button"
                  class="s-tbl__exp"
                  :class="{ 'is-open': expandedKeys.includes(keyOf(row, rIdx)) }"
                  aria-label="展开行"
                  @click="toggleExpand(keyOf(row, rIdx))"
                >
                  <SIcon name="chevron-right" :size="14" />
                </button>
              </td>
              <td v-if="selectable" @click.stop>
                <button
                  type="button"
                  class="s-tbl__cb"
                  :class="{ 'is-checked': selectedKeys.includes(keyOf(row, rIdx)) }"
                  @click="toggleRow(keyOf(row, rIdx))"
                >
                  <SIcon
                    v-if="selectedKeys.includes(keyOf(row, rIdx))"
                    name="check"
                    :size="12"
                    :stroke-width="2.6"
                  />
                </button>
              </td>
              <td
                v-for="col in visibleColumns"
                :key="col.key"
                :style="{ textAlign: col.align ?? 'left' }"
                :class="{
                  'is-fixed-left': col.fixed === 'left',
                  'is-fixed-right': col.fixed === 'right',
                }"
              >
                <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]" :index="rIdx">
                  {{ row[col.key] }}
                </slot>
              </td>
            </tr>

            <tr v-if="expandable && expandedKeys.includes(keyOf(row, rIdx))" class="s-tbl__expand-row">
              <td :colspan="totalCols">
                <div class="s-tbl__expand-box">
                  <slot name="expand" :row="row" :index="rIdx" />
                </div>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </SSpin>
</template>

<style scoped>
.s-tbl-probar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 11px;
  border-bottom: 1px solid var(--sg-border-subtle);
  background: var(--sg-bg-surface);
}
.s-tbl-probar__right {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
.s-tbl-dens {
  display: inline-flex;
  padding: 2px;
  border-radius: 7px;
  background: var(--sg-bg-inset);
}
.s-tbl-dens button {
  border: none;
  background: transparent;
  padding: 3px 8px;
  border-radius: 5px;
  font-family: var(--sg-font-sans);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--sg-text-secondary);
  cursor: pointer;
}
.s-tbl-dens button.is-on {
  background: var(--sg-bg-elevated);
  color: var(--sg-primary-600);
  box-shadow: var(--sg-shadow-xs);
}
.s-tbl-cols { position: relative; }
.s-tbl-colbtn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}
.s-tbl-colmenu {
  position: absolute;
  top: calc(100% + 5px);
  right: 0;
  z-index: 25;
  min-width: 148px;
  padding: 6px;
  border-radius: 10px;
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: var(--sg-shadow-lg);
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.s-tbl-colitem {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 7px;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
}
.s-tbl-colitem:hover { background: var(--sg-bg-subtle); }
.s-tbl-colitem input { accent-color: var(--sg-primary-500); }

.s-tbl.is-compact th,
.s-tbl.is-compact td { padding: 5px 9px; font-size: 12px; }
.s-tbl.is-comfortable th,
.s-tbl.is-comfortable td { padding: 12px 14px; font-size: 13.5px; }

.s-tbl-wrap {
  width: 100%;
  overflow-x: auto;
}

.s-tbl {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.s-tbl th {
  padding: 7px 10px;
  font-size: 11.5px;
  font-weight: 650;
  color: var(--sg-text-tertiary);
  background: var(--sg-bg-subtle);
  border-bottom: 1px solid var(--sg-border-subtle);
  white-space: nowrap;
  user-select: none;
}

.s-tbl th.is-sortable {
  cursor: pointer;
}
.s-tbl th.is-sortable:hover {
  color: var(--sg-primary-600);
}

.s-tbl__th-inner {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.s-tbl__sort {
  display: inline-flex;
  flex-direction: column;
  line-height: 0.72;
  font-size: 8px;
  color: var(--sg-text-disabled);
}
.s-tbl__sort i {
  font-style: normal;
  transition: color 140ms;
}
.s-tbl__sort i.is-on {
  color: var(--sg-primary-500);
}

.s-tbl td {
  padding: 7px 10px;
  border-bottom: 1px solid var(--sg-border-subtle);
  vertical-align: middle;
}

.s-tbl.is-striped .s-tbl__row:nth-child(even) {
  background: var(--sg-table-stripe);
}

.s-tbl__row {
  cursor: pointer;
  transition: background-color 140ms;
}
.s-tbl__row:hover {
  background: var(--sg-primary-50);
}
.s-tbl__row.is-selected {
  background: var(--sg-primary-soft);
}

.is-fixed-left {
  position: sticky;
  left: 0;
  z-index: 2;
  background: inherit;
}
.is-fixed-right {
  position: sticky;
  right: 0;
  z-index: 2;
  background: inherit;
}
.s-tbl th.is-fixed-left,
.s-tbl th.is-fixed-right {
  background: var(--sg-bg-subtle);
  z-index: 3;
}
.s-tbl td.is-fixed-left,
.s-tbl td.is-fixed-right {
  background: var(--sg-bg-surface);
}
.s-tbl__row:hover td.is-fixed-left,
.s-tbl__row:hover td.is-fixed-right {
  background: var(--sg-primary-50);
}

.s-tbl__cb {
  width: 18px;
  height: 18px;
  padding: 0;
  border-radius: 6px;
  border: 1.5px solid var(--sg-border-strong);
  background: var(--sg-bg-elevated);
  color: var(--sg-text-on-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 160ms, border-color 160ms, transform 200ms var(--sg-ease-spring);
}
.s-tbl__cb.is-checked {
  background: var(--sg-primary-500);
  border-color: var(--sg-primary-500);
  transform: scale(1.05);
}

.s-tbl__exp {
  width: 24px;
  height: 24px;
  padding: 0;
  border-radius: 7px;
  border: none;
  background: transparent;
  color: var(--sg-text-tertiary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 220ms var(--sg-ease-spring), color 150ms, background-color 150ms;
}
.s-tbl__exp:hover { background: var(--sg-bg-subtle); color: var(--sg-primary-600); }
.s-tbl__exp.is-open { transform: rotate(90deg); color: var(--sg-primary-500); }

.s-tbl__expand-row td {
  padding: 0 16px 14px 48px;
  background: var(--sg-bg-subtle);
}
.s-tbl__expand-box {
  padding: 12px 14px;
  border-radius: var(--sg-radius-md);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-subtle);
  font-size: 13px;
  color: var(--sg-text-secondary);
}
</style>

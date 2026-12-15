<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  SCard,
  SButton,
  SBadge,
  SInput,
  SSegmented,
  SAvatar,
  SDrawer,
  SProgress,
  SIcon,
} from '@/components'
import { useToast } from '@/composables/useToast'

interface ProjectRow {
  id: string
  name: string
  module: string
  owner: string
  ownerTone: 'tea' | 'amber' | 'clay' | 'mist' | 'moss'
  status: 'active' | 'review' | 'done'
  progress: number
  updatedAt: string
  summary: string
}

const { push } = useToast()

const rows = ref<ProjectRow[]>([
  {
    id: 'SG-101',
    name: '暖茶森绿主题引擎 v1.0',
    module: 'Design Tokens',
    owner: '林栖',
    ownerTone: 'tea',
    status: 'done',
    progress: 100,
    updatedAt: '今天 10:15',
    summary: '统一管理晨露亚麻与暮林松烟两套语义变量，零硬编码颜色。',
  },
  {
    id: 'SG-102',
    name: 'Web 管理后台工作台套件',
    module: 'shygon-admin-ui',
    owner: '沈砚',
    ownerTone: 'amber',
    status: 'active',
    progress: 86,
    updatedAt: '今天 09:40',
    summary: '包含可折叠暖沙侧栏、⌘K 指令面板、双曲线交互图表与高定表格。',
  },
  {
    id: 'SG-103',
    name: '移动端弹性抽屉与底栏',
    module: 'shygon-mobile-ui',
    owner: '顾清',
    ownerTone: 'mist',
    status: 'review',
    progress: 74,
    updatedAt: '昨天 18:22',
    summary: '针对单手拇指热区优化，内置手势下拉阻尼与悬浮指示胶囊。',
  },
  {
    id: 'SG-104',
    name: '微动效物理曲线校准',
    module: 'Motion Core',
    owner: '程木',
    ownerTone: 'clay',
    status: 'active',
    progress: 62,
    updatedAt: '昨天 15:08',
    summary: '校准开关拉伸、点赞微粒、卡片悬浮微抬与页面错峰进场节奏。',
  },
  {
    id: 'SG-105',
    name: '无障碍对比度与键盘导航',
    module: 'A11y Audit',
    owner: '苏禾',
    ownerTone: 'moss',
    status: 'done',
    progress: 100,
    updatedAt: '12 月 12 日',
    summary: '全量交互控件补齐 focus-visible 暖茶绿光环与 reduced-motion 降级。',
  },
])

const statusFilter = ref('all')
const search = ref('')
const selectedIds = ref<string[]>([])
const activeRow = ref<ProjectRow | null>(null)
const drawerOpen = ref(false)

const filterOptions = [
  { label: '全部', value: 'all' },
  { label: '进行中', value: 'active' },
  { label: '评审中', value: 'review' },
  { label: '已完成', value: 'done' },
]

const filteredRows = computed(() =>
  rows.value.filter((r) => {
    const matchStatus = statusFilter.value === 'all' || r.status === statusFilter.value
    const q = search.value.trim().toLowerCase()
    const matchText =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.id.toLowerCase().includes(q) ||
      r.owner.toLowerCase().includes(q) ||
      r.module.toLowerCase().includes(q)
    return matchStatus && matchText
  }),
)

const allSelected = computed(
  () =>
    filteredRows.value.length > 0 &&
    filteredRows.value.every((r) => selectedIds.value.includes(r.id)),
)

const toggleAll = () => {
  if (allSelected.value) {
    selectedIds.value = []
  } else {
    selectedIds.value = filteredRows.value.map((r) => r.id)
  }
}

const toggleOne = (id: string) => {
  if (selectedIds.value.includes(id)) {
    selectedIds.value = selectedIds.value.filter((i) => i !== id)
  } else {
    selectedIds.value = [...selectedIds.value, id]
  }
}

const openDetail = (row: ProjectRow) => {
  activeRow.value = row
  drawerOpen.value = true
}

const statusMeta = (s: ProjectRow['status']) => {
  if (s === 'done') return { label: '已交付', tone: 'moss' as const }
  if (s === 'review') return { label: '评审中', tone: 'amber' as const }
  return { label: '进行中', tone: 'primary' as const }
}

const batchArchive = () => {
  const count = selectedIds.value.length
  rows.value = rows.value.map((r) =>
    selectedIds.value.includes(r.id) ? { ...r, status: 'done', progress: 100 } : r,
  )
  selectedIds.value = []
  push({
    title: `已批量标记 ${count} 项为已交付`,
    description: '表格状态与进度条已实时同步更新。',
    tone: 'success',
  })
}
</script>

<template>
  <div class="tbl-page">
    <header class="tbl-page__head sg-stagger-in" style="--sg-index: 0">
      <div>
        <SBadge tone="primary" size="sm">Data Management</SBadge>
        <h1 class="tbl-page__title">高定数据列表</h1>
        <p class="tbl-page__desc">
          支持实时筛选、多选唤起底部深林批处理浮岛，以及点击单行滑出右侧详情抽屉。
        </p>
      </div>
      <SButton
        variant="primary"
        icon="plus"
        @click="push({ title: '新建记录草稿已就绪', description: '可在表单工作台快速录入项目参数。', tone: 'primary' })"
      >
        新建交付项
      </SButton>
    </header>

    <SCard padding="none" class="sg-stagger-in" style="--sg-index: 1">
      <!-- Toolbar -->
      <div class="tbl-toolbar">
        <SSegmented v-model="statusFilter" :options="filterOptions" size="sm" />
        <div class="tbl-toolbar__right">
          <SInput
            v-model="search"
            icon="search"
            size="sm"
            clearable
            placeholder="搜索编号、名称或负责人…"
            style="width: 240px"
          />
          <SButton
            variant="secondary"
            size="sm"
            icon="download"
            @click="push({ title: '已导出 CSV', description: `共导出 ${filteredRows.length} 条温暖格式记录。`, tone: 'info' })"
          >
            导出
          </SButton>
        </div>
      </div>

      <!-- Table -->
      <div class="tbl-scroll">
        <table class="s-table">
          <thead>
            <tr>
              <th style="width: 44px">
                <button
                  type="button"
                  class="s-check"
                  :class="{ 'is-checked': allSelected }"
                  aria-label="全选"
                  @click="toggleAll"
                >
                  <SIcon v-if="allSelected" name="check" :size="12" :stroke-width="2.6" />
                </button>
              </th>
              <th>编号 / 交付项</th>
              <th>所属模块</th>
              <th>负责人</th>
              <th>状态</th>
              <th style="width: 170px">完成度</th>
              <th>更新时间</th>
              <th style="text-align: right">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in filteredRows"
              :key="row.id"
              class="s-table__row"
              :class="{ 'is-selected': selectedIds.includes(row.id) }"
              @click="openDetail(row)"
            >
              <td @click.stop>
                <button
                  type="button"
                  class="s-check"
                  :class="{ 'is-checked': selectedIds.includes(row.id) }"
                  :aria-label="`选择 ${row.name}`"
                  @click="toggleOne(row.id)"
                >
                  <SIcon
                    v-if="selectedIds.includes(row.id)"
                    name="check"
                    :size="12"
                    :stroke-width="2.6"
                  />
                </button>
              </td>
              <td>
                <div class="row-title">
                  <span class="row-id sg-num">{{ row.id }}</span>
                  <strong>{{ row.name }}</strong>
                </div>
              </td>
              <td>
                <span class="row-module">{{ row.module }}</span>
              </td>
              <td>
                <div class="row-owner">
                  <SAvatar :name="row.owner" :tone="row.ownerTone" size="sm" />
                  <span>{{ row.owner }}</span>
                </div>
              </td>
              <td>
                <SBadge
                  :tone="statusMeta(row.status).tone"
                  dot
                  :pulse="row.status === 'active'"
                  size="sm"
                >
                  {{ statusMeta(row.status).label }}
                </SBadge>
              </td>
              <td>
                <SProgress
                  :value="row.progress"
                  :tone="row.progress === 100 ? 'moss' : row.status === 'review' ? 'amber' : 'primary'"
                  :height="6"
                />
              </td>
              <td class="row-time sg-num">{{ row.updatedAt }}</td>
              <td style="text-align: right" @click.stop>
                <SButton variant="ghost" size="sm" icon="eye" @click="openDetail(row)">
                  详情
                </SButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </SCard>

    <!-- Floating Warm Forest Batch Dock -->
    <Transition name="sg-modal">
      <div v-if="selectedIds.length > 0" class="batch-dock">
        <span class="batch-dock__count sg-num">已选中 {{ selectedIds.length }} 项</span>
        <div class="batch-dock__actions">
          <button type="button" class="batch-btn batch-btn--primary" @click="batchArchive">
            <SIcon name="check" :size="14" />
            标记为已交付
          </button>
          <button type="button" class="batch-btn" @click="selectedIds = []">
            取消选择
          </button>
        </div>
      </div>
    </Transition>

    <!-- Row Detail Drawer -->
    <SDrawer
      v-model="drawerOpen"
      :title="activeRow?.name ?? ''"
      :subtitle="activeRow ? `${activeRow.id} · ${activeRow.module}` : ''"
    >
      <div v-if="activeRow" class="detail-body">
        <div class="detail-pill-row">
          <SBadge :tone="statusMeta(activeRow.status).tone" dot>
            {{ statusMeta(activeRow.status).label }}
          </SBadge>
          <span class="detail-time">更新于 {{ activeRow.updatedAt }}</span>
        </div>

        <div class="detail-card">
          <h4>交付说明</h4>
          <p>{{ activeRow.summary }}</p>
        </div>

        <div class="detail-card">
          <h4>负责人与进度</h4>
          <div class="row-owner" style="margin-bottom: 14px">
            <SAvatar :name="activeRow.owner" :tone="activeRow.ownerTone" size="md" online />
            <div>
              <strong>{{ activeRow.owner }}</strong>
              <div style="font-size: 12px; color: var(--sg-text-tertiary)">Shygon 核心设计工程师</div>
            </div>
          </div>
          <SProgress :value="activeRow.progress" label="当前进度" tone="primary" />
        </div>
      </div>
      <template #footer>
        <SButton variant="secondary" @click="drawerOpen = false">关闭</SButton>
        <SButton
          variant="primary"
          icon="check"
          @click="
            if (activeRow) {
              activeRow.status = 'done';
              activeRow.progress = 100;
              drawerOpen = false;
              push({ title: '状态已更新', description: `${activeRow.name} 已标记交付。`, tone: 'success' });
            }
          "
        >
          确认交付
        </SButton>
      </template>
    </SDrawer>
  </div>
</template>

<style scoped>
.tbl-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.tbl-page__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.tbl-page__title {
  margin: 8px 0 6px;
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.tbl-page__desc {
  margin: 0;
  font-size: 13.5px;
  color: var(--sg-text-secondary);
}

.tbl-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 16px 20px;
  border-bottom: 1px solid var(--sg-border-subtle);
}

.tbl-toolbar__right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tbl-scroll {
  overflow-x: auto;
}

.s-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13.5px;
}

.s-table th {
  text-align: left;
  padding: 12px 16px;
  font-size: 12px;
  font-weight: 650;
  color: var(--sg-text-tertiary);
  background: var(--sg-bg-subtle);
  border-bottom: 1px solid var(--sg-border-subtle);
  white-space: nowrap;
}

.s-table td {
  padding: 14px 16px;
  border-bottom: 1px solid var(--sg-border-subtle);
  vertical-align: middle;
}

.s-table__row {
  cursor: pointer;
  transition: background-color 150ms var(--sg-ease-tactile);
}
.s-table__row:hover {
  background: var(--sg-primary-50);
}
.s-table__row.is-selected {
  background: var(--sg-primary-soft);
}
.s-table__row:last-child td {
  border-bottom: none;
}

.s-check {
  width: 18px;
  height: 18px;
  border-radius: 6px;
  border: 1.5px solid var(--sg-border-strong);
  background: var(--sg-bg-elevated);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--sg-text-on-primary);
  cursor: pointer;
  transition: background-color 180ms, border-color 180ms, transform 220ms var(--sg-ease-spring);
}
.s-check.is-checked {
  background: var(--sg-primary-500);
  border-color: var(--sg-primary-500);
  transform: scale(1.06);
}

.row-title {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.row-id {
  font-family: var(--sg-font-mono);
  font-size: 11px;
  color: var(--sg-text-tertiary);
}
.row-title strong {
  font-weight: 650;
  color: var(--sg-text-primary);
}

.row-module {
  font-family: var(--sg-font-mono);
  font-size: 12px;
  padding: 3px 8px;
  border-radius: 7px;
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
}

.row-owner {
  display: flex;
  align-items: center;
  gap: 8px;
}

.row-time {
  font-size: 12.5px;
  color: var(--sg-text-tertiary);
  white-space: nowrap;
}

/* Floating Batch Dock */
.batch-dock {
  position: fixed;
  left: 50%;
  bottom: 26px;
  transform: translateX(-50%);
  z-index: var(--sg-z-sticky);
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 10px 14px 10px 20px;
  border-radius: var(--sg-radius-pill);
  background: #1D3526;
  color: #F6F2E8;
  border: 1px solid rgba(255, 252, 244, 0.16);
  box-shadow: 0 18px 36px -8px rgba(18, 37, 25, 0.55);
}

.batch-dock__count {
  font-size: 13px;
  font-weight: 600;
}

.batch-dock__actions {
  display: flex;
  gap: 8px;
}

.batch-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 13px;
  border-radius: var(--sg-radius-pill);
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.08);
  color: #F6F2E8;
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 150ms, transform 150ms;
}
.batch-btn:hover {
  background: rgba(255, 255, 255, 0.16);
}
.batch-btn--primary {
  background: #55966B;
  border-color: transparent;
}
.batch-btn--primary:hover {
  background: #64A87B;
}

.detail-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.detail-pill-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.detail-time {
  font-size: 12px;
  color: var(--sg-text-tertiary);
}

.detail-card {
  padding: 16px;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-subtle);
  border: 1px solid var(--sg-border-subtle);
}

.detail-card h4 {
  margin: 0 0 8px;
  font-size: 13px;
  color: var(--sg-text-tertiary);
}
.detail-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
}
</style>

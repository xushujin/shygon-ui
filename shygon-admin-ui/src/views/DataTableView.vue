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
  STable,
  SPagination,
  SIcon,
  confirmModal,
  type TableColumn,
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

const columns: TableColumn[] = [
  { key: 'name', title: '编号 / 交付项', sortable: true },
  { key: 'module', title: '所属模块', sortable: true },
  { key: 'owner', title: '负责人' },
  { key: 'status', title: '状态' },
  { key: 'progress', title: '完成度', width: '170px', sortable: true },
  { key: 'updatedAt', title: '更新时间' },
  { key: 'actions', title: '操作', align: 'right', fixed: 'right' },
]

const rows = ref<ProjectRow[]>([
  {
    id: 'SG-101',
    name: '暖茶森绿主题引擎 v1.0',
    module: '@shygon/tokens',
    owner: '林栖',
    ownerTone: 'tea',
    status: 'done',
    progress: 100,
    updatedAt: '今天 10:15',
    summary: '统一管理晨露亚麻与暮林松烟两套语义变量与中英双语语言包。',
  },
  {
    id: 'SG-102',
    name: 'Web 管理后台工作台套件',
    module: '@shygon/admin-ui',
    owner: '沈砚',
    ownerTone: 'amber',
    status: 'active',
    progress: 92,
    updatedAt: '今天 09:40',
    summary: '含 66+ 组件、可调宽可排序二级侧栏、KeepAlive 多标签栏、STable 与 SForm 校验引擎。',
  },
  {
    id: 'SG-103',
    name: '移动端弹性抽屉与丝滑底栏',
    module: '@shygon/mobile-ui',
    owner: '顾清',
    ownerTone: 'mist',
    status: 'review',
    progress: 84,
    updatedAt: '昨天 18:22',
    summary: '含 58+ 组件、8 套触控图表、滚滑收起底栏、小火箭回顶与上拉加载列表。',
  },
  {
    id: 'SG-104',
    name: 'WAI-ARIA 焦点陷阱与浮层定位',
    module: 'A11y & Popper',
    owner: '程木',
    ownerTone: 'clay',
    status: 'active',
    progress: 78,
    updatedAt: '昨天 15:08',
    summary: 'SModal/SDrawer 焦点锁定与回还，SSelect/SDatePicker 视口自动翻转防裁切。',
  },
  {
    id: 'SG-105',
    name: 'Vitest 自动化测试与 CI 门禁',
    module: 'Quality Gate',
    owner: '苏禾',
    ownerTone: 'moss',
    status: 'done',
    progress: 100,
    updatedAt: '12 月 15 日',
    summary: '覆盖双端核心表单、表格、浮层与国际化单测，并接入 GitHub Actions CI。',
  },
])

const statusFilter = ref('all')
const search = ref('')
const selectedIds = ref<string[]>([])
const activeRow = ref<ProjectRow | null>(null)
const drawerOpen = ref(false)
const page = ref(1)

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

const openDetail = (row: ProjectRow) => {
  activeRow.value = row
  drawerOpen.value = true
}

const statusMeta = (s: ProjectRow['status']) => {
  if (s === 'done') return { label: '已交付', tone: 'moss' as const }
  if (s === 'review') return { label: '评审中', tone: 'amber' as const }
  return { label: '进行中', tone: 'primary' as const }
}

const batchArchive = async () => {
  const count = selectedIds.value.length
  const ok = await confirmModal({
    title: `确认批量交付 ${count} 项记录？`,
    content: '这是命令式 confirmModal() 演示：点击确认后会模拟 500ms 异步请求加载态。',
    confirmText: '确认交付',
    onOk: () => new Promise((r) => window.setTimeout(r, 500)),
  })
  if (!ok) return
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
        <SBadge tone="primary" size="sm">STable Component</SBadge>
        <h1 class="tbl-page__title">高定数据表格（STable）</h1>
        <p class="tbl-page__desc">
          已封装为通用复用组件：支持列排序、行展开、多选半选、固定操作列、命令式异步确认弹窗与多语言分页。
        </p>
      </div>
      <SButton
        variant="primary"
        icon="plus"
        @click="push({ title: '新建记录草稿已就绪', description: '可在表单工作台使用 SForm 校验录入。', tone: 'primary' })"
      >
        新建交付项
      </SButton>
    </header>

    <SCard padding="none" class="sg-stagger-in" style="--sg-index: 1">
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
            @click="push({ title: '已导出 CSV', description: `共导出 ${filteredRows.length} 条记录。`, tone: 'info' })"
          >
            导出
          </SButton>
        </div>
      </div>

      <STable
        v-model:selected-keys="selectedIds"
        :columns="columns"
        :data="filteredRows"
        selectable
        expandable
        striped
        @row-click="openDetail"
      >
        <template #cell-name="{ row }">
          <div class="row-title">
            <span class="row-id sg-num">{{ row.id }}</span>
            <strong>{{ row.name }}</strong>
          </div>
        </template>
        <template #cell-module="{ value }">
          <span class="row-module">{{ value }}</span>
        </template>
        <template #cell-owner="{ row }">
          <div class="row-owner">
            <SAvatar :name="row.owner" :tone="row.ownerTone" size="sm" />
            <span>{{ row.owner }}</span>
          </div>
        </template>
        <template #cell-status="{ row }">
          <SBadge
            :tone="statusMeta(row.status).tone"
            dot
            :pulse="row.status === 'active'"
            size="sm"
          >
            {{ statusMeta(row.status).label }}
          </SBadge>
        </template>
        <template #cell-progress="{ row }">
          <SProgress
            :value="row.progress"
            :tone="row.progress === 100 ? 'moss' : row.status === 'review' ? 'amber' : 'primary'"
            :height="6"
          />
        </template>
        <template #cell-updatedAt="{ value }">
          <span class="row-time sg-num">{{ value }}</span>
        </template>
        <template #cell-actions="{ row }">
          <SButton variant="ghost" size="sm" icon="eye" @click.stop="openDetail(row)">
            详情
          </SButton>
        </template>
        <template #expand="{ row }">
          <strong>交付摘要（{{ row.id }}）：</strong>{{ row.summary }}
        </template>
      </STable>

      <div class="tbl-footer">
        <SPagination v-model="page" :total="filteredRows.length * 12" :page-size="10" />
      </div>
    </SCard>

    <!-- Floating Warm Forest Batch Dock -->
    <Transition name="sg-modal">
      <div v-if="selectedIds.length > 0" class="batch-dock">
        <span class="batch-dock__count sg-num">已选中 {{ selectedIds.length }} 项</span>
        <div class="batch-dock__actions">
          <button type="button" class="batch-btn batch-btn--primary" @click="batchArchive">
            <SIcon name="check" :size="14" />
            批量交付（命令式确认）
          </button>
          <button type="button" class="batch-btn" @click="selectedIds = []">
            取消选择
          </button>
        </div>
      </div>
    </Transition>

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
.tbl-page { display: flex; flex-direction: column; gap: 20px; }
.tbl-page__head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.tbl-page__title { margin: 8px 0 6px; font-size: 26px; font-weight: 700; letter-spacing: -0.02em; }
.tbl-page__desc { margin: 0; font-size: 13.5px; color: var(--sg-text-secondary); }
.tbl-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 16px 20px;
  border-bottom: 1px solid var(--sg-border-subtle);
}
.tbl-toolbar__right { display: flex; align-items: center; gap: 10px; }
.tbl-footer {
  display: flex;
  justify-content: flex-end;
  padding: 14px 20px;
  border-top: 1px solid var(--sg-border-subtle);
}
.row-title { display: flex; flex-direction: column; gap: 2px; }
.row-id { font-family: var(--sg-font-mono); font-size: 11px; color: var(--sg-text-tertiary); }
.row-title strong { font-weight: 650; color: var(--sg-text-primary); }
.row-module {
  font-family: var(--sg-font-mono);
  font-size: 12px;
  padding: 3px 8px;
  border-radius: 7px;
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
}
.row-owner { display: flex; align-items: center; gap: 8px; }
.row-time { font-size: 12.5px; color: var(--sg-text-tertiary); white-space: nowrap; }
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
  background: #1B3B2B;
  color: #F4F7F3;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 18px 36px -8px rgba(18, 37, 25, 0.55);
}
.batch-dock__count { font-size: 13px; font-weight: 600; }
.batch-dock__actions { display: flex; gap: 8px; }
.batch-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 13px;
  border-radius: var(--sg-radius-pill);
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.08);
  color: #F4F7F3;
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.batch-btn--primary { background: #4A9A71; border-color: transparent; }
.detail-body { display: flex; flex-direction: column; gap: 16px; }
.detail-pill-row { display: flex; align-items: center; justify-content: space-between; }
.detail-time { font-size: 12px; color: var(--sg-text-tertiary); }
.detail-card {
  padding: 16px;
  border-radius: var(--sg-radius-lg);
  background: var(--sg-bg-subtle);
  border: 1px solid var(--sg-border-subtle);
}
.detail-card h4 { margin: 0 0 8px; font-size: 13px; color: var(--sg-text-tertiary); }
.detail-card p { margin: 0; font-size: 13.5px; line-height: 1.65; }
</style>

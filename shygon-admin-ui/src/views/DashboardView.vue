<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  SCard,
  SButton,
  SBadge,
  SSegmented,
  SSparkline,
  SChartArea,
  SProgress,
  SAvatar,
  SIcon,
} from '@/components'
import type { ChartPoint } from '@/components/SChartArea.vue'
import { useToast } from '@/composables/useToast'

const emit = defineEmits<{
  navigate: [view: string]
}>()

const { push } = useToast()

const range = ref('7d')
const rangeOptions = [
  { label: '近 7 日', value: '7d' },
  { label: '近 30 日', value: '30d' },
  { label: '本季度', value: 'q' },
]

const chartMap: Record<string, ChartPoint[]> = {
  '7d': [
    { label: '周一', primary: 62, secondary: 44 },
    { label: '周二', primary: 78, secondary: 52 },
    { label: '周三', primary: 71, secondary: 58 },
    { label: '周四', primary: 94, secondary: 64 },
    { label: '周五', primary: 112, secondary: 72 },
    { label: '周六', primary: 105, secondary: 79 },
    { label: '周日', primary: 128, secondary: 88 },
  ],
  '30d': [
    { label: '第 1 周', primary: 82, secondary: 56 },
    { label: '第 2 周', primary: 96, secondary: 65 },
    { label: '第 3 周', primary: 118, secondary: 78 },
    { label: '第 4 周', primary: 134, secondary: 92 },
    { label: '本周', primary: 152, secondary: 108 },
  ],
  q: [
    { label: '10 月', primary: 98, secondary: 68 },
    { label: '11 月', primary: 126, secondary: 84 },
    { label: '12 月', primary: 164, secondary: 112 },
  ],
}

const currentChart = computed(() => chartMap[range.value] ?? chartMap['7d'])

const kpis = [
  {
    label: '活跃工作空间',
    value: '2,846',
    delta: '+14.2%',
    positive: true,
    note: '较上周期新增 354 组',
    color: 'var(--sg-primary-500)',
    spark: [34, 42, 39, 55, 62, 58, 74, 86],
  },
  {
    label: '周均交互满意度',
    value: '96.4%',
    delta: '+2.8%',
    positive: true,
    note: '移动端与 Web 端综合评分',
    color: 'var(--sg-moss-500)',
    spark: [82, 85, 84, 89, 91, 93, 95, 96],
  },
  {
    label: '设计规范覆盖率',
    value: '89.5%',
    delta: '+6.1%',
    positive: true,
    note: '42 / 47 核心业务模块已接入',
    color: 'var(--sg-amber-500)',
    spark: [52, 58, 63, 67, 72, 79, 84, 90],
  },
  {
    label: '平均首屏响应',
    value: '184ms',
    delta: '-22ms',
    positive: true,
    note: '较基准提速 10.7%',
    color: 'var(--sg-mist-500)',
    spark: [240, 232, 224, 215, 210, 198, 192, 184],
  },
]

const tasks = ref([
  { id: 1, title: '完成暖茶森绿 Dark Mode 对比度校验 (WCAG AA)', tag: '视觉规范', tone: 'primary' as const, done: true },
  { id: 2, title: '评审移动端底部弹性抽屉 (SmSheet) 阻尼参数', tag: '动效细节', tone: 'amber' as const, done: false },
  { id: 3, title: '同步 Web 与 H5 共用 Token 至 v1.0 发行包', tag: '工程交付', tone: 'mist' as const, done: false },
  { id: 4, title: '微调数据表格多选悬浮条阴影与入场缓动', tag: 'Flat 2.0', tone: 'moss' as const, done: true },
])

const burstTaskId = ref<number | null>(null)
const taskSparks = [
  { tx: '-14px', ty: '-12px', color: 'var(--sg-primary-400)' },
  { tx: '14px', ty: '-12px', color: 'var(--sg-amber-500)' },
  { tx: '-16px', ty: '5px', color: 'var(--sg-moss-500)' },
  { tx: '16px', ty: '5px', color: 'var(--sg-primary-500)' },
  { tx: '0px', ty: '-17px', color: 'var(--sg-amber-500)' },
  { tx: '7px', ty: '14px', color: 'var(--sg-moss-500)' },
]

const toggleTask = (id: number) => {
  const item = tasks.value.find((t) => t.id === id)
  if (!item) return
  item.done = !item.done
  if (item.done) {
    burstTaskId.value = null
    window.requestAnimationFrame(() => {
      burstTaskId.value = id
      window.setTimeout(() => {
        if (burstTaskId.value === id) burstTaskId.value = null
      }, 540)
    })
  }
  push({
    title: item.done ? '已完成待办事项' : '已重新打开事项',
    description: item.title,
    tone: item.done ? 'success' : 'info',
  })
}

const activities = [
  { user: '林栖', tone: 'tea' as const, action: '发布了 @shygon/tokens v1.0 亚麻浅沙色板', time: '6 分钟前', online: true },
  { user: '沈砚', tone: 'amber' as const, action: '微调了 SSwitch 弹性按压拉伸曲线', time: '28 分钟前', online: true },
  { user: '顾清', tone: 'mist' as const, action: '上传了移动端首页与发现流交互原型', time: '1 小时前', online: false },
  { user: '程木', tone: 'clay' as const, action: '完成了 16 个核心组件的无障碍键盘聚焦校验', time: '3 小时前', online: true },
]
</script>

<template>
  <div class="dash">
    <!-- Warm Editorial Welcome Header -->
    <header class="dash__hero sg-stagger-in" style="--sg-index: 0">
      <div>
        <div class="dash__eyebrow">
          <SBadge tone="primary" dot pulse size="sm">Shygon Design System · v1.0</SBadge>
          <span class="dash__date">2026 年 12 月 14 日 · 晴暖微风</span>
        </div>
        <h1 class="dash__title">
          午安，林栖 <span class="dash__serif">Crafted with warmth.</span>
        </h1>
        <p class="dash__lead">
          以「暖茶森绿 × 亚麻浅沙」构筑低疲劳、高辨识度的扁平化 2.0 工作空间。
        </p>
      </div>
      <div class="dash__hero-actions">
        <SButton variant="secondary" icon="sparkles" @click="emit('navigate', 'charts')">
          数据图表中心
        </SButton>
        <SButton
          variant="primary"
          icon="palette"
          @click="emit('navigate', 'tokens')"
        >
          查看设计规范
        </SButton>
      </div>
    </header>

    <!-- 4 Tactile KPI Cards -->
    <section class="dash__kpis">
      <SCard
        v-for="(kpi, i) in kpis"
        :key="kpi.label"
        hoverable
        padding="md"
        class="sg-stagger-in"
        :style="{ '--sg-index': i + 1 }"
      >
        <div class="kpi-top">
          <span class="kpi-label">{{ kpi.label }}</span>
          <span class="kpi-delta sg-num">
            <SIcon name="arrow-up-right" :size="13" />
            {{ kpi.delta }}
          </span>
        </div>
        <div class="kpi-main">
          <div>
            <div class="kpi-value sg-num">{{ kpi.value }}</div>
            <div class="kpi-note">{{ kpi.note }}</div>
          </div>
          <SSparkline :data="kpi.spark" :color="kpi.color" :width="88" :height="32" />
        </div>
      </SCard>
    </section>

    <!-- Main Bento Grid -->
    <section class="dash__bento">
      <SCard
        title="跨端体验与活跃趋势"
        subtitle="悬浮曲线查看每日暖茶绿（活跃会话）与琥珀金（自然留存）对比"
        padding="md"
        class="sg-stagger-in"
        style="--sg-index: 5"
      >
        <template #extra>
          <SSegmented v-model="range" :options="rangeOptions" size="sm" />
        </template>
        <div class="chart-legend">
          <span class="chart-legend__item">
            <i style="background: var(--sg-primary-500)" />活跃会话 (k)
          </span>
          <span class="chart-legend__item">
            <i style="background: var(--sg-amber-500)" />自然留存 (k)
          </span>
        </div>
        <SChartArea :data="currentChart" unit="k" />
      </SCard>

      <!-- Signature Deep Tea Forest Focus Card -->
      <SCard variant="forest" padding="lg" hoverable class="forest-card sg-stagger-in" style="--sg-index: 6">
        <div class="forest-card__top">
          <span class="forest-pill">
            <SIcon name="leaf-seal" :size="15" />
            林间茶室 · Flat 2.0
          </span>
          <span class="forest-ver sg-num">98.2%</span>
        </div>
        <h3 class="forest-card__title">设计系统一致性健康度</h3>
        <p class="forest-card__desc">
          Web 管理端与移动端 H5 已通过同一套语义 Token 驱动，确保圆角、阴影、动效阻尼在双端高度统一。
        </p>

        <div class="forest-metrics">
          <div class="forest-metric">
            <div class="forest-metric__row">
              <span>Web 管理组件库</span>
              <span class="sg-num">66 / 66</span>
            </div>
            <div class="forest-bar"><span style="width: 100%" /></div>
          </div>
          <div class="forest-metric">
            <div class="forest-metric__row">
              <span>Mobile 移动端组件库</span>
              <span class="sg-num">58 / 58</span>
            </div>
            <div class="forest-bar"><span style="width: 100%" /></div>
          </div>
          <div class="forest-metric">
            <div class="forest-metric__row">
              <span>暗色「暮林松烟」适配</span>
              <span class="sg-num">96%</span>
            </div>
            <div class="forest-bar"><span style="width: 96%" /></div>
          </div>
        </div>

        <button type="button" class="forest-cta" @click="emit('navigate', 'components')">
          <span>进入组件交互实验室</span>
          <SIcon name="chevron-right" :size="16" />
        </button>
      </SCard>
    </section>

    <!-- Bottom Row: Interactive Tasks + Team Stream -->
    <section class="dash__bottom">
      <SCard
        title="细节打磨清单"
        subtitle="点击每一项体验即时状态反馈与微动效"
        padding="md"
        class="sg-stagger-in"
        style="--sg-index: 7"
      >
        <template #extra>
          <SBadge tone="moss" size="sm" class="sg-num">
            {{ tasks.filter((t) => t.done).length }} / {{ tasks.length }} 已完成
          </SBadge>
        </template>
        <ul class="task-list">
          <li
            v-for="item in tasks"
            :key="item.id"
            class="task-item"
            :class="{ 'is-done': item.done }"
            @click="toggleTask(item.id)"
          >
            <span class="task-check" :class="{ 'is-checked': item.done }">
              <SIcon v-if="item.done" name="check" :size="12" :stroke-width="2.6" />
              <template v-if="burstTaskId === item.id">
                <span
                  v-for="(s, sIdx) in taskSparks"
                  :key="sIdx"
                  class="task-spark"
                  :style="{ '--tx': s.tx, '--ty': s.ty, background: s.color }"
                />
              </template>
            </span>
            <span class="task-title">{{ item.title }}</span>
            <SBadge :tone="item.tone" size="sm">{{ item.tag }}</SBadge>
          </li>
        </ul>
      </SCard>

      <SCard
        title="团队协作动态"
        subtitle="近期跨端样式与动效迭代记录"
        padding="md"
        class="sg-stagger-in"
        style="--sg-index: 8"
      >
        <div class="stream">
          <div v-for="act in activities" :key="act.user + act.time" class="stream__item">
            <SAvatar :name="act.user" :tone="act.tone" :online="act.online" />
            <div class="stream__body">
              <div class="stream__line">
                <strong>{{ act.user }}</strong>
                <span>{{ act.action }}</span>
              </div>
              <div class="stream__time">
                <SIcon name="clock" :size="12" />
                <span>{{ act.time }}</span>
              </div>
            </div>
          </div>
        </div>
        <template #footer>
          <div class="stream__footer">
            <SProgress :value="89" label="本迭代设计交付进度" tone="primary" />
          </div>
        </template>
      </SCard>
    </section>
  </div>
</template>

<style scoped>
.dash {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.dash__hero {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.dash__eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.dash__date {
  font-size: 12.5px;
  color: var(--sg-text-tertiary);
}

.dash__title {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.2;
}

.dash__serif {
  font-family: var(--sg-font-serif);
  font-weight: 400;
  font-style: italic;
  font-size: 31px;
  color: var(--sg-primary-500);
  margin-left: 8px;
}

.dash__lead {
  margin: 7px 0 0;
  font-size: 13.5px;
  color: var(--sg-text-secondary);
}

.dash__hero-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.dash__kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.kpi-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.kpi-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}

.kpi-delta {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 11.5px;
  font-weight: 650;
  padding: 3px 8px;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-moss-soft);
  color: var(--sg-moss-600);
}

.kpi-main {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.kpi-value {
  font-size: 26px;
  font-weight: 750;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.kpi-note {
  margin-top: 6px;
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}

.dash__bento {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(300px, 1fr);
  gap: 18px;
}

.chart-legend {
  display: flex;
  gap: 18px;
  margin-bottom: 10px;
  font-size: 12px;
  color: var(--sg-text-secondary);
}

.chart-legend__item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.chart-legend__item i {
  width: 9px;
  height: 9px;
  border-radius: 3px;
  display: inline-block;
}

/* Forest Featured Card */
.forest-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.forest-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  padding: 5px 11px;
  border-radius: var(--sg-radius-pill);
  background: rgba(255, 252, 244, 0.12);
  border: 1px solid rgba(255, 252, 244, 0.16);
}

.forest-ver {
  font-size: 24px;
  font-weight: 750;
  color: #DFC08E;
}

.forest-card__title {
  margin: 0 0 6px;
  font-size: 18px;
  font-weight: 700;
}

.forest-card__desc {
  margin: 0 0 20px;
  font-size: 13px;
  line-height: 1.6;
  color: rgba(246, 242, 232, 0.78);
}

.forest-metrics {
  display: flex;
  flex-direction: column;
  gap: 13px;
  margin-bottom: 22px;
}

.forest-metric__row {
  display: flex;
  justify-content: space-between;
  font-size: 12.5px;
  margin-bottom: 6px;
  color: rgba(246, 242, 232, 0.88);
}

.forest-bar {
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  overflow: hidden;
}
.forest-bar span {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #9AD2AB, #E3BC82);
}

.forest-cta {
  width: 100%;
  height: 40px;
  padding: 0 16px;
  border-radius: var(--sg-radius-md);
  border: 1px solid rgba(255, 252, 244, 0.22);
  background: rgba(255, 252, 244, 0.12);
  color: #FCFBF7;
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: background-color 180ms, transform 180ms var(--sg-ease-tactile);
}
.forest-cta:hover {
  background: rgba(255, 252, 244, 0.20);
  transform: translateY(-1px);
}

/* Bottom Grid */
.dash__bottom {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.task-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 11px 12px;
  border-radius: var(--sg-radius-md);
  background: var(--sg-bg-subtle);
  border: 1px solid transparent;
  cursor: pointer;
  transition:
    background-color 160ms,
    border-color 160ms,
    transform 160ms var(--sg-ease-tactile);
}

.task-item:hover {
  background: var(--sg-bg-elevated);
  border-color: var(--sg-border-default);
  transform: translateX(2px);
}

.task-check {
  position: relative;
  width: 20px;
  height: 20px;
  border-radius: 7px;
  border: 1.5px solid var(--sg-border-strong);
  background: var(--sg-bg-elevated);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--sg-text-on-primary);
  transition: background-color 200ms, border-color 200ms, transform 240ms var(--sg-ease-spring);
}

.task-spark {
  position: absolute;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  pointer-events: none;
  animation: sg-pop-spark 500ms var(--sg-ease-out-expo) forwards;
}

.task-check.is-checked {
  background: var(--sg-primary-500);
  border-color: var(--sg-primary-500);
  transform: scale(1.06);
}

.task-title {
  flex: 1;
  font-size: 13.5px;
  color: var(--sg-text-primary);
  transition: color 180ms;
}

.task-item.is-done .task-title {
  color: var(--sg-text-tertiary);
  text-decoration: line-through;
}

.stream {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.stream__item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.stream__body {
  flex: 1;
  min-width: 0;
}

.stream__line {
  font-size: 13.5px;
  line-height: 1.45;
  color: var(--sg-text-secondary);
}
.stream__line strong {
  color: var(--sg-text-primary);
  margin-right: 6px;
}

.stream__time {
  margin-top: 3px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}

@media (max-width: 1120px) {
  .dash__kpis {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .dash__bento,
  .dash__bottom {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .dash__kpis {
    grid-template-columns: 1fr;
  }
  .dash__title {
    font-size: 22px;
  }
  .dash__serif {
    display: block;
    margin-left: 0;
    font-size: 24px;
  }
}
</style>

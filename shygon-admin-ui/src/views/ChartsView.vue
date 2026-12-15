<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  SCard,
  SBadge,
  SSegmented,
  SButton,
  SChartArea,
  SBarChart,
  SDonutChart,
  SRadarChart,
  SHeatmapChart,
  SFunnelChart,
  SGaugeChart,
} from '@/components'

const period = ref('month')
const gaugeScore = ref(94)

const areaSeries = computed(() =>
  period.value === 'month'
    ? [
        { label: '01日', primary: 72, secondary: 48 },
        { label: '05日', primary: 94, secondary: 60 },
        { label: '10日', primary: 88, secondary: 66 },
        { label: '15日', primary: 118, secondary: 79 },
        { label: '20日', primary: 132, secondary: 91 },
        { label: '25日', primary: 126, secondary: 98 },
        { label: '30日', primary: 158, secondary: 114 },
      ]
    : [
        { label: 'Q1', primary: 84, secondary: 55 },
        { label: 'Q2', primary: 112, secondary: 74 },
        { label: 'Q3', primary: 146, secondary: 98 },
        { label: 'Q4', primary: 184, secondary: 128 },
      ],
)

const barData = [
  { label: '周一', value: 64, tone: 'primary' as const },
  { label: '周二', value: 82, tone: 'moss' as const },
  { label: '周三', value: 74, tone: 'primary' as const },
  { label: '周四', value: 96, tone: 'amber' as const },
  { label: '周五', value: 112, tone: 'primary' as const },
  { label: '周六', value: 88, tone: 'mist' as const },
  { label: '周日', value: 104, tone: 'moss' as const },
]

const donutData = [
  { label: 'Web 管理后台', value: 52, color: 'var(--sg-primary-500)' },
  { label: '移动端 H5', value: 34, color: 'var(--sg-amber-500)' },
  { label: '小程序矩阵', value: 18, color: 'var(--sg-mist-500)' },
  { label: '大屏与文档', value: 12, color: 'var(--sg-moss-500)' },
]

const radarAxes = [
  { label: '温暖质感', current: 96, baseline: 72 },
  { label: '动效流畅', current: 94, baseline: 76 },
  { label: '组件覆盖', current: 95, baseline: 82 },
  { label: '暗色适配', current: 92, baseline: 70 },
  { label: '工程类型', current: 98, baseline: 84 },
  { label: '首屏性能', current: 91, baseline: 78 },
]

const funnelStages = [
  { label: '设计体系访问', value: 12400 },
  { label: '组件交互体验', value: 9380 },
  { label: '复制 Token 接入', value: 6420 },
  { label: '生产环境上线', value: 4280 },
  { label: '双端全量覆盖', value: 2940 },
]
</script>

<template>
  <div class="charts">
    <header class="charts__head sg-stagger-in" style="--sg-index: 0">
      <div>
        <SBadge tone="primary" dot pulse size="sm">Data Visualization · 8 Chart Types</SBadge>
        <h1 class="charts__title">数据可视化图表中心</h1>
        <p class="charts__desc">
          全套零第三方依赖自研 SVG 暖意图表：双曲线面积图、圆角柱状图、环形占比、六维雷达、活跃热力图、转化漏斗与半圆仪表盘。
        </p>
      </div>
      <SSegmented
        v-model="period"
        :options="[
          { label: '月度走势', value: 'month' },
          { label: '季度对比', value: 'quarter' },
        ]"
        size="sm"
      />
    </header>

    <!-- Row 1: Area Chart + Semicircle Gauge -->
    <section class="charts__row-2-1">
      <SCard
        title="SChartArea · 双曲线平滑面积图"
        subtitle="移动鼠标悬停查看垂直参考线与暖瓷数据浮窗"
        class="sg-stagger-in"
        style="--sg-index: 1"
      >
        <SChartArea
          :data="areaSeries"
          primary-label="活跃请求"
          secondary-label="留存均值"
          unit="k"
        />
      </SCard>

      <SCard
        title="SGaugeChart · 半圆健康仪表盘"
        subtitle="点击下方快捷分值感受指针弹簧摆动"
        class="sg-stagger-in"
        style="--sg-index: 2"
      >
        <div class="gauge-wrap">
          <SGaugeChart
            :value="gaugeScore"
            label="双端设计体验评分"
            :subtitle="gaugeScore >= 90 ? '卓越 · 达到一流视觉水准' : '良好 · 持续微调优化中'"
          />
          <div class="gauge-btns">
            <SButton size="sm" variant="ghost" @click="gaugeScore = 68">68 分</SButton>
            <SButton size="sm" variant="soft" @click="gaugeScore = 86">86 分</SButton>
            <SButton size="sm" variant="primary" @click="gaugeScore = 96">96 分</SButton>
          </div>
        </div>
      </SCard>
    </section>

    <!-- Row 2: Bar Chart + Donut Chart + Radar Chart -->
    <section class="charts__row-3">
      <SCard
        title="SBarChart · 暖调圆角柱状图"
        subtitle="悬浮单柱柔和聚焦对比"
        class="sg-stagger-in"
        style="--sg-index: 3"
      >
        <SBarChart :data="barData" unit="k" />
      </SCard>

      <SCard
        title="SDonutChart · 终端分布环形图"
        subtitle="悬停圆环或图例联动中心百分比"
        class="sg-stagger-in"
        style="--sg-index: 4"
      >
        <SDonutChart :data="donutData" center-label="接入模块" />
      </SCard>

      <SCard
        title="SRadarChart · 六维体验雷达图"
        subtitle="暖茶森绿（当前）vs 暖杉琥珀（行业基准）"
        class="sg-stagger-in"
        style="--sg-index: 5"
      >
        <SRadarChart :axes="radarAxes" :size="224" />
      </SCard>
    </section>

    <!-- Row 3: Heatmap + Funnel -->
    <section class="charts__row-2">
      <SCard
        title="SHeatmapChart · 16 周贡献热力矩阵"
        subtitle="采用 5 阶茶芽由浅入深色阶，悬停方格查看每日提交明细"
        class="sg-stagger-in"
        style="--sg-index: 6"
      >
        <SHeatmapChart :weeks="16" />
      </SCard>

      <SCard
        title="SFunnelChart · 设计体系落地转化漏斗"
        subtitle="自然渐变层级展示从访问到生产上线的留存比例"
        class="sg-stagger-in"
        style="--sg-index: 7"
      >
        <SFunnelChart :stages="funnelStages" />
      </SCard>
    </section>
  </div>
</template>

<style scoped>
.charts {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.charts__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.charts__title {
  margin: 8px 0 6px;
  font-size: 26px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.charts__desc {
  margin: 0;
  font-size: 13.5px;
  color: var(--sg-text-secondary);
}

.charts__row-2-1 {
  display: grid;
  grid-template-columns: minmax(0, 1.75fr) minmax(290px, 1fr);
  gap: 18px;
}

.charts__row-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.charts__row-2 {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 18px;
}

.gauge-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.gauge-btns {
  display: flex;
  gap: 8px;
}

@media (max-width: 1160px) {
  .charts__row-3 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .charts__row-2-1,
  .charts__row-2 {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .charts__row-3 {
    grid-template-columns: 1fr;
  }
}
</style>

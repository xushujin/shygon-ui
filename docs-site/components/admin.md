<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'

const sw = ref(true)
const cb1 = ref(true)
const cb2 = ref(false)
const radioVal = ref('tea')
const sliderVal = ref(72)
const rateVal = ref(4)
const numVal = ref(12)
const selectVal = ref('tea')
const autoVal = ref('')
const range = ref<[string, string]>(['2026-12-08', '2026-12-15'])
const pickedDate = ref('2026-12-18')
const pickedTime = ref('10:30')
const pickedColor = ref('#2F6E51')
const segVal = ref('all')
const tabVal = ref('design')
const activeStep = ref(1)
const page = ref(2)
const modalOpen = ref(false)
const drawerOpen = ref(false)
const splitRatio = ref(46)

// 10-level deep cascader demo
const deep10Path = ['global', 'apac', 'cn', 'east', 'zj', 'hz', 'xihu', 'wensan', 'bldg-a', 'f10-lab']
const casVal = ref<string[]>([...deep10Path])
const casOptions = [
  {
    label: '设计体系',
    value: 'design',
    children: [
      {
        label: '语义 Token',
        value: 'tokens',
        children: [
          { label: '暖茶森绿色板', value: 'color' },
          { label: '物理弹簧曲线', value: 'motion' },
        ],
      },
    ],
  },
  {
    label: '全球组织架构 (10级)',
    value: 'global',
    children: [
      {
        label: '亚太区',
        value: 'apac',
        children: [
          {
            label: '中国大区',
            value: 'cn',
            children: [
              {
                label: '华东片区',
                value: 'east',
                children: [
                  {
                    label: '浙江省',
                    value: 'zj',
                    children: [
                      {
                        label: '杭州市',
                        value: 'hz',
                        children: [
                          {
                            label: '西湖区',
                            value: 'xihu',
                            children: [
                              {
                                label: '文三路园区',
                                value: 'wensan',
                                children: [
                                  {
                                    label: 'A座研发楼',
                                    value: 'bldg-a',
                                    children: [
                                      { label: '10层设计系统实验室', value: 'f10-lab' },
                                      { label: '9层交互动效工坊', value: 'f9-motion' },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]

// Table demo
const selectedKeys = ref<string[]>(['SG-01'])
const tableCols = [
  { key: 'id', title: '编号', width: '90px' },
  { key: 'name', title: '组件模块', sortable: true },
  { key: 'owner', title: '负责人', width: '110px' },
  { key: 'progress', title: '完成度', width: '140px', sortable: true },
]
const tableRows = [
  { id: 'SG-01', name: 'SCascader 超深 10 级级联', owner: '林栖', progress: 100 },
  { id: 'SG-02', name: 'STable Pro 密度与列设置', owner: '沈砚', progress: 96 },
  { id: 'SG-03', name: 'SVirtualList 万行虚拟列表', owner: '顾清', progress: 92 },
  { id: 'SG-04', name: 'SChartArea 零依赖面积图', owner: '程木', progress: 100 },
]

// Virtual list demo
const hugeList = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  name: `Shygon 虚拟节点 #${String(i + 1).padStart(5, '0')}`,
  tag: i % 3 === 0 ? '暖茶绿' : i % 3 === 1 ? '暖琥珀' : '远山青',
}))

// Charts data
const chartData = [
  { label: '周一', primary: 68, secondary: 44 },
  { label: '周二', primary: 86, secondary: 58 },
  { label: '周三', primary: 79, secondary: 63 },
  { label: '周四', primary: 112, secondary: 78 },
  { label: '周五', primary: 136, secondary: 94 },
]
const barData = [
  { label: '基础', value: 8, tone: 'primary' as const },
  { label: '表单', value: 19, tone: 'moss' as const },
  { label: '展示', value: 24, tone: 'amber' as const },
  { label: '导航', value: 13, tone: 'mist' as const },
  { label: '反馈', value: 8, tone: 'primary' as const },
]
const donutData = [
  { label: 'Web 管理端', value: 72, color: 'var(--sg-primary-500)' },
  { label: 'Mobile H5', value: 62, color: 'var(--sg-amber-500)' },
  { label: '共享 Token', value: 18, color: 'var(--sg-mist-500)' },
]
const radarAxes = [
  { label: '温暖质感', current: 96, baseline: 72 },
  { label: '动效流畅', current: 95, baseline: 75 },
  { label: '组件覆盖', current: 94, baseline: 80 },
  { label: '暗色适配', current: 95, baseline: 70 },
  { label: '工程类型', current: 98, baseline: 78 },
  { label: '首屏性能', current: 93, baseline: 74 },
]

// Tree & Transfer
const treeSelected = ref('n-1-1')
const treeChecked = ref<string[]>(['n-1-1'])
const treeData = [
  {
    id: 'n-1',
    label: 'shygon-ui Monorepo',
    badge: 5,
    children: [
      { id: 'n-1-1', label: '@shygon/tokens (设计变量与 4 语言)' },
      { id: 'n-1-2', label: '@shygon/admin-ui (Web 72 组件)' },
      { id: 'n-1-3', label: '@shygon/mobile-ui (Mobile 62 组件)' },
    ],
  },
]
const transferVal = ref<string[]>(['t1', 't3'])
const transferData = [
  { key: 't1', label: 'SButton 触感按钮', tag: '基础' },
  { key: 't2', label: 'SCascader 10级级联', tag: '表单' },
  { key: 't3', label: 'STable Pro 表格', tag: '展示' },
  { key: 't4', label: 'SChartArea 面积图', tag: '图表' },
]

const adminDemoUrl = withBase('/demo/admin/')
</script>

# Web 管理端组件（`@shygon/admin-ui` · 72 组件）

> 本页所有交互卡片均由 **真实的 `@shygon/admin-ui` 组件实时渲染**，切换右上角暗/浅模式可立即联动「晨露亚麻 ↔ 暮林松烟」双主题。
>
> 想体验完整的二级可拖拽排序侧边栏、多标签工作栏、8 套图表中心、登录页与调音台？
> <a :href="adminDemoUrl" target="_blank" rel="noopener"><strong>👉 打开完整 Web 管理后台在线演示站 ↗</strong></a>

---

## 一、交互式核心组件演示

### 1. 基础按钮、徽章、头像与快捷键（`SButton` / `SBadge` / `SAvatar` / `SKbd` / `SCopyText`）

<div class="sg-demo-box">
  <div class="sg-demo-row" style="margin-bottom: 12px">
    <SButton variant="primary" icon="sparkles">暖茶主按钮</SButton>
    <SButton variant="secondary">暖瓷次按钮</SButton>
    <SButton variant="soft">浅茶柔和</SButton>
    <SButton variant="amber" icon="star">暖杉琥珀</SButton>
    <SButton variant="danger">陶土警示</SButton>
    <SButton variant="ghost">幽灵按钮</SButton>
  </div>
  <div class="sg-demo-row" style="margin-bottom: 12px">
    <SBadge tone="primary" dot pulse>在线运行</SBadge>
    <SBadge tone="moss" dot>已发布</SBadge>
    <SBadge tone="amber" dot>评审中</SBadge>
    <SBadge tone="clay" dot>需关注</SBadge>
    <SAvatar name="林栖" tone="tea" size="sm" online />
    <SAvatar name="沈砚" tone="amber" size="sm" online />
    <SAvatar name="顾清" tone="mist" size="sm" />
    <SKbd :keys="['⌘', 'K']" />
    <SCopyText text="npm install @shygon/admin-ui vue" code />
  </div>
  <SSplitter v-model="splitRatio" :height="96">
    <template #left>
      <div style="padding: 12px; font-size: 13px"><strong>左侧栏 {{ splitRatio }}%</strong><br />拖动中间手柄自由分栏</div>
    </template>
    <template #right>
      <div style="padding: 12px; font-size: 13px"><strong>右侧栏 {{ 100 - splitRatio }}%</strong><br />平滑响应拖拽比例</div>
    </template>
  </SSplitter>
</div>

### 2. 表单控件与 10 级超深级联（`SCascader` / `SSelect` / `SAutoComplete` / `SSwitch` / `SSlider` / `SRate`）

`SCascader` 内置 **全路径关键词直达搜索**、**顶部交互面包屑跳回**、**三栏自动滑移视窗** 与 **首尾智能折叠**（10 级路径自动折叠为 `首级 / … / 倒数二级 / 末级` + `10级` 徽章）：

<div class="sg-demo-box">
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; margin-bottom: 14px">
    <SCascader v-model="casVal" :options="casOptions" label="10 级超深路径级联选择器 (支持关键词搜索)" />
    <SSelect
      v-model="selectVal"
      label="可搜索下拉选择 (SSelect)"
      searchable
      :options="[
        { label: '暖茶森绿 (默认主色)', value: 'tea' },
        { label: '暖杉琥珀 (焦糖木质)', value: 'amber' },
        { label: '远山青雾 (冷静克制)', value: 'mist' },
      ]"
    />
    <SAutoComplete
      v-model="autoVal"
      label="智能联想输入 (SAutoComplete)"
      placeholder="输入 @shygon 试试…"
      :options="['@shygon/tokens', '@shygon/admin-ui', '@shygon/mobile-ui', '@shygon/nuxt', '@shygon/cli']"
    />
  </div>
  <div class="sg-demo-row" style="gap: 18px; margin-bottom: 12px">
    <SSwitch v-model="sw" label="弹性拉伸开关" />
    <SCheckbox v-model="cb1" label="暖光内描边" />
    <SCheckbox v-model="cb2" indeterminate label="半选态" />
    <SInputNumber v-model="numVal" :min="1" :max="99" />
    <SRate v-model="rateVal" />
  </div>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; align-items: center">
    <SRadioGroup
      v-model="radioVal"
      :options="[
        { label: '晨露亚麻', value: 'tea' },
        { label: '暖杉琥珀', value: 'amber' },
        { label: '深林静谧', value: 'forest' },
      ]"
    />
    <SSlider v-model="sliderVal" label="亚麻纸纹对比强度" unit="%" show-marks />
  </div>
</div>

### 3. 日期区间、时间、取色器与双向穿梭框（`SDateRangePicker` / `SDatePicker` / `STimePicker` / `SColorPicker` / `STransfer`）

<div class="sg-demo-box">
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; margin-bottom: 14px">
    <SDateRangePicker v-model="range" label="双月日期区间 (内置近 7/30/90 天)" />
    <SDatePicker v-model="pickedDate" label="单日历 (SDatePicker)" />
    <STimePicker v-model="pickedTime" label="双列时间 (STimePicker)" />
    <SColorPicker v-model="pickedColor" label="植物矿物取色器 (SColorPicker)" />
  </div>
  <STransfer v-model="transferVal" :data="transferData" />
</div>

### 4. 企业级表格 Pro、树形控件、万行虚拟列表与二维码（`STable` / `STree` / `SVirtualList` / `SQRCode`）

<div class="sg-demo-box">
  <div style="margin-bottom: 16px">
    <STable
      v-model:selected-keys="selectedKeys"
      :columns="tableCols"
      :data="tableRows"
      selectable
      striped
      show-toolbar
    >
      <template #cell-progress="{ value }">
        <SProgress :value="Number(value)" :height="6" />
      </template>
    </STable>
  </div>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; margin-bottom: 16px">
    <div>
      <div style="font-size: 12.5px; font-weight: 600; margin-bottom: 8px">STree 递归树形控件</div>
      <STree v-model:selected="treeSelected" v-model:checked="treeChecked" :data="treeData" :default-expanded="['n-1']" />
    </div>
    <div style="display: flex; align-items: center; justify-content: space-around">
      <SQRCode value="https://xushujin.github.io/shygon-ui/" :size="112" caption="Shygon 文档站" />
      <SQRCode value="https://xushujin.github.io/shygon-ui/demo/mobile/" :size="112" color="var(--sg-amber-600)" caption="移动端展台" />
    </div>
  </div>
  <div style="font-size: 12.5px; font-weight: 600; margin-bottom: 8px">SVirtualList · 10,000 行虚拟滚动（仅渲染视口附近 DOM）</div>
  <SVirtualList :items="hugeList" :item-height="40" :height="180" key-field="id">
    <template #default="{ item }">
      <div style="width: 100%; display: flex; justify-content: space-between; align-items: center; font-size: 13px">
        <strong class="sg-num">{{ item.name }}</strong>
        <SBadge tone="primary" size="sm">{{ item.tag }}</SBadge>
      </div>
    </template>
  </SVirtualList>
</div>

### 5. 零依赖 SVG 数据可视化套件（`SChartArea` / `SBarChart` / `SDonutChart` / `SGaugeChart` / `SRadarChart`）

<div class="sg-demo-box">
  <div style="margin-bottom: 16px">
    <SChartArea :data="chartData" unit="k" />
  </div>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; align-items: center">
    <SBarChart :data="barData" unit=" 枚" />
    <SDonutChart :data="donutData" center-label="总组件" />
    <SGaugeChart :value="94" label="设计体验健康度" subtitle="Flat 2.0 标杆" />
    <SRadarChart :axes="radarAxes" :size="200" />
  </div>
</div>

### 6. 导航与反馈浮层（`SSegmented` / `STabs` / `SSteps` / `SPagination` / `SAlert` / `SModal` / `SDrawer`）

<div class="sg-demo-box">
  <div class="sg-demo-row" style="margin-bottom: 12px">
    <SSegmented
      v-model="segVal"
      :options="[
        { label: '全部组件', value: 'all', badge: 72 },
        { label: '表单', value: 'form' },
        { label: '图表', value: 'chart' },
      ]"
    />
    <STabs
      v-model="tabVal"
      :items="[
        { label: '视觉层次', value: 'design', count: 4 },
        { label: '微动效', value: 'motion', count: 3 },
        { label: '无障碍', value: 'a11y' },
      ]"
    />
  </div>
  <div style="margin-bottom: 14px">
    <SSteps
      v-model="activeStep"
      :steps="[
        { title: '定义色板', description: '暖茶森绿与亚麻' },
        { title: '打磨质感', description: 'Flat 2.0 描边' },
        { title: '注入动效', description: '物理弹簧曲线' },
        { title: '双端交付', description: 'Admin + Mobile' },
      ]"
    />
  </div>
  <div style="margin-bottom: 12px">
    <SPagination v-model="page" :total="128" :page-size="10" />
  </div>
  <div style="margin-bottom: 12px">
    <SAlert tone="primary" title="晨露亚麻 / 暮林松烟双主题同步" description="点击右上角暗/浅色开关即可体验全套 72 个组件无缝切换。" />
  </div>
  <div class="sg-demo-row">
    <SButton variant="primary" @click="modalOpen = true">打开暖瓷弹窗 (SModal)</SButton>
    <SButton variant="secondary" @click="drawerOpen = true">滑出右侧抽屉 (SDrawer)</SButton>
    <STooltip content="深松烟暖黑微光提示" placement="top">
      <SButton variant="soft">悬停 Tooltip</SButton>
    </STooltip>
  </div>
</div>

<SModal v-model="modalOpen" title="Shygon Flat 2.0 暖瓷弹窗" subtitle="磨砂亚麻遮罩 + 有机弹簧缩放入场" width="420px">
  <p style="margin: 0; line-height: 1.7">支持 ESC 快捷键关闭、焦点陷阱与遮罩点击关闭，并自带深一阶暖米底操作区。</p>
  <template #footer>
    <SButton variant="ghost" @click="modalOpen = false">取消</SButton>
    <SButton variant="primary" @click="modalOpen = false">确认</SButton>
  </template>
</SModal>

<SDrawer v-model="drawerOpen" title="Shygon 右侧抽屉" subtitle="340ms Expo 丝滑舒展曲线">
  <p style="margin: 0; line-height: 1.7">适用于详情查看、表单编辑与配置调音面板，与全站 Token 实时联动。</p>
  <template #footer>
    <SButton variant="secondary" @click="drawerOpen = false">关闭</SButton>
    <SButton variant="primary" @click="drawerOpen = false">保存</SButton>
  </template>
</SDrawer>

---

## 二、全部 72 个组件 API 速查表

<!--@include: ../../docs/ADMIN_COMPONENTS.md-->

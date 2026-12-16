<script setup lang="ts">
import { ref } from 'vue'
import {
  SCard,
  SButton,
  SDivider,
  SKbd,
  SCopyText,
  SSplitter,
  SWatermark,
  SBadge,
  STag,
  SSwitch,
  SInput,
  SAutoComplete,
  STextarea,
  SSelect,
  SCascader,
  STransfer,
  SCheckbox,
  SRadioGroup,
  SInputNumber,
  SSlider,
  SRate,
  SDatePicker,
  SDateRangePicker,
  STimePicker,
  SColorPicker,
  SUpload,
  SForm,
  SFormItem,
  SVirtualList,
  confirmModal,
  SSegmented,
  STabs,
  SBreadcrumb,
  SSteps,
  SDropdown,
  SPagination,
  SProgress,
  SAvatar,
  SCollapse,
  STree,
  SImagePreview,
  SQRCode,
  SDescriptions,
  SStatistic,
  STimeline,
  SEmpty,
  SSkeleton,
  STooltip,
  SBarChart,
  SDonutChart,
  SAlert,
  SPopconfirm,
  SResult,
  SSpin,
  SModal,
  SDrawer,
} from '@/components'
import { useToast } from '@/composables/useToast'
import { useNotification } from '@/composables/useNotification'

const emit = defineEmits<{
  openCustomizer: []
  startTour: []
}>()

const { push } = useToast()
const { notify } = useNotification()

const category = ref('all')
const searchKw = ref('')
const categoryTabs = [
  { label: '全景展示', value: 'all', count: 72 },
  { label: '基础与通用', value: 'general', count: 8 },
  { label: '表单录入', value: 'form', count: 19 },
  { label: '数据展示', value: 'display', count: 24 },
  { label: '导航与主题', value: 'nav', count: 13 },
  { label: '反馈浮层', value: 'feedback', count: 8 },
]

const acVal = ref('')
const acOptions = [
  { value: '@shygon/admin-ui', hint: 'Web 72 组件' },
  { value: '@shygon/mobile-ui', hint: 'Mobile 62 组件' },
  { value: '@shygon/tokens', hint: '双主题设计底座' },
  { value: '@shygon/nuxt', hint: 'Nuxt 3 模块' },
  { value: '@shygon/cli', hint: 'CLI 脚手架' },
]

// SForm async validation playground
const demoFormRef = ref<InstanceType<typeof SForm> | null>(null)
const demoForm = ref({ project: '', email: '' })
const demoRules = {
  project: [
    { required: true, message: '请输入项目名称' },
    { min: 3, message: '项目名称至少 3 个字符' },
  ],
  email: [
    { required: true, message: '请输入协作邮箱' },
    { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '邮箱格式不正确' },
  ],
}
const submitDemoForm = async () => {
  const ok = await demoFormRef.value?.validate()
  if (ok) {
    push({ title: 'SForm 异步校验通过', description: `项目：${demoForm.value.project}`, tone: 'success' })
  }
}
const testImperativeConfirm = async () => {
  const ok = await confirmModal({
    title: '命令式 confirmModal() 演示',
    content: '无需在模板声明 <SModal>，支持异步 onOk 自动显示按钮加载态。',
    confirmText: '执行异步操作',
    onOk: () => new Promise((r) => window.setTimeout(r, 550)),
  })
  if (ok) push({ title: '命令式确认已执行', tone: 'success' })
}

const show = (cat: string, keywords = '') => {
  const matchCat = category.value === 'all' || category.value === cat
  const q = searchKw.value.trim().toLowerCase()
  const matchKw = !q || keywords.toLowerCase().includes(q)
  return matchCat && matchKw
}

// Interactive states
const isLoading = ref(false)
const triggerLoading = () => {
  isLoading.value = true
  window.setTimeout(() => {
    isLoading.value = false
    push({ title: '提交完成', description: 'Flat 2.0 触感按钮加载演示完成。', tone: 'success' })
  }, 1000)
}

const textVal = ref('Shygon 暖茶工作台')
const bioVal = ref('扁平化 2.0 不等于单薄平面，而是克制的 1px 暖光描边与温柔层次。')
const badInput = ref('')
const badError = ref('')
const testShake = () => {
  badError.value = ''
  window.requestAnimationFrame(() => {
    badError.value = '请输入至少 4 位有效编码（触发微震反馈）'
  })
}

const singleSel = ref('tea')
const multiSel = ref<string[]>(['flat2', 'spring'])
const selectOptions = [
  { label: '暖茶森绿 (Tea Forest)', value: 'tea', hint: '核心主品牌色系' },
  { label: '亚麻浅沙 (Linen Sand)', value: 'linen', hint: '温润底层画布' },
  { label: '暖杉琥珀 (Cedar Amber)', value: 'amber', hint: '情绪与高亮色' },
  { label: '温润陶土 (Terracotta)', value: 'clay', hint: '温和警示色' },
]
const tagOptions = [
  { label: '扁平化 2.0', value: 'flat2' },
  { label: '有机弹簧动效', value: 'spring' },
  { label: '同心圆角', value: 'radius' },
  { label: '双主题暖暗', value: 'dark' },
]

const cb1 = ref(true)
const cb2 = ref(false)
const cbIndet = ref(true)
const radioVal = ref('comfortable')
const radioCardVal = ref('pro')
const numVal = ref(16)
const sliderVal = ref(68)
const rateVal = ref(4)
const dateVal = ref('2026-12-14')
const dateRangeVal = ref<[string, string]>(['2026-12-08', '2026-12-15'])
const hugeRows = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  name: `Shygon 虚拟节点 #${String(i + 1).padStart(5, '0')}`,
  group: i % 3 === 0 ? '暖茶森绿' : i % 3 === 1 ? '暖杉琥珀' : '远山青雾',
}))
const timeVal = ref('09:30')
const pickedColor = ref('#2F6E51')
const statUsers = ref(12840)
const isSpinning = ref(false)
const wmText = ref('Shygon Studio · 林栖')
const splitRatio = ref(46)

const barData = [
  { label: '基础', value: 14, tone: 'primary' as const },
  { label: '表单', value: 26, tone: 'moss' as const },
  { label: '展示', value: 31, tone: 'amber' as const },
  { label: '导航', value: 16, tone: 'mist' as const },
  { label: '反馈', value: 18, tone: 'primary' as const },
]

const donutData = [
  { label: 'Web 管理端', value: 72, color: 'var(--sg-primary-500)' },
  { label: 'Mobile H5', value: 62, color: 'var(--sg-amber-500)' },
  { label: '共享 Token 组', value: 18, color: 'var(--sg-mist-500)' },
]

const sw1 = ref(true)
const sw2 = ref(false)

const tags = ref([
  { id: 1, label: '暖茶森绿', tone: 'primary' as const },
  { id: 2, label: '亚麻质感', tone: 'amber' as const },
  { id: 3, label: '弹簧阻尼', tone: 'moss' as const },
  { id: 4, label: '可关闭标签', tone: 'clay' as const },
])
const checkTag1 = ref(true)
const checkTag2 = ref(false)

const progressVal = ref(76)
const showSkel = ref(true)

const segVal = ref('all')
const tabVal = ref('design')
const activeStep = ref(1)
const currentPage = ref(3)

const modalOpen = ref(false)
const drawerOpen = ref(false)

// Advanced components state
const cascaderVal = ref<string[]>(['design', 'tokens', 'color'])
const deep10Path = [
  'global',
  'apac',
  'cn',
  'east',
  'zj',
  'hz',
  'xihu',
  'wensan',
  'bldg-a',
  'f10-lab',
]
const cascaderOptions = [
  {
    label: '设计体系',
    value: 'design',
    children: [
      {
        label: '语义 Token',
        value: 'tokens',
        children: [
          { label: '暖茶森绿色板', value: 'color' },
          { label: '同心圆角几何', value: 'radius' },
          { label: '物理弹簧曲线', value: 'motion' },
        ],
      },
      {
        label: '跨端套件',
        value: 'kits',
        children: [
          { label: 'Web 管理后台', value: 'admin' },
          { label: 'Mobile H5 端', value: 'mobile' },
        ],
      },
    ],
  },
  {
    label: '工程交付',
    value: 'eng',
    children: [
      {
        label: '质量保障',
        value: 'qa',
        children: [
          { label: 'TypeScript 严格模式', value: 'ts' },
          { label: '无障碍对比度', value: 'a11y' },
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
                                  {
                                    label: 'B座体验中心',
                                    value: 'bldg-b',
                                    children: [
                                      { label: '3层用户研究舱', value: 'f3-uxr' },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            label: '余杭区',
                            value: 'yuhang',
                            children: [
                              { label: '未来科技城园', value: 'future' },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                label: '华南片区',
                value: 'south',
                children: [{ label: '深圳湾研发中心', value: 'sz' }],
              },
            ],
          },
        ],
      },
    ],
  },
]

const transferTargets = ref<string[]>(['t1', 't3'])
const transferData = [
  { key: 't1', label: 'SButton 触感按钮', tag: '基础' },
  { key: 't2', label: 'SCascader 级联选择', tag: '表单' },
  { key: 't3', label: 'STree 树形控件', tag: '展示' },
  { key: 't4', label: 'SDatePicker 日期选择', tag: '表单' },
  { key: 't5', label: 'SImagePreview 大图画廊', tag: '展示' },
  { key: 't6', label: 'SCommandPalette 指令栏', tag: '导航' },
]

const treeSelected = ref('n-1-1')
const treeChecked = ref<string[]>(['n-1-1', 'n-1-2'])
const treeData = [
  {
    id: 'n-1',
    label: 'shygon-ui 工作区',
    badge: 3,
    children: [
      {
        id: 'n-1-1',
        label: 'packages/tokens (设计变量)',
        badge: 'v1.0',
      },
      {
        id: 'n-1-2',
        label: 'shygon-admin-ui (Web 72 组件)',
        children: [
          { id: 'n-1-2-1', label: 'components/STree.vue' },
          { id: 'n-1-2-2', label: 'components/SCascader.vue' },
        ],
      },
      {
        id: 'n-1-3',
        label: 'shygon-mobile-ui (Mobile 62 组件)',
      },
    ],
  },
]

const galleryArtworks = [
  {
    id: 'g1',
    title: '晨露亚麻 · Sage Linen',
    subtitle: '以清润亚麻与 1px 顶部天光描边构建低疲劳纸感表面。',
    bg: 'var(--sg-forest-grad)',
    accent: '#DFC08E',
    code: '#2F6E51',
  },
  {
    id: 'g2',
    title: '暖杉琥珀 · Cedar Amber',
    subtitle: '焦糖木质琥珀调点亮视觉情绪，与森绿形成温暖东方张力。',
    bg: 'linear-gradient(145deg, #C4833F 0%, #7C4E1F 100%)',
    accent: '#FBEFD9',
    code: '#C4833F',
  },
  {
    id: 'g3',
    title: '远山青雾 · Mountain Mist',
    subtitle: '克制优雅的远山青灰，为辅助指标与数据层次留出呼吸感。',
    bg: 'linear-gradient(145deg, #457780 0%, #26454B 100%)',
    accent: '#DCEFF2',
    code: '#457780',
  },
]

const collapseItems = [
  {
    key: 'c1',
    title: '什么是 Shygon 扁平化 2.0？',
    subtitle: 'Flat 2.0 · Tactile Warmth',
    content: '在保持扁平设计极简骨架的基础上，通过 1px 顶部暖光内描边、同心圆角几何与低饱和暖橄榄环境影，赋予控件精致的触感与明确层级。',
  },
  {
    key: 'c2',
    title: 'Web 端与移动端如何共享规范？',
    subtitle: '@shygon/tokens 单一真源',
    content: '双端共用同一套语义 CSS Variables（色彩、圆角、阴影、贝塞尔曲线），同时根据桌面鼠标精度与移动端拇指热区做差异化交互适配。',
  },
  {
    key: 'c3',
    title: '暗色模式为何采用「暮林松烟」而非纯黑？',
    subtitle: '低眼疲劳暖炭色板',
    content: '纯黑 #000000 在 OLED 屏幕与高对比白字下容易造成眩光拖影；#151814 深松木炭色搭配暖羊皮纸白文字，夜间阅读更温和。',
  },
]

const timelineNodes = [
  { title: '设计系统 v1.0 正式发布', time: '今天 10:30', description: 'Web 72 个组件 + Mobile 62 个组件全量通过类型与构建检查。', tone: 'primary' as const, pulse: true },
  { title: '完成双端弹簧动效曲线校准', time: '昨天 17:15', description: '统一 SSwitch、SmSheet 与滑动胶囊的回弹阻尼参数。', tone: 'amber' as const },
  { title: '确定「暖茶森绿 × 亚麻浅沙」主色盘', time: '12 月 10 日', description: '通过 WCAG AA 文本与控件对比度校验。', tone: 'moss' as const },
]
</script>

<template>
  <div class="studio">
    <div class="studio__bar sg-stagger-in" style="--sg-index: 0">
      <div class="studio__tabs">
        <STabs v-model="category" :items="categoryTabs" />
      </div>
      <SInput
        v-model="searchKw"
        icon="search"
        size="sm"
        clearable
        placeholder="搜索组件，如：日历、水印、树、颜色…"
        style="width: 240px"
      />
    </div>

    <div class="studio__grid">
      <!-- ==================== 1. 基础与通用 ==================== -->
      <SCard
        v-if="show('general', 'button 按钮 loading')"
        title="SButton · 扁平化 2.0 触感按钮"
        subtitle="主按钮含 3% 天光微渐变、1px 顶部暖光描边与按压微沉"
      >
        <div class="row">
          <SButton variant="primary" icon="sparkles">主按钮</SButton>
          <SButton variant="secondary" icon="layers">暖瓷次按钮</SButton>
          <SButton variant="soft">浅茶柔和</SButton>
          <SButton variant="amber" icon="star">暖杉琥珀</SButton>
          <SButton variant="danger" icon="trash">陶土警示</SButton>
          <SButton variant="ghost">幽灵按钮</SButton>
        </div>
        <SDivider dashed>尺寸与状态</SDivider>
        <div class="row">
          <SButton variant="primary" size="sm" pill>小号胶囊</SButton>
          <SButton variant="primary" :loading="isLoading" @click="triggerLoading">
            {{ isLoading ? '同步中…' : '体验 Loading' }}
          </SButton>
          <SButton variant="secondary" size="lg" icon-right="chevron-right">大号引导</SButton>
          <SButton variant="secondary" disabled>禁用态</SButton>
        </div>
      </SCard>

      <SCard
        v-if="show('general', 'divider card 分割线 卡片 watermark 水印')"
        title="SDivider & SWatermark · 分割线与防泄密水印"
        subtitle="支持水平/竖直分割线，以及 Canvas/SVG 企业级温暖对角水印容器"
      >
        <SWatermark :text="wmText" subtext="CONFIDENTIAL · FLAT 2.0">
          <div style="padding: 16px; background: var(--sg-bg-subtle); border-radius: 12px">
            <p class="copy" style="margin-bottom: 10px">
              此区域包裹在 <code>SWatermark</code> 容器内，自动铺陈斜向暖茶绿水印且不遮挡鼠标点击。
            </p>
            <SInput v-model="wmText" size="sm" label="实时修改水印文案" />
          </div>
        </SWatermark>
        <SDivider align="center" dashed>亚麻虚线分割</SDivider>
        <div class="row" style="font-size: 13px; color: var(--sg-text-secondary)">
          <span>暖茶森绿</span>
          <SDivider orientation="vertical" />
          <span>亚麻浅沙</span>
          <SDivider orientation="vertical" dashed />
          <span>扁平化 2.0</span>
        </div>
      </SCard>

      <SCard
        v-if="show('general', 'splitter kbd 分栏 拖拽 快捷键 按键')"
        title="SSplitter & SKbd · 可拖拽分栏与微立体按键"
        subtitle="拖动中间暖瓷手柄自由调节左右面板比例；下方为 Flat 2.0 键盘按键胶囊"
      >
        <SSplitter v-model="splitRatio" height="148px">
          <template #left="{ ratio }">
            <strong style="font-size: 13px">左侧面板 · {{ ratio }}%</strong>
            <p class="copy" style="margin-top: 6px">拖拽中缝手柄可平滑调节宽度并实时响应。</p>
          </template>
          <template #right="{ ratio }">
            <strong style="font-size: 13px">右侧面板 · {{ ratio }}%</strong>
            <p class="copy" style="margin-top: 6px">常用于邮件列表、代码对照或双栏工作流。</p>
          </template>
        </SSplitter>
        <SDivider dashed>快捷键胶囊 (SKbd) 与一键复制 (SCopyText)</SDivider>
        <div class="row" style="gap: 12px; font-size: 12.5px; color: var(--sg-text-secondary)">
          <span class="row" style="gap: 6px"><SKbd :keys="['⌘', 'K']" /> 指令面板</span>
          <SCopyText text="npm install @shygon/admin-ui vue" code @copy="push({ title: '安装命令已复制', tone: 'success' })" />
        </div>
      </SCard>

      <!-- ==================== 2. 表单录入 ==================== -->
      <SCard
        v-if="show('form', 'form validate 表单 校验 异步')"
        title="SForm & SFormItem · 声明式表单校验引擎"
        subtitle="支持必填、长度、正则与异步 validator 规则，提供 validate() / resetFields() 实例方法"
      >
        <SForm ref="demoFormRef" :model="demoForm" :rules="demoRules" @submit="submitDemoForm">
          <SFormItem prop="project" label="项目代号">
            <SInput v-model="demoForm.project" placeholder="至少 3 个字符，留空提交试试" clearable />
          </SFormItem>
          <SFormItem prop="email" label="负责人邮箱">
            <SInput v-model="demoForm.email" placeholder="例如 team@shygon.design" clearable />
          </SFormItem>
          <div class="row" style="justify-content: flex-end">
            <SButton size="sm" variant="ghost" @click="demoFormRef?.resetFields()">重置表单</SButton>
            <SButton size="sm" variant="primary" type="submit" icon="check">提交并校验</SButton>
          </div>
        </SForm>
      </SCard>

      <SCard
        v-if="show('form', 'select autocomplete 下拉 联想 单选 多选 搜索')"
        title="SSelect & SAutoComplete · 下拉选择与智能联想"
        subtitle="支持单选/多选/搜索、关键词高亮联想与防裁切视口定位"
      >
        <div class="stack">
          <SAutoComplete v-model="acVal" :options="acOptions" label="包名智能联想 (SAutoComplete)" />
          <SSelect
            v-model="singleSel"
            :options="selectOptions"
            label="品牌主色倾向（支持搜索）"
            searchable
          />
          <SSelect
            v-model="multiSel"
            :options="tagOptions"
            label="启用的设计特性（多选标签）"
            multiple
          />
        </div>
      </SCard>

      <SCard
        v-if="show('form', 'date time color range 日期 区间 时间 颜色 评分 数字')"
        title="SDatePicker, SDateRangePicker, STimePicker & SColorPicker"
        subtitle="自研双月区间日历（内置近7/30/90天快捷项）、单日历、双列时间与取色器"
      >
        <div class="stack">
          <SDateRangePicker v-model="dateRangeVal" label="双月日期区间 (SDateRangePicker)" />
          <div class="row" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">
            <SDatePicker v-model="dateVal" label="发布日期 (SDatePicker)" />
            <STimePicker v-model="timeVal" label="发布时间 (STimePicker)" />
          </div>
          <div class="row" style="justify-content: space-between; align-items: flex-end">
            <SColorPicker v-model="pickedColor" label="主题取色 (SColorPicker)" />
            <div>
              <div class="mini-label">步进数字 (SInputNumber)</div>
              <SInputNumber v-model="numVal" :min="4" :max="32" :step="2" suffix="px" />
            </div>
          </div>
          <div>
            <div class="mini-label">暖杉琥珀评分 (SRate)</div>
            <SRate v-model="rateVal" :texts="['待优化', '一般', '良好', '精致', '惊艳']" />
          </div>
        </div>
      </SCard>

      <SCard
        v-if="show('form', 'input textarea 输入 文本 校验')"
        title="SInput & STextarea · 输入框与多行文本"
        subtitle="茶绿柔光聚焦环、字数统计与校验微震"
      >
        <div class="stack">
          <SInput v-model="textVal" label="工作空间名称" icon="compass" clearable />
          <STextarea v-model="bioVal" label="设计理念描述" :maxlength="120" show-count :rows="2" />
          <div class="row" style="align-items: flex-start">
            <SInput
              v-model="badInput"
              label="校验错误微震演示"
              placeholder="点击右侧触发微震"
              :error="badError"
              style="flex: 1"
            />
            <SButton variant="danger" style="margin-top: 22px" @click="testShake">触发校验</SButton>
          </div>
        </div>
      </SCard>

      <SCard
        v-if="show('form', 'checkbox radio 多选 单选')"
        title="SCheckbox & SRadioGroup · 多选与单选组"
        subtitle="支持半选态、圆点弹簧弹出与卡片式单选"
      >
        <div class="stack">
          <div class="row">
            <SCheckbox v-model="cb1" label="启用暖光描边" />
            <SCheckbox v-model="cb2" label="静谧模式" />
            <SCheckbox v-model="cbIndet" indeterminate label="半选态示例" />
          </div>
          <SDivider />
          <SRadioGroup
            v-model="radioVal"
            :options="[
              { label: '舒展呼吸', value: 'spacious' },
              { label: '平衡标准', value: 'comfortable' },
              { label: '高密紧凑', value: 'compact' },
            ]"
          />
          <SRadioGroup
            v-model="radioCardVal"
            variant="card"
            :options="[
              { label: '标准工作区', value: 'std', description: '适合中小型研发团队' },
              { label: '旗舰设计套件', value: 'pro', description: '全量双端 Token 与动效' },
            ]"
          />
        </div>
      </SCard>

      <SCard
        v-if="show('form', 'slider switch 滑块 开关')"
        title="SSlider & SSwitch · 滑块与弹性拉伸开关"
        subtitle="拖动滑块浮现深松气泡数值；长按开关观察滑块弹性拉长"
      >
        <div class="stack">
          <SSlider v-model="sliderVal" label="亚麻纸纹对比强度" unit="%" show-marks />
          <SDivider />
          <div class="row" style="gap: 24px">
            <SSwitch v-model="sw1" label="有机弹簧动效" description="cubic-bezier(0.34, 1.56, 0.64, 1)" />
            <SSwitch v-model="sw2" label="自动切换暮林暗色" description="跟随日落时间" />
          </div>
        </div>
      </SCard>

      <SCard
        v-if="show('form', 'upload 上传 拖拽 文件')"
        title="SUpload · 亚麻虚线拖拽上传"
        subtitle="支持点击选文件或直接拖入，附模拟流光进度条"
      >
        <SUpload />
      </SCard>

      <SCard
        v-if="show('form', 'cascader 级联 多级 十级')"
        title="SCascader · 多级级联选择器（支持 10+ 级超深路径）"
        subtitle="内置全路径关键词直达搜索、顶部交互面包屑跳回、三栏自动滑移视窗与首尾智能折叠"
      >
        <div class="stack">
          <SCascader v-model="cascaderVal" :options="cascaderOptions" label="模块 / 组织归属路径" />
          <div class="row">
            <SButton size="sm" variant="soft" @click="cascaderVal = ['design', 'tokens', 'color']">
              切回 3 级示例
            </SButton>
            <SButton size="sm" variant="amber" icon="layers" @click="cascaderVal = [...deep10Path]">
              一键体验 10 级超深路径
            </SButton>
          </div>
        </div>
      </SCard>

      <SCard
        v-if="show('form', 'transfer 穿梭 双向')"
        title="STransfer · 双向穿梭框"
        subtitle="左右双栏实时搜索筛选、勾选计数与弹簧穿梭按钮"
      >
        <STransfer v-model="transferTargets" :data="transferData" />
      </SCard>

      <!-- ==================== 3. 数据展示 ==================== -->
      <SCard
        v-if="show('display', 'tag badge avatar 标签 徽章 头像')"
        title="STag, SBadge & SAvatar · 标签、徽章与头像"
        subtitle="支持可关闭标签、可选中过滤胶囊与在线呼吸状态点"
      >
        <div class="stack">
          <div class="row">
            <SBadge tone="primary" dot pulse>在线运行</SBadge>
            <SBadge tone="moss" dot>已发布</SBadge>
            <SBadge tone="amber" dot>评审中</SBadge>
            <SBadge tone="clay" dot>需关注</SBadge>
            <SBadge tone="mist">远山青</SBadge>
          </div>
          <div class="row">
            <STag
              v-for="t in tags"
              :key="t.id"
              :tone="t.tone"
              closable
              @close="tags = tags.filter((x) => x.id !== t.id)"
            >
              {{ t.label }}
            </STag>
            <STag v-model:checked="checkTag1" checkable round>可点选 · 茶绿</STag>
            <STag v-model:checked="checkTag2" checkable round>可点选 · 动效</STag>
          </div>
          <div class="row">
            <SAvatar name="林栖" tone="tea" size="lg" online />
            <SAvatar name="沈砚" tone="amber" size="lg" online />
            <SAvatar name="顾清" tone="mist" size="lg" />
            <SAvatar name="程木" tone="clay" size="lg" online />
            <SAvatar name="苏禾" tone="moss" size="lg" />
          </div>
        </div>
      </SCard>

      <SCard
        v-if="show('display', 'collapse 折叠 手风琴')"
        title="SCollapse · 平滑手风琴折叠面板"
        subtitle="CSS Grid 行高无缝过渡 + 箭头弹簧旋转"
      >
        <SCollapse :items="collapseItems" />
      </SCard>

      <SCard
        v-if="show('display', 'virtual list 虚拟列表 10000 性能')"
        title="SVirtualList · 10,000 行高性能虚拟滚动"
        subtitle="仅渲染可见视口附近的少量 DOM，滚动万条数据依然 60fps 丝滑"
      >
        <SVirtualList :items="hugeRows" :item-height="40" :height="200" key-field="id">
          <template #default="{ item }">
            <div style="width: 100%; display: flex; justify-content: space-between; align-items: center; font-size: 13px">
              <strong class="sg-num">{{ item.name }}</strong>
              <SBadge tone="primary" size="sm">{{ item.group }}</SBadge>
            </div>
          </template>
        </SVirtualList>
      </SCard>

      <SCard
        v-if="show('display', 'tree 树形 目录')"
        title="STree · 递归树形控件"
        subtitle="支持平滑展开收起、父子级联勾选与当前选中暖茶绿高亮"
      >
        <STree
          v-model:selected="treeSelected"
          v-model:checked="treeChecked"
          :data="treeData"
          :default-expanded="['n-1', 'n-1-2']"
        />
      </SCard>

      <SCard
        v-if="show('display', 'image preview qrcode 画廊 图片 大图 预览 二维码')"
        title="SImagePreview & SQRCode · 画廊灯箱与原生二维码"
        subtitle="点击色卡开启暗林灯箱；下方为原生零依赖 SVG 二维码（内置折叶印章）"
      >
        <div class="stack">
          <SImagePreview :items="galleryArtworks" />
          <div class="row" style="justify-content: space-between; padding-top: 6px">
            <SQRCode value="https://shygon.design" :size="108" caption="Shygon 官网" />
            <SQRCode value="https://shygon.design/mobile" :size="108" color="var(--sg-amber-600)" caption="移动端预览" />
          </div>
        </div>
      </SCard>

      <SCard
        v-if="show('display', 'descriptions statistic 描述列表 数值 统计')"
        title="SDescriptions & SStatistic · 描述列表与滚动数值"
        subtitle="详情页键值对网格与缓动递增数字指标块"
      >
        <div class="stack">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">
            <SStatistic label="累计活跃团队" :value="statUsers" trend="+18.4%" />
            <SStatistic label="视觉还原度" :value="99.4" suffix="%" :precision="1" trend="+1.2%" />
          </div>
          <div class="row" style="justify-content: flex-end">
            <SButton size="sm" variant="soft" icon="refresh" @click="statUsers += 365">
              触发数值递增动效
            </SButton>
          </div>
          <SDescriptions
            :items="[
              { label: '设计语言', value: '扁平化 2.0 · 暖茶森绿' },
              { label: '双端规模', value: 'Web 72 + Mobile 62（共 134 枚）' },
              { label: '共享底座', value: '@shygon/tokens (CSS Vars + TS)' },
              { label: '主题适配', value: '晨露亚麻 / 暮林松烟' },
            ]"
          />
        </div>
      </SCard>

      <SCard
        v-if="show('display', 'chart bar donut 柱状图 环形图 可视化 图表')"
        title="SBarChart & SDonutChart · 暖意数据可视化套件"
        subtitle="零第三方图表库依赖，悬浮柱体或环段即时高亮联动"
      >
        <div class="stack">
          <SBarChart :data="barData" unit=" 枚" />
          <SDivider />
          <SDonutChart :data="donutData" center-label="总资产" />
        </div>
      </SCard>

      <SCard
        v-if="show('display', 'timeline 时间轴')"
        title="STimeline · 暖意时间轴"
        subtitle="支持茶绿/琥珀/嫩苔语义节点与实时脉冲圆点"
      >
        <STimeline :items="timelineNodes" />
      </SCard>

      <SCard
        v-if="show('display', 'empty skeleton progress 空态 骨架 进度')"
        title="SEmpty, SSkeleton & SProgress · 空态、骨架与进度"
        subtitle="暖沙流光加载态与精致茶芽插画空状态"
      >
        <div class="stack">
          <SProgress :value="progressVal" label="跨端组件完整度" tone="primary" />
          <div class="row" style="justify-content: space-between">
            <span class="mini-label">切换骨架加载态 (SSkeleton)</span>
            <SSwitch v-model="showSkel" size="sm" />
          </div>
          <SSkeleton v-if="showSkel" :rows="2" />
          <SEmpty v-else title="暂无待处理通知" description="所有暖茶森绿组件均已同步至最新版本。">
            <SButton size="sm" variant="soft" icon="refresh" @click="showSkel = true">
              重新预览骨架屏
            </SButton>
          </SEmpty>
        </div>
      </SCard>

      <!-- ==================== 4. 导航组件 ==================== -->
      <SCard
        v-if="show('nav', 'steps 步骤')"
        title="SSteps · 交互式步骤条"
        subtitle="点击任意步骤节点体验完成对勾与茶绿光环过渡"
      >
        <SSteps
          v-model="activeStep"
          :steps="[
            { title: '定义色板', description: '暖茶森绿与亚麻沙' },
            { title: '打磨质感', description: 'Flat 2.0 描边与暖影' },
            { title: '注入动效', description: '弹簧与阻尼曲线' },
            { title: '双端交付', description: 'Admin + Mobile' },
          ]"
        />
        <div class="row" style="margin-top: 16px; justify-content: flex-end">
          <SButton size="sm" variant="secondary" :disabled="activeStep <= 0" @click="activeStep--">
            上一步
          </SButton>
          <SButton size="sm" variant="primary" :disabled="activeStep >= 3" @click="activeStep++">
            下一步
          </SButton>
        </div>
      </SCard>

      <SCard
        v-if="show('nav', 'breadcrumb dropdown segmented pagination tabs 面包屑 下拉 分页 导航 backtop')"
        title="SBreadcrumb, SDropdown, SSegmented & SPagination"
        subtitle="完整企业级导航套件：面包屑、下拉菜单、滑动分段与分页器"
      >
        <div class="stack">
          <SBreadcrumb
            :items="[{ label: 'Shygon 设计体系' }, { label: '组件全景库' }, { label: '导航套件' }]"
            @select="(it) => push({ title: `点击面包屑：${it.label}`, tone: 'info' })"
          />
          <div class="row">
            <SSegmented
              v-model="segVal"
              :options="[
                { label: '全部', value: 'all', badge: 38 },
                { label: '进行中', value: 'ing' },
                { label: '已归档', value: 'done' },
              ]"
              size="sm"
            />
            <SDropdown
              :items="[
                { key: 'edit', label: '编辑设计规范', icon: 'edit' },
                { key: 'copy', label: '复制 Token 链接', icon: 'copy' },
                { key: 'export', label: '导出组件清单', icon: 'download' },
                { key: 'del', label: '移入归档回收站', icon: 'trash', danger: true, divided: true },
              ]"
              @select="(k) => push({ title: `触发下拉菜单动作：${k}`, tone: k === 'del' ? 'danger' : 'primary' })"
            >
              <SButton variant="secondary" size="sm" icon-right="chevron-down">更多操作菜单</SButton>
            </SDropdown>
          </div>
          <STabs
            v-model="tabVal"
            :items="[
              { label: '视觉层次', value: 'design', count: 4 },
              { label: '微动效', value: 'motion', count: 3 },
              { label: '无障碍', value: 'a11y' },
            ]"
          />
          <SPagination v-model="currentPage" :total="128" :page-size="10" />
        </div>
      </SCard>

      <SCard
        v-if="show('nav', 'tour theme customizer 漫游 引导 调音台 换肤')"
        title="STour & SThemeCustomizer · 聚光灯漫游与实时调音台"
        subtitle="点击立即体验聚光灯新手指引，或实时调节全局主色、圆角与亚麻纸纹"
      >
        <div class="row">
          <SButton variant="primary" icon="compass" @click="emit('startTour')">
            开启聚光灯漫游 (STour)
          </SButton>
          <SButton variant="amber" icon="sliders" @click="emit('openCustomizer')">
            打开设计调音台 (Customizer)
          </SButton>
        </div>
      </SCard>

      <!-- ==================== 5. 反馈与浮层 ==================== -->
      <SCard
        v-if="show('feedback', 'result spin loading 结果 加载 遮罩')"
        title="SResult & SSpin · 结果状态页与茶印加载遮罩"
        subtitle="用于表单提交成功/异常引导，以及任意容器的毛玻璃加载态"
      >
        <div class="stack">
          <div class="row" style="justify-content: space-between">
            <span class="mini-label">切换容器加载遮罩 (SSpin)</span>
            <SSwitch v-model="isSpinning" size="sm" />
          </div>
          <SSpin :spinning="isSpinning" tip="正在同步暖茶设计资产…">
            <SResult
              status="success"
              title="Shygon UI v1.0 全量发布成功"
              subtitle="全部 72 枚 Web 组件与 62 枚 Mobile 组件已完成双主题校准与类型检查。"
            >
              <SButton size="sm" variant="primary" @click="push({ title: '已进入生产仪表盘', tone: 'success' })">
                前往查看
              </SButton>
              <SButton size="sm" variant="secondary" @click="isSpinning = true">
                演示加载遮罩
              </SButton>
            </SResult>
          </SSpin>
        </div>
      </SCard>

      <SCard
        v-if="show('feedback', 'alert 提示 横幅')"
        title="SAlert · 页面级温暖提示横幅"
        subtitle="4 种自然语义配色，支持可关闭平滑淡出"
      >
        <div class="stack">
          <SAlert tone="primary" title="晨露亚麻主题已激活" description="所有组件已自动应用 1px 暖光内沿与柔和阴影。" closable />
          <SAlert tone="moss" title="构建与类型检查全部通过" description="72 个 Web 组件与 62 个 Mobile 组件零警告。" />
          <SAlert tone="amber" title="温馨提示：建议开启 2.4% 亚麻纸纹" />
          <SAlert tone="clay" title="删除操作不可撤销，请提前做好快照备份" closable />
        </div>
      </SCard>

      <SCard
        v-if="show('feedback', 'tooltip popconfirm modal drawer toast 弹窗 抽屉 气泡 通知')"
        title="STooltip, SPopconfirm, SModal, SDrawer & Toast"
        subtitle="覆盖轻量提示、气泡二次确认、弹窗、右侧抽屉与全局通知"
      >
        <div class="stack">
          <div class="row">
            <STooltip content="深松烟暖黑微光提示（上方）" placement="top">
              <SButton variant="secondary" size="sm">悬停 Tooltip (上)</SButton>
            </STooltip>
            <STooltip content="支持上下左右四方向弹出" placement="right">
              <SButton variant="soft" size="sm">悬停 Tooltip (右)</SButton>
            </STooltip>
            <SPopconfirm
              title="确认清空临时缓存？"
              description="清空后不会影响已保存的设计 Token。"
              danger
              confirm-text="确认清空"
              @confirm="push({ title: '缓存已清空', tone: 'success' })"
            >
              <SButton variant="danger" size="sm" icon="trash">气泡确认 (Popconfirm)</SButton>
            </SPopconfirm>
          </div>
          <SDivider />
          <div class="row">
            <SButton variant="primary" @click="modalOpen = true">打开暖瓷弹窗 (Modal)</SButton>
            <SButton variant="soft" @click="testImperativeConfirm">命令式 confirmModal()</SButton>
            <SButton variant="secondary" @click="drawerOpen = true">滑出右侧抽屉 (Drawer)</SButton>
            <SButton
              variant="amber"
              icon="bell"
              @click="
                notify({
                  title: 'Shygon UI v1.0 一流套件就绪',
                  message: '右下角富文本通知卡片支持内嵌操作按钮与底部倒计时进度条。',
                  tone: 'primary',
                  actionLabel: '打开调音台',
                  onAction: () => emit('openCustomizer'),
                })
              "
            >
              富文本通知 (Notification)
            </SButton>
          </div>
          <div class="row">
            <SButton size="sm" variant="soft" @click="push({ title: '同步成功', description: '双端 Token 已就绪。', tone: 'success' })">
              成功 Toast
            </SButton>
            <SButton size="sm" variant="amber" @click="push({ title: '暖杉提醒', description: '检测到新组件更新。', tone: 'warning' })">
              琥珀 Toast
            </SButton>
            <SButton size="sm" variant="danger" @click="push({ title: '陶土警示', description: '该项需要管理员确认。', tone: 'danger' })">
              陶土 Toast
            </SButton>
          </div>
        </div>
      </SCard>
    </div>

    <SModal v-model="modalOpen" title="Shygon Flat 2.0 暖瓷弹窗" subtitle="磨砂亚麻遮罩 + 有机弹簧缩放入场">
      <p style="margin: 0; line-height: 1.7">
        内置 ESC 快捷键关闭与遮罩点击关闭，底部操作条采用深一阶暖米粗砂背景自然分隔阅读区与行动区。
      </p>
      <template #footer>
        <SButton variant="ghost" @click="modalOpen = false">取消</SButton>
        <SButton
          variant="primary"
          icon="check"
          @click="
            modalOpen = false;
            push({ title: '操作已确认', tone: 'success' })
          "
        >
          确认执行
        </SButton>
      </template>
    </SModal>

    <SDrawer v-model="drawerOpen" title="Shygon 右侧抽屉" subtitle="340ms Expo 丝滑舒展曲线">
      <SCollapse :items="collapseItems.slice(0, 2)" />
      <template #footer>
        <SButton variant="secondary" @click="drawerOpen = false">关闭</SButton>
        <SButton variant="primary" @click="drawerOpen = false">保存设置</SButton>
      </template>
    </SDrawer>
  </div>
</template>

<style scoped>
.studio {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.studio__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.studio__tabs {
  overflow-x: auto;
  scrollbar-width: none;
}
.studio__tabs::-webkit-scrollbar {
  display: none;
}
.studio__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  align-items: start;
}
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.copy {
  margin: 0;
  font-size: 13px;
  color: var(--sg-text-secondary);
}
.mini-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--sg-text-secondary);
  margin-bottom: 6px;
}

@media (max-width: 1020px) {
  .studio__grid {
    grid-template-columns: 1fr;
  }
}
</style>

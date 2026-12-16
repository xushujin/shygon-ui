<script setup lang="ts">
import { ref } from 'vue'
import {
  SmCard,
  SmButton,
  SmTag,
  SmBadge,
  SmDivider,
  SmGrid,
  SmField,
  SmSearchBar,
  SmPasscodeInput,
  SmSignature,
  SmCascader,
  SmSwitch,
  SmStepper,
  SmCheckbox,
  SmRadioGroup,
  SmRate,
  SmSlider,
  SmPicker,
  SmPickerGroup,
  SmCalendar,
  SmUploader,
  SmTreeSelect,
  SmPopover,
  SmAreaChart,
  SmBarChart,
  SmDonutChart,
  SmGaugeChart,
  SmRadarChart,
  SmHeatmapChart,
  SmFunnelChart,
  SmSparkline,
  SmCarousel,
  SmPullRefresh,
  SmImagePreview,
  SmCountDown,
  SmIndexBar,
  SmFab,
  SmSegmented,
  SmTabs,
  SmNavBar,
  SmProgressRing,
  SmLikeButton,
  SmSkeleton,
  SmCollapse,
  SmSwipeCell,
  SmSteps,
  SmEmpty,
  SmNoticeBar,
  SmList,
  SmActionSheet,
  SmShareSheet,
  SmFloatingPanel,
  SmDialog,
  SmResult,
  SmIcon,
  confirmDialog,
} from '@/components'
import { useMobileToast } from '@/composables/useMobileToast'

const cat = defineModel<string>('category', { default: 'basic' })
const emit = defineEmits<{ openSheet: [] }>()
const { show } = useMobileToast()

const catTabs = [
  { label: '基础', value: 'basic' },
  { label: '图表', value: 'charts' },
  { label: '表单', value: 'form' },
  { label: '展示', value: 'display' },
  { label: '导航', value: 'nav' },
  { label: '反馈', value: 'feedback' },
]

// Charts demo state
const chartPeriod = ref('7d')
const gaugeVal = ref(92)
const areaDataMap: Record<string, { label: string; value: number }[]> = {
  '7d': [
    { label: '周一', value: 58 },
    { label: '周二', value: 74 },
    { label: '周三', value: 69 },
    { label: '周四', value: 92 },
    { label: '周五', value: 112 },
    { label: '周六', value: 104 },
    { label: '周日', value: 128 },
  ],
  '30d': [
    { label: '第1周', value: 76 },
    { label: '第2周', value: 94 },
    { label: '第3周', value: 118 },
    { label: '第4周', value: 142 },
  ],
}
const mobileBars = [
  { label: '一', value: 54 },
  { label: '二', value: 78 },
  { label: '三', value: 66 },
  { label: '四', value: 94 },
  { label: '五', value: 116 },
  { label: '六', value: 86 },
  { label: '日', value: 102 },
]
const mobileDonut = [
  { label: '暖茶绿组件', value: 24, color: 'var(--sg-primary-500)' },
  { label: '暖杉琥珀', value: 14, color: 'var(--sg-amber-500)' },
  { label: '远山青雾', value: 9, color: 'var(--sg-mist-500)' },
  { label: '嫩苔青', value: 5, color: 'var(--sg-moss-500)' },
]
const mobileRadar = [
  { label: '温暖质感', current: 96, baseline: 72 },
  { label: '动效丝滑', current: 95, baseline: 76 },
  { label: '拇指热区', current: 94, baseline: 80 },
  { label: '暗色适配', current: 92, baseline: 70 },
  { label: '图表完整', current: 94, baseline: 74 },
  { label: '首屏性能', current: 93, baseline: 78 },
]
const mobileFunnel = [
  { label: '进入移动端预览', value: 8600 },
  { label: '交互体验组件', value: 6420 },
  { label: '试用图表与手势', value: 4860 },
  { label: '项目正式接入', value: 3120 },
]

// Basic
const loadingBtn = ref(false)
const testLoad = () => {
  loadingBtn.value = true
  window.setTimeout(() => {
    loadingBtn.value = false
    show('触感加载完成 · Flat 2.0', 'forest')
  }, 900)
}

// Form
const fieldVal = ref('林间茶室主题')
const fieldErr = ref('')
const triggerFieldError = () => {
  fieldErr.value = ''
  window.requestAnimationFrame(() => {
    fieldErr.value = '该字段为必填项（已触发轻微震动反馈）'
  })
}
const stepperVal = ref(3)
const cb1 = ref(true)
const cb2 = ref(false)
const radVal = ref('tea')
const rateVal = ref(5)
const sliderVal = ref(72)
const sw1 = ref(true)
const pickerOpen = ref(false)
const pickerVal = ref('morning')
const pickerGroupOpen = ref(false)
const pickerGroupVal = ref(['2026年', '12月', '15日'])
const treeSelectVal = ref('t1')
const treeSelectGroups = [
  {
    id: 'tea',
    label: '暖茶系列',
    items: [
      { id: 't1', label: '明前龙井', desc: '清润回甘' },
      { id: 't2', label: '安吉白茶', desc: '鲜爽茶香' },
    ],
  },
  {
    id: 'wood',
    label: '暖木系列',
    items: [
      { id: 'w1', label: '琥珀焦糖', desc: '温润木质' },
      { id: 'w2', label: '温润陶土', desc: '大地暖调' },
    ],
  },
]
const pickerOpts = [
  { label: '晨露亚麻 (Light)', value: 'morning', description: '温和米沙底色，白天高清晰阅读' },
  { label: '暮林松烟 (Dark)', value: 'dusk', description: '深松木炭，柔和护眼低眩光' },
  { label: '跟随系统时段', value: 'auto', description: '日落时自动平滑切换' },
]

// Display
const ringVal = ref(82)
const liked = ref(false)
const showSkel = ref(false)
const swipeList = ref([
  { id: 1, title: '暖茶森绿设计 Token', subtitle: '向左滑动或点右侧「左滑」展开操作', time: '09:41' },
  { id: 2, title: '移动端底部弹性抽屉', subtitle: '支持拖拽阻尼与轻触遮罩关闭', time: '昨天' },
])

// Nav
const segVal = ref('spring')

// Feedback & Advanced Mobile
const actionSheetOpen = ref(false)
const dialogOpen = ref(false)
const calendarOpen = ref(false)
const dateRange = ref<[string, string]>(['2026-12-14', '2026-12-18'])
const refreshCount = ref(1)
const searchVal = ref('')
const passcode = ref('38')
const casOpen = ref(false)
const casPath = ref<string[]>(['华东', '浙江省', '杭州市'])
const shareOpen = ref(false)
const panelOpen = ref(false)

// SmList infinite load demo
const listItems = ref(['暖茶森绿 Token 规范', '扁平化 2.0 表面梯度', '有机弹簧动效曲线'])
const listLoading = ref(false)
const listFinished = ref(false)
const loadMoreList = () => {
  window.setTimeout(() => {
    const nextIdx = listItems.value.length + 1
    listItems.value.push(`第 ${nextIdx} 项 · 动态加载记录`, `第 ${nextIdx + 1} 项 · 暖沙卡片`)
    listLoading.value = false
    if (listItems.value.length >= 9) listFinished.value = true
  }, 550)
}

const runImperativeDialog = async () => {
  const ok = await confirmDialog({
    title: '命令式 confirmDialog()',
    message: '无需在模板手写 <SmDialog>，一行代码即可弹出并等待 Promise 结果。',
    confirmText: '收到',
  })
  if (ok) show('已确认命令式弹窗', 'forest')
}

const mobileCasOptions = [
  {
    label: '华东',
    value: 'east',
    children: [
      {
        label: '浙江省',
        value: 'zj',
        children: [
          { label: '杭州市', value: 'hz' },
          { label: '湖州安吉', value: 'aj' },
        ],
      },
      {
        label: '江苏省',
        value: 'js',
        children: [
          { label: '苏州市', value: 'sz' },
          { label: '南京市', value: 'nj' },
        ],
      },
    ],
  },
  {
    label: '西南',
    value: 'sw',
    children: [
      {
        label: '云南省',
        value: 'yn',
        children: [
          { label: '普洱市', value: 'pe' },
          { label: '大理州', value: 'dl' },
        ],
      },
    ],
  },
  {
    label: '全球组织(10级)',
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
                                label: '文三路园',
                                value: 'ws',
                                children: [
                                  {
                                    label: 'A座研发楼',
                                    value: 'ba',
                                    children: [
                                      { label: '10层设计实验室', value: 'f10' },
                                      { label: '9层动效工坊', value: 'f9' },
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

const gridTiles = [
  { key: 'tea', label: '茶室主页', icon: 'home' as const, tone: 'primary' as const },
  { key: 'msg', label: '消息通知', icon: 'bell' as const, tone: 'clay' as const, badge: 5 },
  { key: 'fav', label: '收藏夹', icon: 'star' as const, tone: 'amber' as const, dot: true },
  { key: 'sec', label: '隐私安全', icon: 'shield' as const, tone: 'moss' as const },
]

const indexGroups = [
  { letter: 'A', items: [{ name: '安吉 · 白茶山谷', sub: '浙江' }, { name: '澳门 · 路环旧街', sub: '特别行政区' }] },
  { letter: 'H', items: [{ name: '杭州 · 龙井九溪', sub: '浙江' }, { name: '黄山 · 徽州古村', sub: '安徽' }] },
  { letter: 'S', items: [{ name: '苏州 · 拙政园林', sub: '江苏' }, { name: '上海 · 梧桐洋房', sub: '直辖市' }] },
  { letter: 'Y', items: [{ name: '云南 · 普洱古林', sub: '云南' }, { name: '扬州 · 瘦西湖畔', sub: '江苏' }] },
]

const mobilePosters = [
  { id: 'p1', title: '暖茶森绿', bg: 'var(--sg-forest-grad)', accent: '#DFC08E', code: '#2F6E51' },
  { id: 'p2', title: '暖杉琥珀', bg: 'linear-gradient(145deg, #C4833F, #7C4E1F)', accent: '#FBEFD9', code: '#C4833F' },
  { id: 'p3', title: '远山青雾', bg: 'linear-gradient(145deg, #457780, #26454B)', accent: '#DCEFF2', code: '#457780' },
]

const carouselSlides = [
  {
    id: 'c1',
    tag: 'Flat 2.0 · 轮播',
    title: '清润亚麻 · 手势滑动轮播',
    subtitle: '支持左右拖拽切换与底部动态变形胶囊指示器',
    bg: 'var(--sg-forest-grad)',
    accent: '#DFC08E',
  },
  {
    id: 'c2',
    tag: '温暖情绪',
    title: '暖杉琥珀 · 东方纸感温度',
    subtitle: '以木质焦糖色调中和工具界面的冷硬感',
    bg: 'linear-gradient(145deg, #C4833F 0%, #7F4E1E 100%)',
    accent: '#FBEFD9',
  },
  {
    id: 'c3',
    tag: '跨端一体',
    title: '远山青雾 · 双端语义共享',
    subtitle: 'Web 72 组件与 Mobile 62 组件共用 @shygon/tokens',
    bg: 'linear-gradient(145deg, #457780 0%, #26454B 100%)',
    accent: '#DCEFF2',
  },
]
</script>

<template>
  <div class="m-comp">
    <SmTabs v-model="cat" :items="catTabs" />

    <!-- ==================== 1. 基础 ==================== -->
    <template v-if="cat === 'basic'">
      <SmCard padding="md">
        <h3 class="sec-h">SmButton · 44px+ 拇指触感按钮</h3>
        <div class="stack">
          <SmButton variant="primary" block icon="sparkles" :loading="loadingBtn" @click="testLoad">
            {{ loadingBtn ? '同步中…' : '暖茶森绿主按钮' }}
          </SmButton>
          <div class="grid-2">
            <SmButton variant="secondary" block @click="show('暖瓷次按钮反馈', 'forest')">暖瓷次按钮</SmButton>
            <SmButton variant="amber" block @click="show('琥珀温暖高亮', 'amber')">琥珀高亮</SmButton>
          </div>
          <div class="grid-2">
            <SmButton variant="soft" size="sm" pill block>浅茶胶囊</SmButton>
            <SmButton variant="danger" size="sm" pill block>陶土警示</SmButton>
          </div>
        </div>
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmBadge, SmTag & SmDivider</h3>
        <div class="row" style="gap: 18px; margin-bottom: 14px">
          <SmBadge :content="6" tone="clay">
            <span class="demo-tile"><SmIcon name="bell" :size="20" /></span>
          </SmBadge>
          <SmBadge :content="128" :max="99" tone="primary">
            <span class="demo-tile"><SmIcon name="compass" :size="20" /></span>
          </SmBadge>
          <SmBadge dot tone="amber">
            <span class="demo-tile"><SmIcon name="heart" :size="20" /></span>
          </SmBadge>
        </div>
        <div class="row">
          <SmTag tone="primary">暖茶森绿</SmTag>
          <SmTag tone="amber">暖杉琥珀</SmTag>
          <SmTag tone="moss">嫩苔青</SmTag>
          <SmTag tone="clay">陶土红</SmTag>
          <SmTag tone="mist">远山青</SmTag>
        </div>
        <SmDivider dashed>亚麻细虚线分割</SmDivider>
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmGrid · 触感宫格导航</h3>
        <SmGrid
          :items="gridTiles"
          :columns="4"
          @select="(k) => show(`点击宫格入口：${k}`, 'forest')"
        />
      </SmCard>
    </template>

    <!-- ==================== 1.5 图表 ==================== -->
    <template v-else-if="cat === 'charts'">
      <SmCard padding="md">
        <div class="between" style="margin-bottom: 12px">
          <h3 class="sec-h" style="margin: 0">SmAreaChart · 触控面积图</h3>
        </div>
        <SmSegmented
          v-model="chartPeriod"
          :options="[
            { label: '近 7 日', value: '7d' },
            { label: '近 30 日', value: '30d' },
          ]"
          style="margin-bottom: 12px"
        />
        <SmAreaChart :data="areaDataMap[chartPeriod]" title="移动端活跃度" unit="k" />
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmBarChart · 点击聚焦柱状图</h3>
        <SmBarChart :data="mobileBars" unit="k" />
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmDonutChart · 交互环形图</h3>
        <SmDonutChart :data="mobileDonut" center-label="移动端" />
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmGaugeChart · 半圆仪表盘</h3>
        <SmGaugeChart
          :value="gaugeVal"
          label="移动端体验分"
          :subtitle="gaugeVal >= 90 ? '一流丝滑水准' : '稳步提升中'"
        />
        <div class="grid-3" style="margin-top: 12px">
          <SmButton size="sm" variant="secondary" block @click="gaugeVal = 66">66 分</SmButton>
          <SmButton size="sm" variant="soft" block @click="gaugeVal = 84">84 分</SmButton>
          <SmButton size="sm" variant="primary" block @click="gaugeVal = 96">96 分</SmButton>
        </div>
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmRadarChart · 六维体验雷达图</h3>
        <SmRadarChart :axes="mobileRadar" />
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmHeatmapChart · 11 周活跃热力图</h3>
        <SmHeatmapChart />
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmFunnelChart · 转化漏斗图</h3>
        <SmFunnelChart :stages="mobileFunnel" />
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmSparkline · 迷你 KPI 趋势折线</h3>
        <div class="grid-2">
          <div class="between" style="padding: 10px 12px; border-radius: 14px; background: var(--sg-bg-subtle)">
            <div>
              <small style="font-size: 11px; color: var(--sg-text-tertiary); display: block">日活</small>
              <strong class="sg-num" style="font-size: 16px">8.4k</strong>
            </div>
            <SmSparkline :data="[32, 46, 44, 58, 62, 74, 86]" :width="62" :height="24" />
          </div>
          <div class="between" style="padding: 10px 12px; border-radius: 14px; background: var(--sg-bg-subtle)">
            <div>
              <small style="font-size: 11px; color: var(--sg-text-tertiary); display: block">转化</small>
              <strong class="sg-num" style="font-size: 16px">36%</strong>
            </div>
            <SmSparkline
              :data="[18, 22, 24, 29, 31, 34, 36]"
              color="var(--sg-amber-500)"
              :width="62"
              :height="24"
            />
          </div>
        </div>
      </SmCard>
    </template>

    <!-- ==================== 2. 表单 ==================== -->
    <template v-else-if="cat === 'form'">
      <SmSearchBar
        v-model="searchVal"
        @search="(q) => show(`搜索：${q || '全部'}`, 'forest')"
      />

      <SmCard padding="md">
        <h3 class="sec-h">SmPasscodeInput · 验证码与安全数字键盘</h3>
        <SmPasscodeInput
          v-model="passcode"
          @complete="(val) => show(`验证码 ${val} 校验通过`, 'forest')"
        />
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmUploader · 九宫格多图上传</h3>
        <SmUploader :max-count="6" />
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmTreeSelect · 双栏分类选择</h3>
        <SmTreeSelect v-model="treeSelectVal" :groups="treeSelectGroups" />
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmSignature · 手写电子签名板</h3>
        <SmSignature @save="() => show('已生成手写茶墨签章', 'forest')" />
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmField · 输入框与校验微震</h3>
        <div class="stack">
          <SmField v-model="fieldVal" label="空间昵称" :maxlength="20" placeholder="请输入名称" />
          <SmField
            model-value=""
            label="错误态微震演示"
            placeholder="点击下方按钮触发微震"
            :error="fieldErr"
          />
          <SmButton size="sm" variant="danger" @click="triggerFieldError">
            触发输入校验
          </SmButton>
        </div>
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmPicker, SmStepper & SmSwitch</h3>
        <div class="stack">
          <div class="between">
            <span class="lbl">底部选择器</span>
            <SmButton size="sm" variant="secondary" @click="pickerOpen = true">
              {{ pickerOpts.find((o) => o.value === pickerVal)?.label }}
            </SmButton>
          </div>
          <SmDivider />
          <div class="between">
            <span class="lbl">多列组合滚轮</span>
            <SmButton size="sm" variant="secondary" @click="pickerGroupOpen = true">
              {{ pickerGroupVal.join(' · ') }}
            </SmButton>
          </div>
          <SmDivider />
          <div class="between">
            <span class="lbl">区间日历 (SmCalendar)</span>
            <SmButton size="sm" variant="soft" icon="calendar" @click="calendarOpen = true">
              {{ dateRange[0].slice(5) }} ~ {{ dateRange[1].slice(5) }}
            </SmButton>
          </div>
          <SmDivider />
          <div class="between">
            <span class="lbl">区域级联 (SmCascader)</span>
            <SmButton size="sm" variant="secondary" @click="casOpen = true">
              {{ casPath.join(' / ') }}
            </SmButton>
          </div>
          <SmDivider />
          <div class="between">
            <span class="lbl">圆润步进器 (SmStepper)</span>
            <SmStepper v-model="stepperVal" :min="1" :max="12" />
          </div>
          <SmDivider />
          <div class="between">
            <span class="lbl">弹性按压开关 (SmSwitch)</span>
            <SmSwitch v-model="sw1" />
          </div>
        </div>
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmCheckbox, SmRadio, SmRate & SmSlider</h3>
        <div class="stack">
          <div class="row">
            <SmCheckbox v-model="cb1" label="圆角勾选" />
            <SmCheckbox v-model="cb2" :round="false" label="方圆勾选" />
          </div>
          <SmRadioGroup
            v-model="radVal"
            :options="[
              { label: '暖茶绿', value: 'tea' },
              { label: '暖琥珀', value: 'amber' },
              { label: '远山青', value: 'mist' },
            ]"
          />
          <div class="between">
            <span class="lbl">体验评分</span>
            <SmRate v-model="rateVal" />
          </div>
          <SmSlider v-model="sliderVal" />
        </div>
      </SmCard>
    </template>

    <!-- ==================== 3. 展示 ==================== -->
    <template v-else-if="cat === 'display'">
      <SmCarousel :slides="carouselSlides" />

      <SmPullRefresh @refresh="refreshCount++">
        <template #default="{ trigger, loading }">
          <div class="between">
            <div>
              <strong style="font-size: 13.5px; display: block">SmPullRefresh · 下拉刷新容器</strong>
              <small style="font-size: 11.5px; color: var(--sg-text-tertiary)">
                按住此卡片向下拉，或点右侧体验刷新（第 {{ refreshCount }} 次）
              </small>
            </div>
            <SmButton size="sm" variant="soft" :loading="loading" @click="trigger()">刷新</SmButton>
          </div>
        </template>
      </SmPullRefresh>

      <SmNoticeBar text="提示：下方列表支持直接按住向左滑动，露出「收藏 / 删除」按钮！" />

      <div class="stack">
        <SmSwipeCell
          v-for="item in swipeList"
          :key="item.id"
          :title="item.title"
          :subtitle="item.subtitle"
          :time="item.time"
          @favorite="show(`已收藏「${item.title}」`, 'amber')"
          @delete="
            swipeList = swipeList.filter((x) => x.id !== item.id);
            show('已移除该条列表项', 'clay')
          "
        />
        <SmEmpty
          v-if="!swipeList.length"
          title="列表已清空"
          description="点击下方按钮恢复演示数据"
        >
          <SmButton
            size="sm"
            variant="soft"
            @click="
              swipeList = [
                { id: 1, title: '暖茶森绿设计 Token', subtitle: '向左滑动或点右侧「左滑」展开操作', time: '09:41' },
                { id: 2, title: '移动端底部弹性抽屉', subtitle: '支持拖拽阻尼与轻触遮罩关闭', time: '昨天' },
              ]
            "
          >
            恢复演示项
          </SmButton>
        </SmEmpty>
      </div>

      <SmCard padding="md">
        <h3 class="sec-h">SmCountDown & SmImagePreview · 倒计时与大图预览</h3>
        <div class="stack">
          <SmCountDown :seconds="5420" />
          <SmDivider />
          <SmImagePreview :items="mobilePosters" />
        </div>
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmProgressRing & SmLikeButton</h3>
        <div class="between">
          <SmProgressRing :value="ringVal" :size="76" label="完成度" />
          <div class="stack" style="flex: 1; margin-left: 14px">
            <SmSlider v-model="ringVal" />
            <div class="between">
              <span class="lbl">粒子微动效点赞</span>
              <SmLikeButton v-model="liked" :count="52" />
            </div>
          </div>
        </div>
      </SmCard>

      <SmCollapse
        :items="[
          { key: 'a', title: 'SmCollapse · 手风琴面板', content: '平滑 CSS Grid 高度展开，无需写死像素高度，适合 FAQ 与详情折叠。' },
          { key: 'b', title: '同心圆角与安全区适配', content: '所有底栏、底抽屉均内置 env(safe-area-inset-bottom) 全面屏安全边距。' },
        ]"
      />

      <SmCard padding="md">
        <h3 class="sec-h">SmList · 触底上拉加载更多列表</h3>
        <SmList v-model:loading="listLoading" :finished="listFinished" @load="loadMoreList">
          <div
            v-for="row in listItems"
            :key="row"
            style="padding: 10px 12px; border-radius: 12px; background: var(--sg-bg-subtle); font-size: 13px; font-weight: 550"
          >
            {{ row }}
          </div>
        </SmList>
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmSteps · 进度步骤条</h3>
        <SmSteps
          :steps="[
            { title: '已同步 @shygon/tokens v1.0', time: '刚刚', active: true },
            { title: '移动端 62 个组件完成视觉走查', time: '今天 09:30' },
            { title: 'Web 端 72 个组件构建通过', time: '昨天 18:10' },
          ]"
        />
      </SmCard>

      <SmCard padding="md">
        <div class="between" style="margin-bottom: 10px">
          <h3 class="sec-h" style="margin: 0">SmSkeleton · 骨架屏切换</h3>
          <SmSwitch v-model="showSkel" />
        </div>
        <SmSkeleton v-if="showSkel" :lines="2" />
        <SmEmpty v-else title="加载完成 · 空态示例" description="拨动上方开关即可预览流光骨架态" />
      </SmCard>
    </template>

    <!-- ==================== 4. 导航 ==================== -->
    <template v-else-if="cat === 'nav'">
      <SmNavBar
        title="SmNavBar · 毛玻璃顶栏"
        show-back
        right-text="分享"
        @back="show('触发返回上一页', 'forest')"
        @right="show('已复制分享链接', 'amber')"
      />

      <SmCard padding="md">
        <h3 class="sec-h">SmSegmented · 滑动暖瓷分段</h3>
        <SmSegmented
          v-model="segVal"
          :options="[
            { label: '弹簧动效', value: 'spring' },
            { label: '暖光描边', value: 'rim' },
            { label: '亚麻肌理', value: 'grain' },
          ]"
        />
        <p class="nav-note">
          底部悬浮的 <strong>SmTabBar</strong> 与顶部的 <strong>SmTabs</strong> 同样内置了弹簧跟随指示器与 <code>ResizeObserver</code> 自适应对齐。
        </p>
      </SmCard>

      <SmCard padding="md">
        <h3 class="sec-h">SmIndexBar · 字母索引快捷列表</h3>
        <SmIndexBar
          :groups="indexGroups"
          @select="(name) => show(`已选择地点：${name}`, 'forest')"
        />
      </SmCard>
    </template>

    <!-- ==================== 5. 反馈 ==================== -->
    <template v-else>
      <SmCard padding="md">
        <h3 class="sec-h">全套移动端弹层与提示</h3>
        <div class="stack">
          <SmButton variant="primary" block @click="emit('openSheet')">
            SmSheet · 可下拉拖拽底抽屉
          </SmButton>
          <SmButton variant="secondary" block @click="panelOpen = true">
            SmFloatingPanel · 三档高度悬浮面板
          </SmButton>
          <div class="grid-2">
            <SmButton variant="secondary" size="sm" block @click="actionSheetOpen = true">
              动作菜单
            </SmButton>
            <SmButton variant="amber" size="sm" block @click="shareOpen = true">
              分享面板
            </SmButton>
          </div>
          <div class="between">
            <span class="lbl">SmPopover · 深松气泡菜单</span>
            <SmPopover
              align="right"
              :actions="[
                { key: 'scan', label: '扫一扫', icon: 'compass' },
                { key: 'note', label: '新建灵感', icon: 'feather' },
                { key: 'share', label: '分享页面', icon: 'share' },
              ]"
              @select="(k) => show(`点击气泡菜单：${k}`, 'forest')"
            >
              <SmButton size="sm" variant="soft" icon="plus">打开气泡</SmButton>
            </SmPopover>
          </div>
          <SmDivider />
          <div class="grid-2">
            <SmButton variant="soft" size="sm" block @click="dialogOpen = true">
              SmDialog 弹窗
            </SmButton>
            <SmButton variant="primary" size="sm" block @click="runImperativeDialog">
              confirmDialog()
            </SmButton>
          </div>
          <div class="grid-2">
            <SmButton variant="soft" size="sm" block @click="show('深林茶绿胶囊提示', 'forest')">
              茶绿 Toast
            </SmButton>
            <SmButton variant="danger" size="sm" block @click="show('陶土暖红提醒', 'clay')">
              陶土 Toast
            </SmButton>
          </div>
        </div>
      </SmCard>

      <SmCard padding="md">
        <SmResult
          status="success"
          title="SmResult · 提交成功反馈"
          subtitle="温暖同心圆环呈现清晰操作结果，适配支付、预约、审核等移动端关键节点。"
        >
          <SmButton size="sm" variant="primary" @click="show('已返回首页工作台', 'forest')">完成</SmButton>
        </SmResult>
      </SmCard>
    </template>

    <!-- Overlays teleported cleanly to #sm-overlay-host -->
    <SmPicker v-model:open="pickerOpen" v-model="pickerVal" title="选择主题模式" :options="pickerOpts" />

    <SmPickerGroup
      v-model:open="pickerGroupOpen"
      v-model="pickerGroupVal"
      title="多列组合选择 (SmPickerGroup)"
      :columns="[
        { label: '年份', options: ['2025年', '2026年', '2027年'] },
        { label: '月份', options: ['10月', '11月', '12月'] },
        { label: '日期', options: ['14日', '15日', '16日'] },
      ]"
    />

    <SmCalendar v-model:open="calendarOpen" v-model="dateRange" />

    <SmCascader v-model:open="casOpen" v-model="casPath" :options="mobileCasOptions" />

    <SmShareSheet v-model="shareOpen" @select="(ch) => show(`已选择分享至：${ch}`, 'forest')" />

    <SmFloatingPanel v-model="panelOpen">
      <p style="margin: 0 0 12px; font-size: 13px; line-height: 1.65; color: var(--sg-text-secondary)">
        仿地图级三档停靠面板（120px / 310px / 520px），按住顶部灰条上下拖拽释放，会自动磁吸至最近停靠点，双击顶栏也可循环切换高度。
      </p>
      <SmButton variant="primary" size="sm" block @click="panelOpen = false">收起面板</SmButton>
    </SmFloatingPanel>

    <SmFab
      :actions="[
        { key: 'note', label: '新建灵感', icon: 'feather' },
        { key: 'cal', label: '日程区间', icon: 'calendar' },
        { key: 'sheet', label: '拉起抽屉', icon: 'layers' },
      ]"
      @select="
        (k) => {
          if (k === 'cal') calendarOpen = true
          else if (k === 'sheet') emit('openSheet')
          else show('已通过悬浮按钮快速创建灵感', 'forest')
        }
      "
    />

    <SmActionSheet
      v-model="actionSheetOpen"
      title="对当前组件执行操作"
      :actions="[
        { key: 'share', label: '分享给设计团队', sublabel: '生成实时预览短链', icon: 'share' },
        { key: 'edit', label: '编辑 Token 参数', icon: 'edit' },
        { key: 'del', label: '移除此草稿', icon: 'trash', danger: true },
      ]"
      @select="(k) => show(`已执行动作：${k}`, k === 'del' ? 'clay' : 'forest')"
    />

    <SmDialog
      v-model="dialogOpen"
      title="确认应用暖茶森绿主题？"
      message="确认后将即时同步至当前移动设备的全部页面与悬浮底栏。"
      confirm-text="立即应用"
      @confirm="show('主题配置已生效', 'forest')"
    />
  </div>
</template>

<style scoped>
.m-comp {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.m-comp__title {
  margin: 4px 0 2px;
  font-size: 18px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.m-comp__sub {
  margin: 0;
  font-size: 11px;
  color: var(--sg-text-tertiary);
}

.sec-h {
  margin: 0 0 7px;
  font-size: 12.5px;
  font-weight: 700;
}

.stack {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.between {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.lbl {
  font-size: 13px;
  font-weight: 600;
  color: var(--sg-text-secondary);
}

.demo-tile {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: var(--sg-elevated-grad);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--sg-text-primary);
}

.nav-note {
  margin: 12px 0 0;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--sg-text-secondary);
}
.nav-note code {
  font-family: var(--sg-font-mono);
  font-size: 11.5px;
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--sg-bg-subtle);
}
</style>

<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'

const sw = ref(true)
const step = ref(3)
const liked = ref(true)
const rate = ref(4)
const slider = ref(68)
const seg = ref('spring')
const pickerOpen = ref(false)
const picked = ref(['2026年', '12月', '18日'])
const casOpen = ref(false)
const casPath = ref<string[]>(['全球组织(10级)', '亚太区', '中国大区', '华东片区', '浙江省', '杭州市', '西湖区', '文三路园', 'A座研发楼', '10层设计实验室'])
const casOptions = [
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
  {
    label: '华东精选',
    value: 'east2',
    children: [
      { label: '湖州安吉', value: 'aj' },
      { label: '苏州园林', value: 'sz' },
    ],
  },
]

const area = [
  { label: '一', value: 62 },
  { label: '二', value: 78 },
  { label: '三', value: 72 },
  { label: '四', value: 96 },
  { label: '五', value: 118 },
]
const bars = [
  { label: '基础', value: 7 },
  { label: '表单', value: 16 },
  { label: '展示', value: 23 },
  { label: '导航', value: 8 },
  { label: '反馈', value: 8 },
]
const mobileDemoUrl = withBase('/demo/mobile/')
</script>

# 移动端组件（`@shygon/mobile-ui` · 62 组件）

> 下方手机展台内均为 **真实可点击/可滑动交互的 `@shygon/mobile-ui` 组件**，支持 44px+ 拇指热区、悬浮滑行底栏、10 级级联搜索与 8 套触控图表。
>
> 想体验完整的 390px 交互式手机展台（含手写签名板、安全数字键盘、三档磁吸面板、左滑操作与 8 套触控图表）？
> <a :href="mobileDemoUrl" target="_blank" rel="noopener"><strong>👉 打开完整移动端 H5 手机展台 ↗</strong></a>

---

## 一、实时移动端交互展台

<div class="sg-phone-demo">
  <SmNoticeBar text="Shygon Mobile UI v1.0 · 62 枚零依赖移动端组件已就绪" tone="amber" />

  <SmCard padding="md">
    <SmAreaChart :data="area" title="触控滑动面积图 (SmAreaChart)" unit="k" />
  </SmCard>

  <SmCard padding="md">
    <SmBarChart :data="bars" unit=" 枚" />
  </SmCard>

  <SmCard padding="md">
    <div style="display: flex; flex-direction: column; gap: 12px">
      <SmSegmented
        v-model="seg"
        :options="[
          { label: '弹簧动效', value: 'spring' },
          { label: '暖光描边', value: 'rim' },
          { label: '双主题', value: 'theme' },
        ]"
      />
      <SmButton variant="primary" block icon="sparkles" @click="pickerOpen = true">
        多列组合滚轮（{{ picked.join(' · ') }}）
      </SmButton>
      <SmButton variant="soft" block icon="layers" @click="casOpen = true">
        10 级超深级联（{{ casPath[0] }} / … / {{ casPath[casPath.length - 1] }}）
      </SmButton>
      <div style="display: flex; align-items: center; justify-content: space-between">
        <SmStepper v-model="step" :min="1" :max="10" />
        <SmSwitch v-model="sw" />
        <SmLikeButton v-model="liked" :count="88" />
      </div>
      <div style="display: flex; align-items: center; justify-content: space-between">
        <SmRate v-model="rate" />
        <SmBadge tone="primary" dot>Flat 2.0</SmBadge>
      </div>
      <SmSlider v-model="slider" unit="%" />
    </div>
  </SmCard>

  <SmPickerGroup
    v-model:open="pickerOpen"
    v-model="picked"
    title="多列组合选择器 (SmPickerGroup)"
    :columns="[
      { label: '年份', options: ['2025年', '2026年', '2027年'] },
      { label: '月份', options: ['10月', '11月', '12月'] },
      { label: '日期', options: ['16日', '17日', '18日'] },
    ]"
  />

  <SmCascader
    v-model:open="casOpen"
    v-model="casPath"
    title="10 级组织路径选择 (支持搜索直达)"
    :options="casOptions"
  />
</div>

---

## 二、全部 62 个组件 API 速查表

<!--@include: ../../docs/MOBILE_COMPONENTS.md-->

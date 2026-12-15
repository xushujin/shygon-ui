<script setup lang="ts">
import { ref } from 'vue'

const sw = ref(true)
const step = ref(3)
const liked = ref(true)
const pickerOpen = ref(false)
const picked = ref(['2026年', '12月', '15日'])
const area = [
  { label: '一', value: 62 },
  { label: '二', value: 78 },
  { label: '三', value: 72 },
  { label: '四', value: 96 },
  { label: '五', value: 118 },
]
</script>

# 移动端组件（`@shygon/mobile-ui`）

> 下方手机预览框内均为 **真实可点击/可滑动交互的 `@shygon/mobile-ui` 组件**。

<div class="sg-phone-demo">
  <SmCard padding="md">
    <SmAreaChart :data="area" title="触控滑动面积图" unit="k" />
  </SmCard>

  <SmCard padding="md">
    <div style="display: flex; flex-direction: column; gap: 12px">
      <SmButton variant="primary" block icon="sparkles" @click="pickerOpen = true">
        打开多列组合滚轮（{{ picked.join(' · ') }}）
      </SmButton>
      <div style="display: flex; align-items: center; justify-content: space-between">
        <SmStepper v-model="step" :min="1" :max="10" />
        <SmSwitch v-model="sw" />
        <SmLikeButton v-model="liked" :count="88" />
      </div>
    </div>
  </SmCard>

  <SmPickerGroup
    v-model:open="pickerOpen"
    v-model="picked"
    title="多列组合选择器 (SmPickerGroup)"
    :columns="[
      { label: '年份', options: ['2025年', '2026年', '2027年'] },
      { label: '月份', options: ['10月', '11月', '12月'] },
      { label: '日期', options: ['14日', '15日', '16日'] },
    ]"
  />
</div>

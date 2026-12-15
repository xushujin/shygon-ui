<script setup lang="ts">
import { ref } from 'vue'

const sw = ref(true)
const range = ref<[string, string]>(['2026-12-08', '2026-12-15'])
const hugeList = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  name: `Shygon 虚拟节点 #${String(i + 1).padStart(5, '0')}`,
  tag: i % 3 === 0 ? '暖茶绿' : i % 3 === 1 ? '暖琥珀' : '远山青',
}))
const chartData = [
  { label: '周一', primary: 68, secondary: 44 },
  { label: '周二', primary: 86, secondary: 58 },
  { label: '周三', primary: 79, secondary: 63 },
  { label: '周四', primary: 112, secondary: 78 },
  { label: '周五', primary: 136, secondary: 94 },
]
</script>

# Web 管理端组件（`@shygon/admin-ui`）

> 本页所有示例均为 **实时可交互的真实 Shygon 组件**，支持点击右上角切换 VitePress 暗/浅模式同步联动。

## SButton & SSwitch · 扁平化 2.0 触感控件

<div class="sg-demo-box">
  <div class="sg-demo-row">
    <SButton variant="primary" icon="sparkles">主按钮</SButton>
    <SButton variant="secondary">暖瓷次按钮</SButton>
    <SButton variant="soft">浅茶柔和</SButton>
    <SButton variant="amber" icon="star">暖杉琥珀</SButton>
    <SButton variant="danger">陶土警示</SButton>
    <SSwitch v-model="sw" label="弹性拉伸开关" />
  </div>
</div>

::: details 展开源码
```vue
<SButton variant="primary" icon="sparkles">主按钮</SButton>
<SButton variant="secondary">暖瓷次按钮</SButton>
<SSwitch v-model="sw" label="弹性拉伸开关" />
```
:::

## SDateRangePicker · 双月区间日期选择器

<div class="sg-demo-box">
  <div style="max-width: 320px">
    <SDateRangePicker v-model="range" label="选择数据统计区间（内置近7/30/90天快捷项）" />
  </div>
</div>

## SVirtualList · 10,000 行高性能虚拟滚动

下方列表包含 **10,000 条记录**，实际仅渲染可见视口附近的少量 DOM 节点：

<div class="sg-demo-box">
  <SVirtualList :items="hugeList" :item-height="42" :height="220" key-field="id">
    <template #default="{ item }">
      <div style="width: 100%; display: flex; justify-content: space-between; align-items: center; font-size: 13px">
        <strong class="sg-num">{{ item.name }}</strong>
        <SBadge tone="primary" size="sm">{{ item.tag }}</SBadge>
      </div>
    </template>
  </SVirtualList>
</div>

## SChartArea · 零依赖双曲线平滑面积图

<div class="sg-demo-box">
  <SChartArea :data="chartData" unit="k" />
</div>

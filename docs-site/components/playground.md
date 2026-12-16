<script setup lang="ts">
import { ref, computed } from 'vue'

const variant = ref<'primary' | 'secondary' | 'soft' | 'amber' | 'danger' | 'ghost'>('primary')
const size = ref<'sm' | 'md' | 'lg'>('md')
const pill = ref(false)
const loading = ref(false)
const disabled = ref(false)
const lang = ref<'zh-CN' | 'zh-TW' | 'en-US' | 'ja-JP'>('zh-CN')
const acVal = ref('')
const treeSel = ref('m1')

const generatedCode = computed(() => {
  const attrs = [`variant="${variant.value}"`]
  if (size.value !== 'md') attrs.push(`size="${size.value}"`)
  if (pill.value) attrs.push('pill')
  if (loading.value) attrs.push('loading')
  if (disabled.value) attrs.push('disabled')
  return `<SButton ${attrs.join(' ')} icon="sparkles">立即体验</SButton>`
})
</script>

# 在线 Props 交互演练场（Playground）

实时切换下方属性，同时预览组件渲染效果并自动生成可一键复制的 `<template>` 代码。

## 1. SButton 实时属性调试台

<div class="sg-demo-box" style="display: flex; flex-direction: column; gap: 14px">
  <div style="padding: 20px; border-radius: 12px; background: var(--sg-bg-canvas); display: flex; justify-content: center">
    <SButton :variant="variant" :size="size" :pill="pill" :loading="loading" :disabled="disabled" icon="sparkles">
      立即体验
    </SButton>
  </div>

  <div class="sg-demo-row">
    <SSegmented
      v-model="variant"
      size="sm"
      :options="[
        { label: 'primary', value: 'primary' },
        { label: 'secondary', value: 'secondary' },
        { label: 'soft', value: 'soft' },
        { label: 'amber', value: 'amber' },
        { label: 'danger', value: 'danger' },
      ]"
    />
    <SSegmented
      v-model="size"
      size="sm"
      :options="[
        { label: 'sm', value: 'sm' },
        { label: 'md', value: 'md' },
        { label: 'lg', value: 'lg' },
      ]"
    />
  </div>

  <div class="sg-demo-row" style="gap: 16px">
    <SSwitch v-model="pill" size="sm" label="pill 圆角胶囊" />
    <SSwitch v-model="loading" size="sm" label="loading 加载态" />
    <SSwitch v-model="disabled" size="sm" label="disabled 禁用" />
  </div>

  <div>
    <SCopyText :text="generatedCode" code />
  </div>
</div>

## 2. 4 语言实时国际化 + SAutoComplete & SQRCode

<div class="sg-demo-box" style="display: flex; flex-direction: column; gap: 12px">
  <SSegmented
    v-model="lang"
    size="sm"
    :options="[
      { label: '简体中文', value: 'zh-CN' },
      { label: '繁體中文', value: 'zh-TW' },
      { label: 'English', value: 'en-US' },
      { label: '日本語', value: 'ja-JP' },
    ]"
  />
  <SConfigProvider :locale="lang">
    <div style="display: grid; grid-template-columns: 1fr auto; gap: 14px; align-items: start">
      <div style="display: flex; flex-direction: column; gap: 10px">
        <SAutoComplete
          v-model="acVal"
          label="SAutoComplete · 智能联想"
          :options="[
            { value: 'Shygon Admin UI', hint: 'Web 71 组件' },
            { value: 'Shygon Mobile UI', hint: 'H5 62 组件' },
            { value: '@shygon/nuxt', hint: 'Nuxt 3 模块' },
            { value: '@shygon/cli', hint: '初始化脚手架' },
          ]"
        />
        <SPagination :total="128" :model-value="2" />
      </div>
      <SQRCode value="https://shygon.design" caption="原生 SVG 二维码" />
    </div>
  </SConfigProvider>
</div>

## 3. 移动端新品：SmUploader、SmTreeSelect & SmPopover

<div class="sg-phone-demo">
  <SmCard padding="md">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px">
      <strong style="font-size: 13px">SmPopover 气泡菜单</strong>
      <SmPopover
        align="right"
        :actions="[
          { key: 'scan', label: '扫一扫', icon: 'compass' },
          { key: 'note', label: '新建手记', icon: 'feather' },
          { key: 'share', label: '分享页面', icon: 'share' },
        ]"
      >
        <SmButton size="sm" variant="soft" icon="plus">快捷操作</SmButton>
      </SmPopover>
    </div>
    <SmUploader />
  </SmCard>

  <SmTreeSelect
    v-model="treeSel"
    :groups="[
      {
        id: 'tea',
        label: '暖茶系列',
        items: [
          { id: 'm1', label: '明前龙井', desc: '清润回甘' },
          { id: 'm2', label: '安吉白茶', desc: '鲜爽茶香' },
        ],
      },
      {
        id: 'wood',
        label: '暖木系列',
        items: [
          { id: 'm3', label: '琥珀焦糖', desc: '温润木质调' },
          { id: 'm4', label: '温润陶土', desc: '自然大地色' },
        ],
      },
    ]"
  />
</div>

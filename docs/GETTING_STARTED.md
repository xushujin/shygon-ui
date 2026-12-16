# 快速上手指南（Getting Started）

本指南帮助你在 5 分钟内将 **Shygon UI**（Web 管理端 `@shygon/admin-ui` 或移动端 `@shygon/mobile-ui`）接入现有 Vue 3 + TypeScript 项目。

## 环境要求

- Node.js `>= 18.0.0`
- Vue `>= 3.4.0`
- TypeScript `>= 5.0`（可选，强推荐）

---

## 一、安装

```bash
# Web 管理后台项目
npm install @shygon/admin-ui vue

# 移动端 H5 项目
npm install @shygon/mobile-ui vue

# 如仅需共享设计变量（不引入组件）
npm install @shygon/tokens
```

---

## 二、引入方式

### 方式 A：全量注册（适合中后台快速搭建）

```ts
// main.ts
import { createApp } from 'vue'
import ShygonAdminUI from '@shygon/admin-ui'
import '@shygon/admin-ui/style.css'
import App from './App.vue'

createApp(App)
  .use(ShygonAdminUI, {
    theme: 'light', // 可选：'light'（晨露亚麻）| 'dark'（暮林松烟）
    prefix: 'S',    // 可选：自定义组件前缀，默认 'S'（移动端默认 'Sm'）
  })
  .mount('#app')
```

> 说明：`@shygon/admin-ui/style.css` 与 `@shygon/mobile-ui/style.css` 已内联包含 `@shygon/tokens/all.css`，消费方无需再单独引入 Token 样式。

### 方式 B：按需 Tree-Shaking 引入（推荐生产使用）

由于 `package.json` 已声明 `"sideEffects": ["**/*.css"]` 并提供标准 ESM 产物，Vite / Rollup / Webpack 5 会自动剔除未使用的组件代码：

```vue
<script setup lang="ts">
import { SButton, SCard, SChartArea, useToast } from '@shygon/admin-ui'
import '@shygon/admin-ui/style.css'

const { push } = useToast()
const data = [
  { label: '周一', primary: 62, secondary: 44 },
  { label: '周二', primary: 88, secondary: 61 },
  { label: '周三', primary: 112, secondary: 78 },
]
</script>

<template>
  <SCard title="暖茶趋势">
    <SChartArea :data="data" unit="k" />
    <template #footer>
      <SButton variant="primary" @click="push({ title: '已同步', tone: 'success' })">
        同步数据
      </SButton>
    </template>
  </SCard>
</template>
```

### 方式 C：单组件插件注册

全部 134 个组件均通过 `withInstall` 包装，支持单独 `app.use(...)`：

```ts
import { SButton, SModal, SDrawer } from '@shygon/admin-ui'
app.use(SButton).use(SModal).use(SDrawer)
```

### 方式 D：`unplugin-vue-components` 自动按需引入

```ts
// vite.config.ts
import Components from 'unplugin-vue-components/vite'
import { ShygonAdminResolver } from '@shygon/admin-ui' // 或 ShygonMobileResolver from '@shygon/mobile-ui'

export default {
  plugins: [Components({ resolvers: [ShygonAdminResolver()] })],
}
```

### 方式 E：Nuxt 3 与 CLI 脚手架

- Nuxt 3 项目可安装 `@shygon/nuxt`，在 `nuxt.config.ts` 中启用 `modules: ['@shygon/nuxt']` 获得自动样式注入与 SSR 防闪烁。
- 使用 `npx @shygon/cli init --target admin`（或 `mobile`）与 `npx @shygon/cli doctor` 快速初始化并体检接入环境。

---

## 三、开启 Volar / IDE 模板智能补全

在消费项目的 `tsconfig.json` 中添加全局组件类型声明即可在 `<template>` 中获得完整 Props / Events 提示：

```json
{
  "compilerOptions": {
    "types": [
      "@shygon/admin-ui/global",
      "@shygon/mobile-ui/global"
    ]
  }
}
```

---

## 四、暗色主题与全局容器挂载

### 1. 切换亮 / 暖暗双主题

```ts
import { useTheme } from '@shygon/admin-ui' // 或 '@shygon/mobile-ui'

const { theme, setTheme, toggleTheme } = useTheme()
toggleTheme() // 在 'light'（晨露亚麻）与 'dark'（暮林松烟）间平滑切换
```

### 2. 挂载全局反馈容器

- **Web 端**：在根组件 `App.vue` 中放置 `<SToastContainer />`、`<SNotificationContainer />` 与 `<SBackTop />`。
- **移动端**：在根组件 `App.vue` 中放置 `<SmToast />`；所有弹层组件（`SmSheet`、`SmDialog`、`SmActionSheet`、`SmShareSheet`、`SmFloatingPanel`、`SmFab`、`SmPasscodeInput`、`SmImagePreview`）在外部项目中**自动挂载至 `body`**，零配置即用；若需限制在模拟手机壳内，只需在壳容器内放置 `<div id="sm-overlay-host" />` 或传入 `teleport` 属性。

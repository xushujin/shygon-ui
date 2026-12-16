# @shygon/admin-ui

> Shygon UI 企业级 Web 管理后台 Vue 3 + TypeScript 组件库（72 个导出组件，含 `SAdminShell` 布局壳、8 套 SVG 图表、4 个 Composable、`confirmModal` 与 `ShygonAdminResolver`）

## 安装

```bash
npm install @shygon/admin-ui vue
```

## 快速接入

### 1. 全量注册（支持自定义前缀与默认主题）

```ts
import { createApp } from 'vue'
import ShygonAdminUI from '@shygon/admin-ui'
import '@shygon/admin-ui/style.css'
import App from './App.vue'

createApp(App)
  .use(ShygonAdminUI, { theme: 'light' }) // 支持 'light' | 'dark'，可选 prefix
  .mount('#app')
```

### 2. 按需 Tree-Shaking 引入（推荐）

```vue
<script setup lang="ts">
import { SButton, SCard, SChartArea, useToast } from '@shygon/admin-ui'
import '@shygon/admin-ui/style.css'

const { push } = useToast()
</script>

<template>
  <SCard title="暖茶森绿 · Flat 2.0">
    <SButton variant="primary" @click="push({ title: '引入成功', tone: 'success' })">
      体验按钮
    </SButton>
  </SCard>
</template>
```

### 3. 单组件插件注册

```ts
import { SButton, SModal } from '@shygon/admin-ui'
app.use(SButton).use(SModal)
```

### 4. Volar / IDE 全局模板类型提示

在项目 `tsconfig.json` 中添加：

```json
{
  "compilerOptions": {
    "types": ["@shygon/admin-ui/global"]
  }
}
```

## 本地运行与构建

```bash
npm run dev        # 启动交互式演示与组件实验室 (http://localhost:5173)
npm run build:lib  # 产出 ESM/CJS/UMD、dist/es/ 按需拆包、style.css 与全套 .d.ts/global.d.ts
npm run build:demo # 构建演示站 (dist-demo/)
```

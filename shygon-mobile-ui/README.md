# @shygon/mobile-ui

> Shygon UI 移动端 H5 Vue 3 + TypeScript 组件库（62 个核心组件，含 8 套触控图表、手写签章、安全数字键盘、丝滑底栏、`confirmDialog` 与 `ShygonMobileResolver`）

## 安装

```bash
npm install @shygon/mobile-ui vue
```

## 快速接入

### 1. 全量注册

```ts
import { createApp } from 'vue'
import ShygonMobileUI from '@shygon/mobile-ui'
import '@shygon/mobile-ui/style.css'
import App from './App.vue'

createApp(App)
  .use(ShygonMobileUI, { theme: 'light' })
  .mount('#app')
```

### 2. 按需 Tree-Shaking 引入（推荐）

```vue
<script setup lang="ts">
import { SmButton, SmCard, SmAreaChart, useMobileToast } from '@shygon/mobile-ui'
import '@shygon/mobile-ui/style.css'

const { show } = useMobileToast()
</script>

<template>
  <SmCard>
    <SmButton variant="primary" block @click="show('引入成功', 'forest')">
      暖茶森绿主按钮
    </SmButton>
  </SmCard>
</template>
```

### 3. 弹层容器说明

`SmSheet`、`SmActionSheet`、`SmShareSheet`、`SmDialog`、`SmFloatingPanel`、`SmFab`、`SmPasscodeInput`、`SmImagePreview` 在外部项目中**默认自动降级挂载至 `body`**，零配置即可使用。

若你在桌面端使用模拟手机框预览，希望弹层严格约束在手机框内部，只需在手机壳容器内放置带 `transform: translateZ(0)` 的挂载宿主（或通过 `teleport` 属性自定义挂载目标）：

```html
<div id="sm-overlay-host" style="position: absolute; inset: 0; z-index: 70; pointer-events: none; transform: translateZ(0);" />
```

### 4. Volar / IDE 全局模板类型提示

在 `tsconfig.json` 中添加：

```json
{
  "compilerOptions": {
    "types": ["@shygon/mobile-ui/global"]
  }
}
```

## 本地运行与构建

```bash
npm run dev        # 启动移动端展台与组件预览 (http://localhost:5174)
npm run build:lib  # 产出 ESM/CJS/UMD、dist/es/ 按需拆包、style.css 与全套 .d.ts/global.d.ts
npm run build:demo # 构建演示站 (dist-demo/)
```

# 快速上手与按需引入

## 1. 安装

```bash
# Web 管理后台
npm install @shygon/admin-ui vue

# 移动端 H5
npm install @shygon/mobile-ui vue
```

## 2. 三种标准引入方式

### 方式一：全量注册

```ts
import { createApp } from 'vue'
import ShygonAdminUI from '@shygon/admin-ui'
import '@shygon/admin-ui/style.css'
import App from './App.vue'

createApp(App).use(ShygonAdminUI, { theme: 'light' }).mount('#app')
```

### 方式二：配合 `unplugin-vue-components` 自动按需引入

```ts
// vite.config.ts
import Components from 'unplugin-vue-components/vite'
import { ShygonAdminResolver } from '@shygon/admin-ui'

export default {
  plugins: [
    Components({
      resolvers: [ShygonAdminResolver()],
    }),
  ],
}
```

### 方式三：组件级独立 Subpath ESM 引入（极致体积）

每个包在 `dist/es/` 中均已保留单组件 ESM 与独立 CSS：

```ts
import SButton from '@shygon/admin-ui/es/components/SButton.vue.mjs'
```

## 3. 国际化与全局配置（`SConfigProvider` / `SmConfigProvider`）

```vue
<template>
  <SConfigProvider locale="en-US" dir="ltr">
    <App />
  </SConfigProvider>
</template>
```

## 4. Volar 模板全局类型补全

```json
{
  "compilerOptions": {
    "types": ["@shygon/admin-ui/global", "@shygon/mobile-ui/global"]
  }
}
```

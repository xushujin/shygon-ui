# @shygon/nuxt

Shygon UI 官方 Nuxt 3 集成模块：自动注入样式、设置 SSR `data-theme` 防闪烁与 `.sg-linen-grain` 纸感画布类。

## 安装

```bash
npm install @shygon/nuxt @shygon/admin-ui
```

## 配置（`nuxt.config.ts`）

```ts
export default defineNuxtConfig({
  modules: ['@shygon/nuxt'],
  shygon: {
    admin: true,
    mobile: false,
    theme: 'light', // 'light' | 'dark'
    linenGrain: true,
  },
})
```

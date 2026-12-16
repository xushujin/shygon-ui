# @shygon/tokens

Shygon UI 跨端共享设计变量底座（「暖茶森绿 × 清润亚麻 · 扁平化 2.0」）。

## 安装

```bash
npm install @shygon/tokens
```

## 使用方式

```ts
// 1. 在应用入口引入全套样式（含双主题变量、Flat 2.0 表面与动效曲线）
import '@shygon/tokens/all.css'

// 2. 使用 TypeScript Token 与主题切换工具
import { applyTheme, getInitialTheme, SHYGON_PALETTE, SHYGON_MOTION } from '@shygon/tokens'

const theme = getInitialTheme()
applyTheme(theme) // 'light' | 'dark'
```

## 导出清单

- `@shygon/tokens`：TypeScript 色板（`SHYGON_PALETTE`）、动效定义（`SHYGON_MOTION`）、主题管理工具（`applyTheme` / `getInitialTheme`）与 4 国语言包（`zhCN` / `zhTW` / `enUS` / `jaJP` / `SHYGON_LOCALES` / `getLocale`）
- `@shygon/tokens/all.css`：一次性引入全部 CSS 变量、表面与动效
- `@shygon/tokens/tokens.css`：亮/暖暗双主题 CSS Custom Properties
- `@shygon/tokens/surfaces.css`：Flat 2.0 表面质感、纸纹噪点与聚焦环
- `@shygon/tokens/motion.css`：关键帧与 Vue `<Transition>` 过渡类

# Shygon UI

<p align="center">
  <strong>暖茶森绿 × 清润亚麻 · 扁平化 2.0（Flat 2.0）跨端设计系统与标准化 Vue 3 + TypeScript 开源组件库</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vue-3.5%2B-2F6E51?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue 3.5+" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-2F6E51?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Components-134%20(Web%2072%20%2B%20Mobile%2062)-C4833F?style=flat-square" alt="134 Components" />
  <img src="https://img.shields.io/badge/Zero%20UI%20Deps-Flat%202.0-457780?style=flat-square" alt="Flat 2.0" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-52874A?style=flat-square" alt="MIT License" /></a>
</p>

Shygon UI 采用标准 **5 包 Monorepo** 工程化架构，包含框架无关的设计底座 `@shygon/tokens`、Nuxt 3 模块 `@shygon/nuxt`、脚手架 `@shygon/cli`，以及面向 Web 管理后台的 `@shygon/admin-ui`（**72 个组件，含 `SAdminShell` 布局壳**）和面向移动端 H5 的 `@shygon/mobile-ui`（**62 个组件**），累计 **134 个零第三方 UI 依赖组件**。

双端均支持 **ESM / CJS / UMD + `dist/es/` 组件级按需拆包、Tree-Shaking、`unplugin-vue-components` 自动引入、单组件 `app.use(Comp)` 注册、全量 `app.use(...)` 注册、4 国语言（简中/繁中/EN/日本語）、Vue SSR 认证、完整 `.d.ts` 与 Volar 全局类型补全**。

---

## 在线演示（Live Demo）

| 入口 | 在线地址 | 说明 |
| :--- | :--- | :--- |
| **官方文档与组件站** | [https://xushujin.github.io/shygon-ui/](https://xushujin.github.io/shygon-ui/) | 完整文档、134 枚组件 API、实时交互组件区与在线 Props 调试台 |
| **Web 管理后台完整演示** | [https://xushujin.github.io/shygon-ui/demo/admin/](https://xushujin.github.io/shygon-ui/demo/admin/) | 72 枚 Web 组件、二级可拖拽侧栏、多标签栏、8 套图表、登录页与调音台 |
| **移动端 H5 手机展台** | [https://xushujin.github.io/shygon-ui/demo/mobile/](https://xushujin.github.io/shygon-ui/demo/mobile/) | 62 枚移动端组件、悬浮滑行底栏、8 套触控图表、10 级级联与手写签章 |
| **在线 Props 演练场** | [https://xushujin.github.io/shygon-ui/components/playground.html](https://xushujin.github.io/shygon-ui/components/playground.html) | 实时切换组件属性与暗/浅双主题并一键复制 Vue 代码 |

---

## 视觉效果图展示

### Web 管理端（`@shygon/admin-ui` · 晨露亚麻 Light / 暮林松烟 Dark）

| 暖意概览工作台（晨露亚麻 Light） | 数据图表中心 · 8 套零依赖 SVG 图表（暮林松烟 Dark） |
| :---: | :---: |
| <img src="./docs/assets/web-dashboard-light.png" alt="Shygon Admin UI 暖意概览（浅色模式）" width="100%" /> | <img src="./docs/assets/web-charts-dark.png" alt="Shygon Admin UI 数据图表中心（暗色模式）" width="100%" /> |

| 组件全景库 · 72 枚扁平化 2.0 控件 | 品牌登录页 · 账号 / 验证码 / 第三方授权 |
| :---: | :---: |
| <img src="./docs/assets/web-components-light.png" alt="Shygon Admin UI 组件全景库" width="100%" /> | <img src="./docs/assets/web-login-light.png" alt="Shygon Admin UI 登录页" width="100%" /> |

### 移动端 H5（`@shygon/mobile-ui` · 62 枚触感组件 + 悬浮滑行底栏 + 8 套触控图表）

| 移动端首页工作台（晨露亚麻 Light） | 移动端发现页与触控图表（暮林松烟 Dark） |
| :---: | :---: |
| <img src="./docs/assets/mobile-home-light.png" alt="Shygon Mobile UI 首页（浅色模式）" width="100%" /> | <img src="./docs/assets/mobile-explore-dark.png" alt="Shygon Mobile UI 发现与图表（暗色模式）" width="100%" /> |

---

## 核心特色

- **差异化温暖视觉语言（Warm Tea Forest × Sage Linen）**
  - 摒弃冷峻科技蓝与纯白/纯黑高反差，底层采用带微弱森系呼吸感的 **清润亚麻 `#F3F4EE`**、**浅茶灰沙 `#EAECE4`** 与 **象牙暖瓷 `#FCFCF9`**，搭配 **暖茶森绿 `#2F6E51`** 主色与 **暖杉琥珀 / 温润陶土 / 嫩苔青 / 远山青** 语义色。
  - 完整内置 **晨露亚麻（Light）** 与 **暮林松烟（Warm Dark `#121714`）** 双主题，并提供实时 **设计系统调音台（`SThemeCustomizer`）** 动态切换主色倾向、同心圆角性格与亚麻纸纹。
- **扁平化 2.0 触感细节（Flat 2.0 Tactile Craft）**
  - 双端全量组件统一遵循 **微天光渐变表面 + 1px 顶部暖光描边（Rim Light）+ 同心圆角几何 + 松烟暖调多层次环境影**。
  - 全站数据指标采用 `tabular-nums` 等宽数字，动态更新零抖动。
- **双端同源有机动效体系**
  - **Web 管理端**：可拖拽调宽的折叠二级侧边栏（支持同级/同目录拖拽调序、高亮滑块平滑跟随、抵达双环光晕波与图标旋转）、可拖拽排序的 `<KeepAlive>` 多标签工作栏、`⌘K` 指令面板、聚光灯漫游指引（`STour`）与小火箭回顶（`SBackTop`）。
  - **移动端 H5**：44px+ 拇指热区、支持点击与跟手滑动的悬浮毛玻璃底栏（滚动自动收起/停滑自动恢复、抵达双环光晕波 + 360° 图标旋转）、小火箭回顶（`SmBackTop`）、可下拉拖拽关闭的底部抽屉（`SmSheet`）、三档磁吸悬浮面板、左滑操作列表、阻尼下拉刷新、手写茶墨签名板与 6 位安全数字键盘。
- **双端 1:1 完整 8 类零依赖 SVG 数据图表**
  - Web 端与移动端均内置 **面积图、柱状图、环形图、半圆仪表盘、六维雷达图、贡献热力图、转化漏斗图、迷你趋势图**。

---

## Monorepo 包结构

```text
shygon-ui/
├── packages/
│   ├── tokens/                 # @shygon/tokens — 双主题变量、Flat 2.0 表面、动效曲线与 4 国语言包
│   ├── nuxt/                   # @shygon/nuxt — Nuxt 3 官方集成模块（SSR 防闪烁）
│   └── cli/                    # @shygon/cli — 零依赖初始化与环境诊断脚手架
├── shygon-admin-ui/            # @shygon/admin-ui — Web 管理后台组件库（72 组件，含 SAdminShell）
│   ├── dist/                   # 库构建产物 (.mjs/.cjs/.umd.js + style.css + es/ + types/)
│   └── src/                    # 72 组件、Composables、confirmModal、Resolver 与 6 大演示页
├── shygon-mobile-ui/           # @shygon/mobile-ui — 移动端 H5 组件库（62 组件）
│   ├── dist/                   # 库构建产物 (.mjs/.cjs/.umd.js + style.css + es/ + types/)
│   └── src/                    # 62 组件、Composables、confirmDialog、Resolver 与 4 大演示页
├── docs-site/                  # VitePress 交互式文档站与在线 Props 演练场
├── docs/                       # 快速上手、API 速查、主题字典、架构与 AI 接入指南
├── tests/                      # Vitest + Vue Test Utils + Vue SSR 单元测试套件（28 用例）
├── scripts/smoke-pack.mjs      # 真实 npm pack .tgz 消费端冒烟测试
├── DESIGN_SYSTEM.md            # 设计语言规范与 134 个组件完整清单
├── CONTRIBUTING.md             # 贡献与组件开发规范
├── CHANGELOG.md                # 版本变更日志
├── LICENSE                     # MIT 开源协议
└── package.json                # npm workspaces 根编排
```

---

## 外部项目引入指南

### Web 管理端（`@shygon/admin-ui`）

```ts
// 方式一：全量注册（支持自定义前缀与默认主题）
import { createApp } from 'vue'
import ShygonAdminUI from '@shygon/admin-ui'
import '@shygon/admin-ui/style.css'
import App from './App.vue'

createApp(App).use(ShygonAdminUI, { theme: 'light' }).mount('#app')
```

```vue
<!-- 方式二：按需 Tree-Shaking 引入 -->
<script setup lang="ts">
import { SButton, SCard, SChartArea, useToast } from '@shygon/admin-ui'
import '@shygon/admin-ui/style.css'
</script>
```

```ts
// 方式三：单组件插件注册（Element Plus / Vant 风格）
import { SButton, SModal } from '@shygon/admin-ui'
app.use(SButton).use(SModal)
```

### 移动端 H5（`@shygon/mobile-ui`）

```ts
import { createApp } from 'vue'
import ShygonMobileUI from '@shygon/mobile-ui'
import '@shygon/mobile-ui/style.css'
import App from './App.vue'

createApp(App).use(ShygonMobileUI, { theme: 'light' }).mount('#app')
```

```vue
<!-- 按需引入（弹层组件自动降级挂载至 body，外部零配置即用） -->
<script setup lang="ts">
import { SmButton, SmTabBar, SmAreaChart, SmSheet } from '@shygon/mobile-ui'
import '@shygon/mobile-ui/style.css'
</script>
```

### Volar / IDE 模板自动补全

在消费项目的 `tsconfig.json` 中加入：

```json
{
  "compilerOptions": {
    "types": ["@shygon/admin-ui/global", "@shygon/mobile-ui/global"]
  }
}
```

---

## 本地开发与全量构建

环境要求：Node.js `>= 18`。

```bash
# 安装依赖
npm install

# 启动交互式演示与组件实验室
npm run dev:admin    # Web 管理端  http://localhost:5173
npm run dev:mobile   # 移动端 H5  http://localhost:5174

# 构建可发布的标准 npm 库包（ESM + CJS + style.css + .d.ts）
npm run build:lib

# 构建交互式演示站（dist-demo/）
npm run build:demo

# 一键全量构建（tokens + 双端库包 + 双端演示站）
npm run build

# 全量严格 TypeScript 类型检查
npm run typecheck

# ESLint 代码规范检查
npm run lint

# Vitest 单元测试与 Vue SSR 渲染测试
npm test

# 真实 npm pack 消费端冒烟测试
npm run smoke:pack

# 启动 / 构建 VitePress 交互式文档站（http://localhost:5175）
npm run docs:dev
npm run docs:build
```

---

## 完整文档导航

- **[AI 编程助手接入指南 (`docs/AI_GUIDE.md`)](./docs/AI_GUIDE.md)** & **[`llms.txt`](./llms.txt)** — 专为 Claude Code / Cursor / Copilot 编写的单文件上下文规范，直接投喂给 AI 即可零幻觉快速接入
- **[快速上手指南 (`docs/GETTING_STARTED.md`)](./docs/GETTING_STARTED.md)** — 安装、三种引入方式、Volar 补全与主题切换
- **[Web 管理端组件 API 手册 (`docs/ADMIN_COMPONENTS.md`)](./docs/ADMIN_COMPONENTS.md)** — 72 个导出组件（含 `SAdminShell` 与 `STreeNode`）+ 4 个 Composable + `confirmModal` + `ShygonAdminResolver` 速查
- **[移动端组件 API 手册 (`docs/MOBILE_COMPONENTS.md`)](./docs/MOBILE_COMPONENTS.md)** — 62 个 `Sm*` 组件 + 8 套触控图表、手势弹层、3 个 Composable + `confirmDialog` + `ShygonMobileResolver` 速查
- **[主题与设计变量字典 (`docs/THEMING_AND_TOKENS.md`)](./docs/THEMING_AND_TOKENS.md)** — 双主题色板对照、Flat 2.0 配方与自定义品牌色
- **[工程架构与发布规范 (`docs/ARCHITECTURE.md`)](./docs/ARCHITECTURE.md)** — Monorepo 分层、库构建产物规范与发版清单
- **[设计系统规范 (`DESIGN_SYSTEM.md`)](./DESIGN_SYSTEM.md)** · **[贡献指南 (`CONTRIBUTING.md`)](./CONTRIBUTING.md)** · **[变更日志 (`CHANGELOG.md`)](./CHANGELOG.md)** · **[安全政策 (`SECURITY.md`)](./SECURITY.md)**

---

## 开源协议（License）

本项目基于 **[MIT License](./LICENSE)** 协议开源。

- 允许免费用于 **个人学习、商业项目、二次修改与再分发**，无传染性限制；
- 使用或分发本软件及其修改版本时，请保留原始版权声明与 [LICENSE](./LICENSE) 许可条款；
- 本软件按“原样（AS IS）”提供，不附带任何明示或暗示的担保责任。

Copyright (c) 2026 Shygon UI Contributors. All rights reserved.

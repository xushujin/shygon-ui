# Shygon UI

> **暖茶森绿 × 清润亚麻 · 扁平化 2.0（Flat 2.0）跨端设计系统与标准化 Vue 3 + TypeScript 开源组件库**

Shygon UI 采用标准 Monorepo 工程化架构，包含框架无关的设计底座 `@shygon/tokens`，以及面向 Web 管理后台的 `@shygon/admin-ui`（**62 个组件 + `SAdminShell` 布局壳**）和面向移动端 H5 的 `@shygon/mobile-ui`（**56 个组件**），累计 **118 个零第三方 UI 依赖组件**。

双端均支持 **ESM / CJS 双格式库构建、Tree-Shaking 按需引入、单组件 `app.use(Comp)` 插件注册、全量 `app.use(...)` 注册、完整 `.d.ts` 类型声明与 Volar 模板全局类型补全**。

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
│   └── tokens/                 # @shygon/tokens — 设计变量、Flat 2.0 表面、动效曲线与主题工具
│       ├── dist/               # TS 编译产物 (index.js + index.d.ts)
│       └── src/                # tokens.css / surfaces.css / motion.css / all.css / index.ts
├── shygon-admin-ui/            # @shygon/admin-ui — Web 管理后台组件库（62 组件 + SAdminShell）
│   ├── dist/                   # 库构建产物 (shygon-admin-ui.mjs/.cjs + style.css + types/)
│   ├── dist-demo/              # 交互式组件实验室构建产物
│   ├── vite.lib.config.ts      # 标准库模式打包配置（Vue externalized）
│   ├── tsconfig.lib.json       # .d.ts 类型声明输出配置
│   └── src/
│       ├── index.ts            # 库统一入口（withInstall + ShygonAdminUI + 公共类型）
│       ├── global.d.ts         # Volar GlobalComponents 模板智能补全声明
│       ├── utils/install.ts    # withInstall 插件包装工具
│       ├── components/         # 62 个 S* 组件
│       ├── composables/        # useTheme / useToast / useNotification
│       ├── layout/             # AdminShell 布局壳
│       └── views/              # 6 大演示页（概览 / 图表中心 / 组件全景库 / 表格 / 表单 / 规范）
├── shygon-mobile-ui/           # @shygon/mobile-ui — 移动端 H5 组件库（56 组件）
│   ├── dist/                   # 库构建产物 (shygon-mobile-ui.mjs/.cjs + style.css + types/)
│   ├── dist-demo/              # 移动端真机展台演示站产物
│   ├── vite.lib.config.ts      # 标准库模式打包配置（Vue externalized）
│   ├── tsconfig.lib.json       # .d.ts 类型声明输出配置
│   └── src/
│       ├── index.ts            # 库统一入口（withInstall + ShygonMobileUI + 公共类型）
│       ├── global.d.ts         # Volar GlobalComponents 模板智能补全声明
│       ├── utils/install.ts    # withInstall + 弹层容器自适应解析（支持外部零配置挂载 body）
│       ├── components/         # 56 个 Sm* 组件
│       ├── composables/        # useTheme / useMobileToast
│       └── views/              # 4 大演示页（首页 / 发现 / 组件与图表 / 我的）
├── DESIGN_SYSTEM.md            # 设计语言规范与 118 个组件完整清单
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
- **[Web 管理端组件 API 手册 (`docs/ADMIN_COMPONENTS.md`)](./docs/ADMIN_COMPONENTS.md)** — 62 个 `S*` 组件 + `SAdminShell` + 3 个 Composable 速查
- **[移动端组件 API 手册 (`docs/MOBILE_COMPONENTS.md`)](./docs/MOBILE_COMPONENTS.md)** — 56 个 `Sm*` 组件 + 8 套触控图表与手势弹层速查
- **[主题与设计变量字典 (`docs/THEMING_AND_TOKENS.md`)](./docs/THEMING_AND_TOKENS.md)** — 双主题色板对照、Flat 2.0 配方与自定义品牌色
- **[工程架构与发布规范 (`docs/ARCHITECTURE.md`)](./docs/ARCHITECTURE.md)** — Monorepo 分层、库构建产物规范与发版清单
- **[设计系统规范 (`DESIGN_SYSTEM.md`)](./DESIGN_SYSTEM.md)** · **[贡献指南 (`CONTRIBUTING.md`)](./CONTRIBUTING.md)** · **[变更日志 (`CHANGELOG.md`)](./CHANGELOG.md)** · **[MIT 协议 (`LICENSE`)](./LICENSE)**

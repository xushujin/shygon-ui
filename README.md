# Shygon UI

> **暖茶森绿 × 清润亚麻 · 扁平化 2.0（Flat 2.0）跨端设计系统与 Vue 3 + TypeScript 组件库**

Shygon UI 是一套同时面向 **Web 管理后台（`shygon-admin-ui`）** 与 **移动端 H5（`shygon-mobile-ui`）** 的零第三方 UI 依赖组件体系，共内置 **118 个组件**（Web 端 **62 个** + 移动端 **56 个**），统一由共享设计变量底座 `@shygon/tokens` 驱动。

---

## 核心特色

- **差异化温暖视觉语言（Warm Tea Forest × Sage Linen）**
  - 摒弃冷峻科技蓝与纯白/纯黑高反差，底层采用带微弱森系呼吸感的 **清润亚麻 `#F3F4EE`**、**浅茶灰沙 `#EAECE4`** 与 **象牙暖瓷 `#FCFCF9`**，搭配 **暖茶森绿 `#2F6E51`** 主色与 **暖杉琥珀 / 温润陶土 / 嫩苔青 / 远山青** 语义色。
  - 完整内置 **晨露亚麻（Light）** 与 **暮林松烟（Warm Dark `#121714`）** 双主题，并提供实时 **设计系统调音台（`SThemeCustomizer`）** 动态切换主色倾向、同心圆角性格与亚麻纸纹。
- **扁平化 2.0 触感细节（Flat 2.0 Tactile Craft）**
  - 全量双端组件统一遵循 **微天光渐变表面 + 1px 顶部暖光描边（Rim Light） + 同心圆角几何 + 暖调多层次环境影**。
  - 全站数据指标采用 `tabular-nums` 等宽数字，动态更新零抖动。
- **双端同源有机动效体系**
  - Web 端与移动端共享三条物理贝塞尔曲线（`tactile` / `spring` / `out-expo`）。
  - **Web 管理端**：支持可拖拽调宽的折叠二级侧边栏（同级/同目录拖拽调序、高亮滑块平滑跟随、抵达双环光晕波与图标旋转）、可拖拽排序的 `<KeepAlive>` 多标签工作栏、`⌘K` 指令面板、聚光灯漫游指引（`STour`）。
  - **移动端 H5**：44px+ 拇指热区、支持点击与跟手滑动的悬浮毛玻璃底栏（抵达双环光晕波 + 360° 图标旋转）、可下拉拖拽关闭的底部抽屉（`SmSheet`）、三档磁吸悬浮面板、左滑操作列表、阻尼下拉刷新、手写茶墨签名板与 6 位安全数字键盘。
- **双端 1:1 完整 8 类零依赖数据可视化图表**
  - Web 端与移动端均内置 **面积图、柱状图、环形图、半圆仪表盘、六维雷达图、贡献热力图、转化漏斗图、迷你趋势图**，全部基于原生 SVG 打造，零外部图表库负担。

---

## 仓库结构

```text
shygon-ui/
├── packages/
│   └── tokens/            # @shygon/tokens — 双端共享 CSS 变量、Flat 2.0 表面与动效物理曲线
├── shygon-admin-ui/       # Web 管理端组件库（62 组件）+ 6 大完整示范页
│   ├── public/            # Shygon 折叶茶印 favicon.svg / favicon.ico
│   └── src/
│       ├── components/    # 62 个 S* 组件 + ShygonAdminUI 插件导出
│       ├── composables/   # useTheme / useToast / useNotification
│       ├── layout/        # AdminShell（二级菜单、同级拖拽调序、右侧拖拽调宽、多标签栏）
│       └── views/         # 暖意概览 / 数据图表中心 / 组件全景库 / 数据管理 / 表单工作台 / 设计规范
├── shygon-mobile-ui/      # 移动端 H5 组件库（56 组件）+ 4 大核心页 + 桌面端手机展台
│   ├── public/            # Shygon 折叶茶印（琥珀露珠版）favicon.svg / favicon.ico
│   └── src/
│       ├── components/    # 56 个 Sm* 组件 + ShygonMobileUI 插件导出
│       ├── composables/   # useTheme / useMobileToast
│       └── views/         # 首页 / 发现 / 组件全景（含 8 类图表）/ 我的
├── DESIGN_SYSTEM.md       # 设计规范与 118 个组件完整清单
└── package.json           # npm workspaces 根配置
```

---

## 快速开始

环境要求：Node.js `>= 18`（已验证于 Node v24 + npm 11）。

```bash
# 1. 安装依赖
npm install

# 2. 启动 Web 管理端（默认 http://localhost:5173）
npm run dev:admin

# 3. 另开终端启动移动端 H5（默认 http://localhost:5174）
npm run dev:mobile
```

### 构建与类型检查

```bash
# 双端严格 TypeScript 检查（vue-tsc --noEmit）+ Vite 生产构建
npm run build

# 单独构建
npm run build:admin
npm run build:mobile

# 仅执行类型检查
npm run typecheck
```

---

## 组件引入方式

双端均支持 **按需导入** 或 **Vue 插件全量注册**：

```ts
// Web 管理端（shygon-admin-ui）
import '@shygon/tokens/all.css'
import { ShygonAdminUI, SButton, SCard, SChartArea, useToast } from './src/components'

app.use(ShygonAdminUI)
```

```ts
// 移动端 H5（shygon-mobile-ui）
import '@shygon/tokens/all.css'
import { ShygonMobileUI, SmButton, SmTabBar, SmAreaChart, useMobileToast } from './src/components'

app.use(ShygonMobileUI)
```

---

## 组件规模总览（共 118 个组件）

| 端别 | 组件数 | 覆盖分类 |
| :--- | :---: | :--- |
| **Web 管理端 (`shygon-admin-ui`)** | **62** | 基础通用 (7) · 表单录入 (15) · 数据展示与 8 类图表 (21) · 导航与多标签/主题 (11) · 反馈浮层 (8) |
| **移动端 H5 (`shygon-mobile-ui`)** | **56** | 基础布局 (7) · 表单与手势录入 (13) · 数据展示与 8 类图表 (22) · 导航分栏 (7) · 反馈弹层 (7) |

详细组件列表与色彩/动效 Token 定义见 [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md)。

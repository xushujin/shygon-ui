# 主题与设计变量字典（`@shygon/tokens`）

Shygon UI 通过语义 CSS Custom Properties 统一驱动 Web 端与移动端，所有组件均不硬编码色值，只需覆写 `:root` 变量即可快速定制品牌皮肤。

---

## 一、双主题核心色板对照

| 语义变量 | 晨露亚麻 (`data-theme="light"`) | 暮林松烟 (`data-theme="dark"`) | 用途 |
| :--- | :---: | :---: | :--- |
| `--sg-bg-canvas` | `#F3F4EE` | `#121714` | 应用底层主画布 |
| `--sg-bg-subtle` | `#EAECE4` | `#181F1B` | 侧栏、多标签轨、分区底板 |
| `--sg-bg-surface` | `#FCFCF9` | `#1F2823` | 核心卡片承载面 |
| `--sg-bg-elevated` | `#FFFFFF` | `#27322C` | 弹窗、下拉菜单、浮层控件 |
| `--sg-bg-inset` | `#E2E5DB` | `#0E1310` | 开关滑槽、分段底座、进度底轨 |
| `--sg-bg-inverse` | `#1B3628` | `#283A30` | 深色反白浮层（Tooltip/批处理浮岛/移动端气泡与胶囊 Toast） |
| `--sg-table-stripe` | `rgba(29,46,37,0.024)` | `rgba(240,246,242,0.032)` | 数据表格斑马纹交替行底色 |
| `--sg-float-glass-bg` | `rgba(243,244,238,0.28)` | `rgba(18,25,21,0.38)` | 悬浮透明玻璃胶囊菜单底色 |
| `--sg-primary-500` | `#2F6E51` | `#4A9A71` | 核心品牌主色（暖茶森绿） |
| `--sg-primary-600` | `#245840` | `#60B086` | 悬浮态 / 强调文字 |
| `--sg-amber-500` | `#C4833F` | `#DFA05B` | 暖杉琥珀（亮点 / 提醒） |
| `--sg-clay-500` | `#C26148` | `#DF7D63` | 温润陶土（警示 / 删除） |
| `--sg-moss-500` | `#52874A` | `#77B36B` | 嫩苔青（成功 / 增长） |
| `--sg-mist-500` | `#457780` | `#6EA5AE` | 远山青（中性信息 / 图表） |
| `--sg-text-primary` | `#1B2520` | `#EDF2EE` | 主标题与正文（松烟暖墨） |
| `--sg-text-secondary` | `#515E57` | `#A3B0A8` | 次要正文与说明 |
| `--sg-text-tertiary` | `#7F8B84` | `#707E76` | 辅助信息与时间戳 |

---

## 二、扁平化 2.0 表面配方（Flat 2.0 Surface Tokens）

为保证 Web 与移动端所有组件质感高度一致，统一通过以下表面梯度与暖光描边组合渲染：

- **抬升卡片 / 控件**：`background: var(--sg-surface-grad)` 或 `var(--sg-elevated-grad)` + `border: 1px solid var(--sg-border-subtle)` + `box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-sm)`
- **彩色柔光控件**：`--sg-soft-grad` / `--sg-amber-grad` / `--sg-clay-grad` + 匹配细描边 + `inset 0 1px 0 var(--sg-rim-tint)`
- **凹槽容器**：`background: var(--sg-bg-inset)` + `box-shadow: var(--sg-shadow-inset)`
- **纸感微噪点**：给 `<body>` 添加 `.sg-linen-grain` 类，叠加 `2.4%` 纯内联 SVG 噪点纹理

---

## 三、有机动效物理曲线（Motion Tokens）

| 变量 | 贝塞尔曲线 | 建议时长 | 适用场景 |
| :--- | :--- | :---: | :--- |
| `--sg-ease-tactile` | `cubic-bezier(0.22, 1, 0.36, 1)` | `180ms` | 悬浮态、色彩渐变、按压反馈 |
| `--sg-ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `300ms` | 开关滑块、胶囊指示器、图标旋转、粒子微效 |
| `--sg-ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | `360ms` | 抽屉、底部面板、手风琴展开、页面滑入 |

### 减弱动效模式
在 `<html>` 上设置 `data-reduced-motion="true"` 即可一键关闭全站过渡与关键帧动画（适合无障碍或低功耗模式）。

---

## 四、快速覆写品牌主色示例

```css
:root {
  --sg-primary-500: #C46445;
  --sg-primary-600: #A64E32;
  --sg-primary-gradient: linear-gradient(180deg, #CF7051 0%, #B85A3C 100%);
  --sg-primary-soft: rgba(196, 100, 69, 0.11);
  --sg-primary-ring: rgba(196, 100, 69, 0.24);
  --sg-bg-canvas: #F7F3EE;
  --sg-bg-subtle: #EFEAE3;
}
```

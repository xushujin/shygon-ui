# 参与贡献（Contributing Guide）

感谢关注 **Shygon UI**！本文档说明仓库结构、组件编码规范与提交流程。

## 目录与包职责

| 目录 | 包名 | 职责 |
| :--- | :--- | :--- |
| `packages/tokens` | `@shygon/tokens` | 框架无关的设计变量、Flat 2.0 表面、动效曲线、主题工具与 4 国语言包 |
| `shygon-admin-ui` | `@shygon/admin-ui` | Web 管理后台 Vue 3 组件库（`S*` 前缀，72 组件）与交互演示站 |
| `shygon-mobile-ui` | `@shygon/mobile-ui` | 移动端 H5 Vue 3 组件库（`Sm*` 前缀，62 组件）与手机展台演示站 |
| `packages/nuxt` | `@shygon/nuxt` | Nuxt 3 官方集成模块（样式自动注入与 SSR `data-theme` 防闪烁） |
| `packages/cli` | `@shygon/cli` | 零依赖初始化与环境诊断命令行工具（`shygon init` / `shygon doctor`） |
| `docs-site` | VitePress 文档站 | 交互式组件示例与在线 Props 演练场 |

## 新增组件规范

1. **视觉与 Token 约束**：
   - 禁止在组件样式中硬编码颜色值，必须引用 `@shygon/tokens` 语义 CSS 变量（确保「晨露亚麻」与「暮林松烟」双主题自动适配）。
   - 所有交互表面与卡片遵循 Flat 2.0 配方：微渐变底（`--sg-surface-grad` / `--sg-elevated-grad`）+ `inset 0 1px 0 var(--sg-rim-light)` + 暖调阴影。
2. **命名与导出**：
   - Web 组件统一使用 `S` 前缀（如 `SButton.vue`），移动端组件统一使用 `Sm` 前缀（如 `SmButton.vue`）。
   - 在对应包的 `src/index.ts` 中使用 `withInstall(Comp, 'Name')` 包装导出，并同步补充公共类型导出、`src/global.d.ts` 中的 `GlobalComponents` 声明、`src/resolver.ts` 白名单及 `docs/` 手册条目。
3. **验证命令**：
   提交前请确保以下 6 项质量门禁全部通过：
   ```bash
   npm run lint
   npm test
   npm run typecheck
   npm run build
   npm run smoke:pack
   npm run docs:build
   ```

# 工程架构与发布规范（Architecture & Release）

## 一、Monorepo 分层设计（5 包架构）

```text
           @shygon/tokens (纯 CSS + TS + 4 语言包，零框架依赖)
                ▲                         ▲
                │                         │
        @shygon/admin-ui          @shygon/mobile-ui
        (Vue 3 · Web 72 组件)     (Vue 3 · Mobile 62 组件)
                ▲                         ▲
                └──────────┬──────────────┘
                           │
              @shygon/nuxt  ·  @shygon/cli
              (Nuxt 3 模块)    (零依赖脚手架)
```

1. **单一真源原则**：
   - 每个组件包均以 `src/index.ts` 为唯一组件与类型导出入口，`src/components/index.ts` 仅作轻量 re-export，避免重复维护两份清单。
   - 库源码（`src/components/**`、`src/layout/**`、`src/composables/**`、`src/utils/**`）一律使用 **相对路径导入**（禁用 `@/` 别名），确保生成的 `dist/types/**/*.d.ts` 在任意外部消费项目中均可无痛解析。
2. **开发与构建解耦**：
   - **库构建（`npm run build:lib`）**：通过 `vite.lib.config.ts` 输出 ESM（`.mjs`）+ CJS（`.cjs`）+ UMD（`.umd.js`）+ 单文件样式（`style.css`），并将 `vue` 设为 `external`；通过 `vite.es.config.ts` 输出 `dist/es/` 组件级按需拆包产物；通过 `tsconfig.lib.json`（`allowImportingTsExtensions: false`, `rootDir: "./src"`）输出干净的标准 `.d.ts` 声明至 `dist/types/` 并复制 `global.d.ts`。
   - **演示站构建（`npm run build:demo`）**：构建交互式组件实验室与手机展台至独立目录 `dist-demo/`，与发布包目录 `dist/` 彻底隔离。

---

## 二、标准导出契约（`package.json`）

```json
{
  "sideEffects": ["**/*.css"],
  "main": "./dist/shygon-admin-ui.cjs",
  "module": "./dist/shygon-admin-ui.mjs",
  "types": "./dist/types/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/types/index.d.ts",
      "import": "./dist/shygon-admin-ui.mjs",
      "require": "./dist/shygon-admin-ui.cjs"
    },
    "./style.css": "./dist/style.css",
    "./umd": "./dist/shygon-admin-ui.umd.js",
    "./es/*": "./dist/es/*",
    "./global": {
      "types": "./dist/types/global.d.ts"
    }
  },
  "peerDependencies": {
    "vue": "^3.4.0"
  }
}
```

---

## 三、发版前检查清单（Release Checklist）

1. 执行代码规范检查：`npm run lint`
2. 执行单元测试与 Vue SSR 测试：`npm test`
3. 执行全量类型校验：`npm run typecheck`
4. 执行全量构建（tokens + nuxt + 双端库包 + 双端演示站）：`npm run build`
5. 执行真实 `.tgz` 消费端冒烟测试（自动核查 `dist/types/` 无 `@/` 别名泄漏）：`npm run smoke:pack`
6. 构建 VitePress 交互式文档站：`npm run docs:build`
7. 核查 `CHANGELOG.md`、各包 `version` 与 `README.md` 同步更新
8. 按依赖顺序发布至 npm / 私有仓库：
   ```bash
   npm publish --workspace=@shygon/tokens
   npm publish --workspace=@shygon/admin-ui
   npm publish --workspace=@shygon/mobile-ui
   npm publish --workspace=@shygon/nuxt
   npm publish --workspace=@shygon/cli
   ```

#!/usr/bin/env node
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const args = process.argv.slice(2)
const cmd = args[0] ?? 'help'
const cwd = process.cwd()

const printHelp = () => {
  console.log(`
Shygon UI CLI (v1.0.0) — 暖茶森绿 × 清润亚麻 · 扁平化 2.0

用法:
  shygon init [--target admin|mobile]   生成 shygon.theme.css 主题覆盖模板并输出接入指引
  shygon doctor                         检测当前项目 Node / Vue / Shygon UI 接入健康状态
  shygon help                           查看帮助信息
`)
}

const runInit = () => {
  const targetIdx = args.indexOf('--target')
  const target = targetIdx >= 0 ? args[targetIdx + 1] : 'admin'
  const pkgName = target === 'mobile' ? '@shygon/mobile-ui' : '@shygon/admin-ui'
  const resolverName = target === 'mobile' ? 'ShygonMobileResolver' : 'ShygonAdminResolver'
  const themeFile = resolve(cwd, 'shygon.theme.css')

  if (!existsSync(themeFile)) {
    writeFileSync(
      themeFile,
      `/* Shygon UI 自定义品牌主题变量（按需覆写） */
:root {
  --sg-primary-500: #2F6E51;
  --sg-primary-600: #245840;
  --sg-bg-canvas: #F3F4EE;
  --sg-bg-subtle: #EAECE4;
}
`,
    )
    console.log(`✓ 已生成主题覆写文件: ${themeFile}`)
  } else {
    console.log(`• 已存在 ${themeFile}，跳过覆盖`)
  }

  console.log(`
下一步接入步骤（${pkgName}）：

1. 安装依赖:
   npm install ${pkgName} vue

2. 在 main.ts 中引入样式与插件:
   import ShygonUI from '${pkgName}'
   import '${pkgName}/style.css'
   import './shygon.theme.css'
   app.use(ShygonUI, { theme: 'light' })

3. （可选）在 vite.config.ts 中启用自动按需引入:
   import Components from 'unplugin-vue-components/vite'
   import { ${resolverName} } from '${pkgName}'
   // plugins: [Components({ resolvers: [${resolverName}()] })]
`)
}

const runDoctor = () => {
  console.log(`Shygon UI Doctor`)
  console.log(`• Node.js: ${process.version}`)
  const pkgPath = resolve(cwd, 'package.json')
  if (!existsSync(pkgPath)) {
    console.log('! 当前目录未发现 package.json')
    return
  }
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'))
  const allDeps = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) }
  console.log(`• 项目名: ${pkg.name ?? '(unnamed)'}`)
  console.log(`• Vue: ${allDeps.vue ?? '未检测到'}`)
  console.log(`• @shygon/tokens: ${allDeps['@shygon/tokens'] ?? '未安装'}`)
  console.log(`• @shygon/admin-ui: ${allDeps['@shygon/admin-ui'] ?? '未安装'}`)
  console.log(`• @shygon/mobile-ui: ${allDeps['@shygon/mobile-ui'] ?? '未安装'}`)
}

if (cmd === 'init') runInit()
else if (cmd === 'doctor') runDoctor()
else printHelp()

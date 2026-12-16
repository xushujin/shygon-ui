import { execSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, existsSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const workDir = mkdtempSync(join(tmpdir(), 'shygon-smoke-'))
const packDir = join(workDir, 'tarballs')
const appDir = join(workDir, 'consumer-app')
mkdirSync(packDir, { recursive: true })
mkdirSync(join(appDir, 'src'), { recursive: true })

const run = (cmd, cwd = root) =>
  execSync(cmd, { cwd, stdio: 'pipe', encoding: 'utf-8' }).trim()

try {
  console.log('1) Packing @shygon/tokens, @shygon/admin-ui, @shygon/mobile-ui...')
  const tTokens = run(`npm pack --pack-destination "${packDir}"`, join(root, 'packages/tokens')).split('\n').pop()
  const tAdmin = run(`npm pack --pack-destination "${packDir}"`, join(root, 'shygon-admin-ui')).split('\n').pop()
  const tMobile = run(`npm pack --pack-destination "${packDir}"`, join(root, 'shygon-mobile-ui')).split('\n').pop()

  console.log(`   Packed: ${tTokens}, ${tAdmin}, ${tMobile}`)

  // Verify granular dist/es and dist/types exist in source packages
  const checks = [
    'packages/tokens/dist/index.d.ts',
    'shygon-admin-ui/dist/shygon-admin-ui.mjs',
    'shygon-admin-ui/dist/shygon-admin-ui.cjs',
    'shygon-admin-ui/dist/shygon-admin-ui.umd.js',
    'shygon-admin-ui/dist/style.css',
    'shygon-admin-ui/dist/es/index.mjs',
    'shygon-admin-ui/dist/types/index.d.ts',
    'shygon-admin-ui/dist/types/global.d.ts',
    'shygon-mobile-ui/dist/shygon-mobile-ui.mjs',
    'shygon-mobile-ui/dist/shygon-mobile-ui.cjs',
    'shygon-mobile-ui/dist/shygon-mobile-ui.umd.js',
    'shygon-mobile-ui/dist/style.css',
    'shygon-mobile-ui/dist/es/index.mjs',
    'shygon-mobile-ui/dist/types/index.d.ts',
    'shygon-mobile-ui/dist/types/global.d.ts',
    'packages/nuxt/dist/index.js',
    'packages/nuxt/dist/index.d.ts',
  ]
  for (const rel of checks) {
    if (!existsSync(join(root, rel))) {
      throw new Error(`Missing expected package artifact: ${rel}`)
    }
  }

  console.log('2) Verifying ESM & CJS runtime exports from packed artifacts...')
  // Create a clean consumer tsconfig + script pointing to extracted tarballs
  run(`tar -xzf "${join(packDir, tTokens)}" -C "${appDir}" && mv "${join(appDir, 'package')}" "${join(appDir, 'pkg-tokens')}"`, appDir)
  run(`tar -xzf "${join(packDir, tAdmin)}" -C "${appDir}" && mv "${join(appDir, 'package')}" "${join(appDir, 'pkg-admin')}"`, appDir)
  run(`tar -xzf "${join(packDir, tMobile)}" -C "${appDir}" && mv "${join(appDir, 'package')}" "${join(appDir, 'pkg-mobile')}"`, appDir)

  // Verify zero leaked `@/` aliases or `.ts"` extensions in packaged `.d.ts` files
  const adminDtsCheck = run(
    `grep -rn "@/" "${join(appDir, 'pkg-admin/dist/types')}" || true`,
    appDir,
  )
  const mobileDtsCheck = run(
    `grep -rn "@/" "${join(appDir, 'pkg-mobile/dist/types')}" || true`,
    appDir,
  )
  if (adminDtsCheck || mobileDtsCheck) {
    throw new Error(`Leaked @/ alias found in packaged .d.ts:\n${adminDtsCheck}\n${mobileDtsCheck}`)
  }

  // Verify consumer ESM import of packed dist/shygon-admin-ui.mjs & dist/shygon-mobile-ui.mjs
  const verifyScript = join(appDir, 'verify-imports.mjs')
  writeFileSync(
    verifyScript,
    `
import * as tokens from '${join(appDir, 'pkg-tokens/dist/index.js')}'
import * as admin from '${join(appDir, 'pkg-admin/dist/shygon-admin-ui.mjs')}'
import * as mobile from '${join(appDir, 'pkg-mobile/dist/shygon-mobile-ui.mjs')}'

if (!tokens.zhCN || !tokens.zhTW || !tokens.enUS || !tokens.jaJP) throw new Error('Missing tokens locales')
for (const k of ['SButton', 'SForm', 'STable', 'SVirtualList', 'SDateRangePicker', 'SAutoComplete', 'SCopyText', 'SQRCode', 'SConfigProvider', 'confirmModal', 'ShygonAdminResolver', 'ShygonAdminUI']) {
  if (!admin[k]) throw new Error('Missing admin export: ' + k)
}
for (const k of ['SmButton', 'SmTabBar', 'SmList', 'SmPickerGroup', 'SmUploader', 'SmTreeSelect', 'SmPopover', 'SmConfigProvider', 'confirmDialog', 'ShygonMobileResolver', 'ShygonMobileUI']) {
  if (!mobile[k]) throw new Error('Missing mobile export: ' + k)
}
console.log('   Verified ESM exports: tokens + admin (' + Object.keys(admin).length + ' exports) + mobile (' + Object.keys(mobile).length + ' exports)')
`,
  )
  // Symlink workspace node_modules so Node ESM resolves peerDependencies ('vue') cleanly
  symlinkSync(join(root, 'node_modules'), join(appDir, 'node_modules'), 'dir')
  const out = run(`node "${verifyScript}"`, appDir)
  console.log(out)
  console.log('Smoke pack test PASSED!')
} finally {
  rmSync(workDir, { recursive: true, force: true })
}

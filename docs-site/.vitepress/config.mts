import { defineConfig } from 'vitepress'
import { fileURLToPath, URL } from 'node:url'

const rawBase = process.env.VITEPRESS_BASE?.trim() || '/'
const base = `/${rawBase.replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/+$/, '/')

export default defineConfig({
  base,
  title: 'Shygon UI',
  description: '暖茶森绿 × 清润亚麻 · 扁平化 2.0 Vue 3 跨端组件库（134 个组件）',
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['link', { rel: 'alternate icon', href: `${base}favicon.ico` }],
  ],
  themeConfig: {
    siteTitle: 'Shygon UI',
    nav: [
      { text: '快速上手', link: '/guide/getting-started' },
      { text: '在线演练场', link: '/components/playground' },
      { text: 'Web 组件', link: '/components/admin' },
      { text: '移动端组件', link: '/components/mobile' },
      { text: 'AI 接入指南', link: '/guide/ai' },
    ],
    sidebar: [
      {
        text: '指南',
        items: [
          { text: '快速上手与按需引入', link: '/guide/getting-started' },
          { text: 'AI 编程助手接入规范', link: '/guide/ai' },
        ],
      },
      {
        text: '交互式组件演练',
        items: [
          { text: '在线 Props 调试台', link: '/components/playground' },
          { text: 'Web 管理端 (@shygon/admin-ui)', link: '/components/admin' },
          { text: '移动端 H5 (@shygon/mobile-ui)', link: '/components/mobile' },
        ],
      },
    ],
    search: {
      provider: 'local',
    },
    outline: {
      label: '本页目录',
    },
  },
  vite: {
    resolve: {
      alias: [
        {
          find: '@shygon/tokens/all.css',
          replacement: fileURLToPath(new URL('../../packages/tokens/src/all.css', import.meta.url)),
        },
        {
          find: /^@shygon\/tokens$/,
          replacement: fileURLToPath(new URL('../../packages/tokens/src/index.ts', import.meta.url)),
        },
        {
          find: /^@shygon\/admin-ui$/,
          replacement: fileURLToPath(new URL('../../shygon-admin-ui/src/index.ts', import.meta.url)),
        },
        {
          find: /^@shygon\/mobile-ui$/,
          replacement: fileURLToPath(new URL('../../shygon-mobile-ui/src/index.ts', import.meta.url)),
        },
      ],
    },
  },
})

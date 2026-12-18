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
    [
      'script',
      {},
      `try{if(!localStorage.getItem('vitepress-theme-appearance'))localStorage.setItem('vitepress-theme-appearance','light')}catch{}`,
    ],
  ],
  themeConfig: {
    siteTitle: 'Shygon UI',
    nav: [
      { text: '指南', link: '/guide/getting-started' },
      { text: 'Web 组件 (72)', link: '/components/admin' },
      { text: '移动端 (62)', link: '/components/mobile' },
      { text: 'Props 调试台', link: '/components/playground' },
      {
        text: '在线体验',
        items: [
          { text: '完整 Web 管理后台演示', link: '/demo/admin/', target: '_blank' },
          { text: '完整移动端 H5 手机展台', link: '/demo/mobile/', target: '_blank' },
        ],
      },
      { text: 'AI 接入', link: '/guide/ai' },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/xushujin/shygon-ui' },
    ],
    sidebar: [
      {
        text: '入门与规范',
        items: [
          { text: '快速上手与按需引入', link: '/guide/getting-started' },
          { text: '设计语言与视觉体系', link: '/guide/design-system' },
          { text: '主题与设计变量字典', link: '/guide/tokens' },
          { text: '工程架构与发版规范', link: '/guide/architecture' },
          { text: 'AI 编程助手接入规范', link: '/guide/ai' },
        ],
      },
      {
        text: '组件库与交互演示',
        items: [
          { text: 'Web 管理端 (@shygon/admin-ui · 72)', link: '/components/admin' },
          { text: '移动端 H5 (@shygon/mobile-ui · 62)', link: '/components/mobile' },
          { text: '在线 Props 调试台', link: '/components/playground' },
        ],
      },
      {
        text: '完整交互演示站',
        items: [
          { text: '打开 Web 完整演示站 ↗', link: '/demo/admin/', target: '_blank' },
          { text: '打开移动端 H5 展台 ↗', link: '/demo/mobile/', target: '_blank' },
        ],
      },
      {
        text: '开源仓库',
        items: [
          { text: 'GitHub 项目源码 ↗', link: 'https://github.com/xushujin/shygon-ui', target: '_blank' },
          { text: 'Gitee 国内镜像 ↗', link: 'https://gitee.com/xushujin/shygon-ui', target: '_blank' },
        ],
      },
    ],
    search: {
      provider: 'local',
    },
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    footer: {
      message: '基于 MIT License 开源协议发布 · 暖茶森绿 × 清润亚麻 Flat 2.0',
      copyright: 'Copyright © 2026 Shygon UI Contributors',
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

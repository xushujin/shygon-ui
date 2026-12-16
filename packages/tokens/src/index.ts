export type ShygonTheme = 'light' | 'dark'
export { zhCN, zhTW, enUS, jaJP, type ShygonLocale } from './locales.js'

export interface ColorSwatch {
  name: string
  cnName: string
  token: string
  lightHex: string
  darkHex: string
  usage: string
}

export const SHYGON_PALETTE: Record<string, ColorSwatch[]> = {
  brand: [
    { name: 'Tea Leaf 50', cnName: '晨露浅茶', token: '--sg-primary-50', lightHex: '#EFF6F2', darkHex: 'rgba(79,160,118,0.12)', usage: '柔和选中底、轻提示面' },
    { name: 'Tea Leaf 200', cnName: '春芽嫩绿', token: '--sg-primary-200', lightHex: '#B7D8C6', darkHex: 'rgba(79,160,118,0.32)', usage: '边框强调、文字选区' },
    { name: 'Tea Forest 500', cnName: '暖茶森绿', token: '--sg-primary-500', lightHex: '#2F6E51', darkHex: '#4A9A71', usage: '主按钮、品牌标识、主激活态' },
    { name: 'Deep Moss 600', cnName: '幽林深苔', token: '--sg-primary-600', lightHex: '#245840', darkHex: '#60B086', usage: '悬浮态、主色深调' },
    { name: 'Pine Ink 800', cnName: '深林松青', token: '--sg-primary-800', lightHex: '#153526', darkHex: '#234E38', usage: '深色品牌卡片与对比容器' },
  ],
  linen: [
    { name: 'Sage Linen', cnName: '清润亚麻', token: '--sg-bg-canvas', lightHex: '#F3F4EE', darkHex: '#121714', usage: '应用底层主画布（与森绿同源呼吸）' },
    { name: 'Tea Mist Sand', cnName: '浅茶灰沙', token: '--sg-bg-subtle', lightHex: '#EAECE4', darkHex: '#181F1B', usage: '导航区、分区底板' },
    { name: 'Ivory Paper', cnName: '象牙暖瓷', token: '--sg-bg-surface', lightHex: '#FCFCF9', darkHex: '#1F2823', usage: 'Flat 2.0 核心卡片表面' },
    { name: 'Ceramic White', cnName: '通透瓷白', token: '--sg-bg-elevated', lightHex: '#FFFFFF', darkHex: '#27322C', usage: '弹窗、菜单、悬浮控件' },
    { name: 'Moss Stone', cnName: '浅苔凹槽', token: '--sg-bg-inset', lightHex: '#E2E5DB', darkHex: '#0E1310', usage: '开关滑槽、分段底座' },
  ],
  semantic: [
    { name: 'Cedar Amber', cnName: '暖杉琥珀', token: '--sg-amber-500', lightHex: '#C68642', darkHex: '#DFA05B', usage: '温暖点缀、警示、星级高亮' },
    { name: 'Terracotta Clay', cnName: '温润陶土', token: '--sg-clay-500', lightHex: '#C2654A', darkHex: '#DE7F64', usage: '错误提示、删除、紧急徽章' },
    { name: 'Young Moss', cnName: '嫩苔青', token: '--sg-moss-500', lightHex: '#5C8A4E', darkHex: '#7EB36E', usage: '成功态、正向增长指标' },
    { name: 'Mountain Mist', cnName: '远山青', token: '--sg-mist-500', lightHex: '#4E7A82', darkHex: '#72A4AD', usage: '中性信息、标签、辅助图表' },
  ],
}

export const SHYGON_MOTION = [
  {
    name: 'Tactile',
    cnName: '温润触感',
    token: '--sg-ease-tactile',
    bezier: 'cubic-bezier(0.22, 1, 0.36, 1)',
    duration: '180ms',
    usage: '悬浮微抬、色彩过渡、微反馈',
  },
  {
    name: 'Organic Spring',
    cnName: '有机回弹',
    token: '--sg-ease-spring',
    bezier: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    duration: '300ms',
    usage: '开关滑块、分段指示胶囊、点赞粒子',
  },
  {
    name: 'Expo Decel',
    cnName: '丝滑舒展',
    token: '--sg-ease-out-expo',
    bezier: 'cubic-bezier(0.16, 1, 0.3, 1)',
    duration: '360ms',
    usage: '抽屉滑出、底部弹出面板、页面进场',
  },
] as const

export function applyTheme(theme: ShygonTheme): void {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme)
  }
}

export function getInitialTheme(storageKey = 'shygon-theme'): ShygonTheme {
  if (typeof window === 'undefined') return 'light'
  try {
    const saved = window.localStorage.getItem(storageKey)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // ignore storage errors
  }
  return 'light'
}

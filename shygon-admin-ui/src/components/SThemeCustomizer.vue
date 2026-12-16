<script setup lang="ts">
import { ref, watch } from 'vue'
import SDrawer from './SDrawer.vue'
import SSwitch from './SSwitch.vue'
import SSegmented from './SSegmented.vue'
import SButton from './SButton.vue'
import { useTheme } from '../composables/useTheme'
import { useToast } from '../composables/useToast'
import { useShygonConfig } from '../composables/useConfig'

const open = defineModel<boolean>({ default: false })
const { theme, setTheme } = useTheme()
const { push } = useToast()
const { locale, setLocale } = useShygonConfig()

const accent = ref('tea')
const radiusMode = ref('balanced')
const grainOn = ref(true)

const accents = [
  {
    id: 'tea',
    name: '暖茶森绿',
    p50: '#EFF6F2',
    p100: '#DCECE3',
    p200: '#B7D8C6',
    p300: '#87BD9F',
    p400: '#559876',
    p500: '#2F6E51',
    p600: '#245840',
    p700: '#1C4532',
    grad: 'linear-gradient(180deg, #397D5E 0%, #2B654A 100%)',
    gradH: 'linear-gradient(180deg, #327255 0%, #23573F 100%)',
    softGrad: 'linear-gradient(180deg, #F0F7F3 0%, #E3EFE8 100%)',
    forestGrad: 'linear-gradient(155deg, #2D6248 0%, #1B4230 100%)',
    soft: 'rgba(47, 110, 81, 0.10)',
    softHover: 'rgba(47, 110, 81, 0.16)',
    border: 'rgba(47, 110, 81, 0.20)',
    ring: 'rgba(47, 110, 81, 0.22)',
    glow: 'rgba(85, 152, 118, 0.40)',
    shadow: '0 4px 12px -2px rgba(47, 110, 81, 0.28), 0 1.5px 3px rgba(47, 110, 81, 0.18)',
    shadowH: '0 6px 18px -3px rgba(47, 110, 81, 0.36), 0 2px 5px rgba(47, 110, 81, 0.20)',
    canvas: '#F3F4EE',
    subtle: '#EAECE4',
    inset: '#E2E5DB',
    inverse: '#1B3628',
  },
  {
    id: 'terracotta',
    name: '赤陶暖橙',
    p50: '#FDF3EF',
    p100: '#F9E2D9',
    p200: '#F0C0AE',
    p300: '#E39A80',
    p400: '#D67B5C',
    p500: '#C46445',
    p600: '#A64E32',
    p700: '#863D26',
    grad: 'linear-gradient(180deg, #CF7051 0%, #B85A3C 100%)',
    gradH: 'linear-gradient(180deg, #C06243 0%, #A24C30 100%)',
    softGrad: 'linear-gradient(180deg, #FDF2EE 0%, #F7E2DA 100%)',
    forestGrad: 'linear-gradient(155deg, #A94F33 0%, #6E301D 100%)',
    soft: 'rgba(196, 100, 69, 0.11)',
    softHover: 'rgba(196, 100, 69, 0.18)',
    border: 'rgba(196, 100, 69, 0.24)',
    ring: 'rgba(196, 100, 69, 0.24)',
    glow: 'rgba(214, 123, 92, 0.42)',
    shadow: '0 4px 12px -2px rgba(196, 100, 69, 0.28), 0 1.5px 3px rgba(196, 100, 69, 0.18)',
    shadowH: '0 6px 18px -3px rgba(196, 100, 69, 0.36), 0 2px 5px rgba(196, 100, 69, 0.20)',
    canvas: '#F7F3EE',
    subtle: '#EFEAE3',
    inset: '#E6DFD6',
    inverse: '#3A231B',
  },
  {
    id: 'amber',
    name: '琥珀蜜金',
    p50: '#FCF6EC',
    p100: '#F7E9D2',
    p200: '#ECD0A3',
    p300: '#DFB371',
    p400: '#CF964B',
    p500: '#B97A35',
    p600: '#9A6225',
    p700: '#7B4D1B',
    grad: 'linear-gradient(180deg, #C78740 0%, #AF702C 100%)',
    gradH: 'linear-gradient(180deg, #B97934 0%, #995F22 100%)',
    softGrad: 'linear-gradient(180deg, #FCF5EA 0%, #F5E8D5 100%)',
    forestGrad: 'linear-gradient(155deg, #9C6426 0%, #653F16 100%)',
    soft: 'rgba(185, 122, 53, 0.12)',
    softHover: 'rgba(185, 122, 53, 0.19)',
    border: 'rgba(185, 122, 53, 0.25)',
    ring: 'rgba(185, 122, 53, 0.24)',
    glow: 'rgba(207, 150, 75, 0.42)',
    shadow: '0 4px 12px -2px rgba(185, 122, 53, 0.28), 0 1.5px 3px rgba(185, 122, 53, 0.18)',
    shadowH: '0 6px 18px -3px rgba(185, 122, 53, 0.36), 0 2px 5px rgba(185, 122, 53, 0.20)',
    canvas: '#F6F4ED',
    subtle: '#EEEBE1',
    inset: '#E5E0D4',
    inverse: '#352819',
  },
  {
    id: 'mist',
    name: '远山松青',
    p50: '#EEF5F6',
    p100: '#D9E8EA',
    p200: '#B2D1D5',
    p300: '#84B4BB',
    p400: '#5C8D96',
    p500: '#3D6E78',
    p600: '#2E5861',
    p700: '#22444B',
    grad: 'linear-gradient(180deg, #467A85 0%, #36646E 100%)',
    gradH: 'linear-gradient(180deg, #3D6F79 0%, #2D565F 100%)',
    softGrad: 'linear-gradient(180deg, #EFF6F7 0%, #E0EEF0 100%)',
    forestGrad: 'linear-gradient(155deg, #346069 0%, #1E3D44 100%)',
    soft: 'rgba(61, 110, 120, 0.11)',
    softHover: 'rgba(61, 110, 120, 0.18)',
    border: 'rgba(61, 110, 120, 0.22)',
    ring: 'rgba(61, 110, 120, 0.24)',
    glow: 'rgba(92, 141, 150, 0.42)',
    shadow: '0 4px 12px -2px rgba(61, 110, 120, 0.28), 0 1.5px 3px rgba(61, 110, 120, 0.18)',
    shadowH: '0 6px 18px -3px rgba(61, 110, 120, 0.36), 0 2px 5px rgba(61, 110, 120, 0.20)',
    canvas: '#F1F5F5',
    subtle: '#E7EDED',
    inset: '#DDE5E6',
    inverse: '#1A3136',
  },
]

const clearInlineTokens = () => {
  const root = document.documentElement.style
  ;[
    '--sg-primary-50',
    '--sg-primary-100',
    '--sg-primary-200',
    '--sg-primary-300',
    '--sg-primary-400',
    '--sg-primary-500',
    '--sg-primary-600',
    '--sg-primary-700',
    '--sg-primary-gradient',
    '--sg-primary-gradient-hover',
    '--sg-soft-grad',
    '--sg-forest-grad',
    '--sg-primary-soft',
    '--sg-primary-soft-hover',
    '--sg-primary-border',
    '--sg-primary-ring',
    '--sg-primary-glow',
    '--sg-shadow-primary',
    '--sg-shadow-primary-hover',
    '--sg-bg-canvas',
    '--sg-bg-subtle',
    '--sg-bg-inset',
    '--sg-bg-inverse',
  ].forEach((k) => root.removeProperty(k))
}

const applyAccent = (id: string) => {
  accent.value = id
  const item = accents.find((a) => a.id === id)
  if (!item) return
  if (id === 'tea') {
    clearInlineTokens()
    return
  }
  const root = document.documentElement.style
  root.setProperty('--sg-primary-200', item.p200)
  root.setProperty('--sg-primary-300', item.p300)
  root.setProperty('--sg-primary-400', item.p400)
  root.setProperty('--sg-primary-500', item.p500)
  root.setProperty('--sg-primary-600', item.p600)
  root.setProperty('--sg-primary-700', item.p700)
  root.setProperty('--sg-primary-gradient', item.grad)
  root.setProperty('--sg-primary-gradient-hover', item.gradH)
  root.setProperty('--sg-forest-grad', item.forestGrad)
  root.setProperty('--sg-primary-soft', item.soft)
  root.setProperty('--sg-primary-soft-hover', item.softHover)
  root.setProperty('--sg-primary-border', item.border)
  root.setProperty('--sg-primary-ring', item.ring)
  root.setProperty('--sg-primary-glow', item.glow)
  root.setProperty('--sg-shadow-primary', item.shadow)
  root.setProperty('--sg-shadow-primary-hover', item.shadowH)
  root.setProperty('--sg-bg-inverse', item.inverse)
  if (theme.value === 'light') {
    root.setProperty('--sg-primary-50', item.p50)
    root.setProperty('--sg-primary-100', item.p100)
    root.setProperty('--sg-soft-grad', item.softGrad)
    root.setProperty('--sg-bg-canvas', item.canvas)
    root.setProperty('--sg-bg-subtle', item.subtle)
    root.setProperty('--sg-bg-inset', item.inset)
  } else {
    root.setProperty('--sg-primary-50', item.soft)
    root.setProperty('--sg-primary-100', item.softHover)
    root.setProperty('--sg-soft-grad', `linear-gradient(180deg, ${item.softHover} 0%, ${item.soft} 100%)`)
    root.removeProperty('--sg-bg-canvas')
    root.removeProperty('--sg-bg-subtle')
    root.removeProperty('--sg-bg-inset')
  }
}

watch(theme, () => {
  applyAccent(accent.value)
})

const applyRadius = (mode: string) => {
  radiusMode.value = mode
  const root = document.documentElement.style
  if (mode === 'crisp') {
    root.setProperty('--sg-radius-md', '6px')
    root.setProperty('--sg-radius-lg', '8px')
    root.setProperty('--sg-radius-xl', '10px')
  } else if (mode === 'plump') {
    root.setProperty('--sg-radius-md', '13px')
    root.setProperty('--sg-radius-lg', '17px')
    root.setProperty('--sg-radius-xl', '22px')
  } else {
    root.setProperty('--sg-radius-md', '8px')
    root.setProperty('--sg-radius-lg', '10px')
    root.setProperty('--sg-radius-xl', '12px')
  }
}

const toggleGrain = (val: boolean) => {
  grainOn.value = val
  document.body.classList.toggle('sg-linen-grain', val)
}

const resetAll = () => {
  applyAccent('tea')
  applyRadius('balanced')
  toggleGrain(true)
  setTheme('light')
  push({ title: '已恢复 Shygon 默认风格', description: '暖茶森绿 × 清润亚麻 · 紧凑标准圆角', tone: 'primary' })
}
</script>

<template>
  <SDrawer v-model="open" title="实时设计系统调音台" subtitle="实时调整全局语义 Token，全部 72 枚组件瞬时响应" width="380px">
    <div class="tune">
      <section class="tune__sec">
        <h4>光影模式</h4>
        <SSegmented
          :model-value="theme"
          :options="[
            { label: '晨露亚麻 (浅)', value: 'light' },
            { label: '暮林松烟 (暗)', value: 'dark' },
          ]"
          block
          @update:model-value="(v) => setTheme(v as 'light' | 'dark')"
        />
      </section>

      <section class="tune__sec">
        <h4>品牌主色倾向</h4>
        <div class="tune__colors">
          <button
            v-for="a in accents"
            :key="a.id"
            type="button"
            class="tune__color"
            :class="{ 'is-active': accent === a.id }"
            @click="applyAccent(a.id)"
          >
            <i :style="{ background: a.p500 }" />
            <span>{{ a.name }}</span>
          </button>
        </div>
      </section>

      <section class="tune__sec">
        <h4>同心圆角性格</h4>
        <SSegmented
          :model-value="radiusMode"
          :options="[
            { label: '方正克制', value: 'crisp' },
            { label: '精炼标准', value: 'balanced' },
            { label: '饱满圆润', value: 'plump' },
          ]"
          block
          @update:model-value="applyRadius"
        />
      </section>

      <section class="tune__sec">
        <h4>语言包 · i18n (SConfigProvider)</h4>
        <SSegmented
          :model-value="locale.name"
          :options="[
            { label: '简中', value: 'zh-CN' },
            { label: '繁中', value: 'zh-TW' },
            { label: 'EN', value: 'en-US' },
            { label: '日本語', value: 'ja-JP' },
          ]"
          size="sm"
          block
          @update:model-value="(v) => setLocale(v as 'zh-CN' | 'zh-TW' | 'en-US' | 'ja-JP')"
        />
      </section>

      <section class="tune__sec">
        <SSwitch
          :model-value="grainOn"
          label="2.4% 亚麻纸纹微噪点"
          description="关闭后为纯色亚麻浅沙画布"
          @update:model-value="toggleGrain"
        />
      </section>
    </div>

    <template #footer>
      <SButton variant="ghost" @click="resetAll">恢复默认</SButton>
      <SButton variant="primary" @click="open = false">完成微调</SButton>
    </template>
  </SDrawer>
</template>

<style scoped>
.tune {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.tune__sec h4 {
  margin: 0 0 8px;
  font-size: 12px;
  font-weight: 650;
  color: var(--sg-text-secondary);
}
.tune__colors {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.tune__color {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 11px;
  border-radius: var(--sg-radius-md);
  border: 1.5px solid var(--sg-border-subtle);
  background: var(--sg-bg-subtle);
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 160ms;
}
.tune__color.is-active {
  background: var(--sg-bg-elevated);
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3px var(--sg-primary-ring);
}
.tune__color i {
  width: 18px;
  height: 18px;
  border-radius: 6px;
}
</style>

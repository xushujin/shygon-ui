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
    p500: '#2F6E51',
    p600: '#245840',
    p400: '#559876',
    grad: 'linear-gradient(180deg, #397D5E 0%, #2B654A 100%)',
    gradH: 'linear-gradient(180deg, #327255 0%, #23573F 100%)',
    soft: 'rgba(47, 110, 81, 0.10)',
    ring: 'rgba(47, 110, 81, 0.22)',
    canvas: '#F3F4EE',
    subtle: '#EAECE4',
    inset: '#E2E5DB',
    inverse: '#1B3628',
  },
  {
    id: 'terracotta',
    name: '赤陶暖橙',
    p500: '#C46445',
    p600: '#A64E32',
    p400: '#D88062',
    grad: 'linear-gradient(180deg, #CF7051 0%, #B85A3C 100%)',
    gradH: 'linear-gradient(180deg, #C06243 0%, #A24C30 100%)',
    soft: 'rgba(196, 100, 69, 0.11)',
    ring: 'rgba(196, 100, 69, 0.24)',
    canvas: '#F7F3EE',
    subtle: '#EFEAE3',
    inset: '#E6DFD6',
    inverse: '#3A231B',
  },
  {
    id: 'amber',
    name: '琥珀蜜金',
    p500: '#B97A35',
    p600: '#9A6225',
    p400: '#D29653',
    grad: 'linear-gradient(180deg, #C78740 0%, #AF702C 100%)',
    gradH: 'linear-gradient(180deg, #B97934 0%, #995F22 100%)',
    soft: 'rgba(185, 122, 53, 0.12)',
    ring: 'rgba(185, 122, 53, 0.24)',
    canvas: '#F6F4ED',
    subtle: '#EEEBE1',
    inset: '#E5E0D4',
    inverse: '#352819',
  },
  {
    id: 'mist',
    name: '远山松青',
    p500: '#3D6E78',
    p600: '#2E5861',
    p400: '#5C8D96',
    grad: 'linear-gradient(180deg, #467A85 0%, #36646E 100%)',
    gradH: 'linear-gradient(180deg, #3D6F79 0%, #2D565F 100%)',
    soft: 'rgba(61, 110, 120, 0.11)',
    ring: 'rgba(61, 110, 120, 0.24)',
    canvas: '#F1F5F5',
    subtle: '#E7EDED',
    inset: '#DDE5E6',
    inverse: '#1A3136',
  },
]

const applyAccent = (id: string) => {
  accent.value = id
  const item = accents.find((a) => a.id === id)
  if (!item) return
  const root = document.documentElement.style
  root.setProperty('--sg-primary-500', item.p500)
  root.setProperty('--sg-primary-600', item.p600)
  root.setProperty('--sg-primary-400', item.p400)
  root.setProperty('--sg-primary-gradient', item.grad)
  root.setProperty('--sg-primary-gradient-hover', item.gradH)
  root.setProperty('--sg-primary-soft', item.soft)
  root.setProperty('--sg-primary-ring', item.ring)
  root.setProperty('--sg-bg-inverse', item.inverse)
  if (theme.value === 'light') {
    root.setProperty('--sg-bg-canvas', item.canvas)
    root.setProperty('--sg-bg-subtle', item.subtle)
    root.setProperty('--sg-bg-inset', item.inset)
  } else {
    root.removeProperty('--sg-bg-canvas')
    root.removeProperty('--sg-bg-subtle')
    root.removeProperty('--sg-bg-inset')
  }
}

watch(theme, () => {
  const root = document.documentElement.style
  if (theme.value === 'dark') {
    root.removeProperty('--sg-bg-canvas')
    root.removeProperty('--sg-bg-subtle')
    root.removeProperty('--sg-bg-inset')
  } else {
    applyAccent(accent.value)
  }
})

const applyRadius = (mode: string) => {
  radiusMode.value = mode
  const root = document.documentElement.style
  if (mode === 'crisp') {
    root.setProperty('--sg-radius-md', '8px')
    root.setProperty('--sg-radius-lg', '11px')
    root.setProperty('--sg-radius-xl', '14px')
  } else if (mode === 'plump') {
    root.setProperty('--sg-radius-md', '16px')
    root.setProperty('--sg-radius-lg', '20px')
    root.setProperty('--sg-radius-xl', '26px')
  } else {
    root.setProperty('--sg-radius-md', '12px')
    root.setProperty('--sg-radius-lg', '16px')
    root.setProperty('--sg-radius-xl', '22px')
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
  push({ title: '已恢复 Shygon 默认风格', description: '暖茶森绿 × 亚麻浅沙 · 温润标准圆角', tone: 'primary' })
}
</script>

<template>
  <SDrawer v-model="open" title="实时设计系统调音台" subtitle="实时调整全局语义 Token，全部 56 枚组件瞬时响应" width="380px">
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
            { label: '温润标准', value: 'balanced' },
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
  gap: 22px;
}
.tune__sec h4 {
  margin: 0 0 10px;
  font-size: 12.5px;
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
  padding: 10px 12px;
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

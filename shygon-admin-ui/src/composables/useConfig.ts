import { inject, provide, ref, computed, type InjectionKey, type Ref } from 'vue'
import { zhCN, enUS, type ShygonLocale } from '@shygon/tokens'

export interface ShygonConfigContext {
  locale: Ref<ShygonLocale>
  size: Ref<'sm' | 'md' | 'lg'>
  reducedMotion: Ref<boolean>
  setLocale: (lang: 'zh-CN' | 'en-US') => void
}

const CONFIG_KEY: InjectionKey<ShygonConfigContext> = Symbol('shygon-admin-config')

const globalLocale = ref<ShygonLocale>(zhCN)
const globalSize = ref<'sm' | 'md' | 'lg'>('md')
const globalReducedMotion = ref(false)

export function setGlobalLocale(lang: 'zh-CN' | 'en-US') {
  globalLocale.value = lang === 'en-US' ? enUS : zhCN
}

export function provideShygonConfig(opts?: {
  locale?: Ref<ShygonLocale>
  size?: Ref<'sm' | 'md' | 'lg'>
  reducedMotion?: Ref<boolean>
}) {
  const loc = opts?.locale ?? globalLocale
  const sz = opts?.size ?? globalSize
  const rm = opts?.reducedMotion ?? globalReducedMotion

  const ctx: ShygonConfigContext = {
    locale: loc,
    size: sz,
    reducedMotion: rm,
    setLocale: (lang) => {
      loc.value = lang === 'en-US' ? enUS : zhCN
    },
  }
  provide(CONFIG_KEY, ctx)
  return ctx
}

export function useShygonConfig() {
  const injected = inject(CONFIG_KEY, null)
  const locale = computed(() => injected?.locale.value ?? globalLocale.value)
  const size = computed(() => injected?.size.value ?? globalSize.value)
  const reducedMotion = computed(() => injected?.reducedMotion.value ?? globalReducedMotion.value)

  const setLocale = (lang: 'zh-CN' | 'en-US') => {
    if (injected) injected.setLocale(lang)
    else setGlobalLocale(lang)
  }

  return { locale, size, reducedMotion, setLocale }
}

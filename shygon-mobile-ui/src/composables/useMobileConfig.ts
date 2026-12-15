import { inject, provide, ref, computed, type InjectionKey, type Ref } from 'vue'
import { zhCN, enUS, type ShygonLocale } from '@shygon/tokens'

export interface MobileConfigContext {
  locale: Ref<ShygonLocale>
  reducedMotion: Ref<boolean>
  setLocale: (lang: 'zh-CN' | 'en-US') => void
}

const MOBILE_CFG_KEY: InjectionKey<MobileConfigContext> = Symbol('shygon-mobile-config')
const globalLocale = ref<ShygonLocale>(zhCN)
const globalReducedMotion = ref(false)

export function provideMobileConfig(opts?: {
  locale?: Ref<ShygonLocale>
  reducedMotion?: Ref<boolean>
}) {
  const loc = opts?.locale ?? globalLocale
  const rm = opts?.reducedMotion ?? globalReducedMotion
  const ctx: MobileConfigContext = {
    locale: loc,
    reducedMotion: rm,
    setLocale: (lang) => {
      loc.value = lang === 'en-US' ? enUS : zhCN
    },
  }
  provide(MOBILE_CFG_KEY, ctx)
  return ctx
}

export function useMobileConfig() {
  const injected = inject(MOBILE_CFG_KEY, null)
  const locale = computed(() => injected?.locale.value ?? globalLocale.value)
  const reducedMotion = computed(() => injected?.reducedMotion.value ?? globalReducedMotion.value)
  const setLocale = (lang: 'zh-CN' | 'en-US') => {
    if (injected) injected.setLocale(lang)
    else globalLocale.value = lang === 'en-US' ? enUS : zhCN
  }
  return { locale, reducedMotion, setLocale }
}

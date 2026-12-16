import { inject, provide, ref, computed, type InjectionKey, type Ref } from 'vue'
import { zhCN, zhTW, enUS, jaJP, type ShygonLocale } from '@shygon/tokens'

export type MobileLocaleCode = 'zh-CN' | 'zh-TW' | 'en-US' | 'ja-JP'

export function resolveMobileLocale(lang: ShygonLocale | MobileLocaleCode): ShygonLocale {
  if (typeof lang !== 'string') return lang
  if (lang === 'en-US') return enUS
  if (lang === 'zh-TW') return zhTW
  if (lang === 'ja-JP') return jaJP
  return zhCN
}

export interface MobileConfigContext {
  locale: Ref<ShygonLocale>
  reducedMotion: Ref<boolean>
  setLocale: (lang: MobileLocaleCode) => void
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
      loc.value = resolveMobileLocale(lang)
    },
  }
  provide(MOBILE_CFG_KEY, ctx)
  return ctx
}

export function useMobileConfig() {
  const injected = inject(MOBILE_CFG_KEY, null)
  const locale = computed(() => injected?.locale.value ?? globalLocale.value)
  const reducedMotion = computed(() => injected?.reducedMotion.value ?? globalReducedMotion.value)
  const setLocale = (lang: MobileLocaleCode) => {
    if (injected) injected.setLocale(lang)
    else globalLocale.value = resolveMobileLocale(lang)
  }
  return { locale, reducedMotion, setLocale }
}

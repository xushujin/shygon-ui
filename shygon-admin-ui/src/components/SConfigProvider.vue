<script setup lang="ts">
import { ref, watch } from 'vue'
import { zhCN, enUS, type ShygonLocale } from '@shygon/tokens'
import { provideShygonConfig } from '../composables/useConfig'
import { setInitialZIndex } from '../utils/zIndex'

const props = withDefaults(
  defineProps<{
    locale?: ShygonLocale | 'zh-CN' | 'en-US'
    size?: 'sm' | 'md' | 'lg'
    reducedMotion?: boolean
    dir?: 'ltr' | 'rtl'
    zIndex?: number
  }>(),
  {
    locale: 'zh-CN',
    size: 'md',
    reducedMotion: false,
    dir: 'ltr',
  },
)

const resolveLocale = (val: ShygonLocale | 'zh-CN' | 'en-US'): ShygonLocale => {
  if (typeof val === 'string') return val === 'en-US' ? enUS : zhCN
  return val
}

const localeRef = ref<ShygonLocale>(resolveLocale(props.locale))
const sizeRef = ref<'sm' | 'md' | 'lg'>(props.size)
const motionRef = ref<boolean>(props.reducedMotion)

watch(
  () => props.locale,
  (val) => {
    localeRef.value = resolveLocale(val)
  },
)
watch(
  () => props.size,
  (val) => {
    sizeRef.value = val
  },
)
watch(
  () => props.reducedMotion,
  (val) => {
    motionRef.value = val
    if (typeof document !== 'undefined') {
      document.documentElement.toggleAttribute('data-reduced-motion', val)
      if (val) document.documentElement.setAttribute('data-reduced-motion', 'true')
      else document.documentElement.removeAttribute('data-reduced-motion')
    }
  },
  { immediate: true },
)

watch(
  () => props.dir,
  (val) => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('dir', val)
    }
  },
  { immediate: true },
)

if (props.zIndex) setInitialZIndex(props.zIndex)

provideShygonConfig({
  locale: localeRef,
  size: sizeRef,
  reducedMotion: motionRef,
})
</script>

<template>
  <slot />
</template>

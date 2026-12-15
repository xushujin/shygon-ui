<script setup lang="ts">
import { ref, watch } from 'vue'
import { zhCN, enUS, type ShygonLocale } from '@shygon/tokens'
import { provideMobileConfig } from '../composables/useMobileConfig'

const props = withDefaults(
  defineProps<{
    locale?: ShygonLocale | 'zh-CN' | 'en-US'
    reducedMotion?: boolean
  }>(),
  {
    locale: 'zh-CN',
    reducedMotion: false,
  },
)

const resolveLocale = (val: ShygonLocale | 'zh-CN' | 'en-US'): ShygonLocale =>
  typeof val === 'string' ? (val === 'en-US' ? enUS : zhCN) : val

const localeRef = ref<ShygonLocale>(resolveLocale(props.locale))
const motionRef = ref(props.reducedMotion)

watch(
  () => props.locale,
  (val) => (localeRef.value = resolveLocale(val)),
)
watch(
  () => props.reducedMotion,
  (val) => {
    motionRef.value = val
    if (typeof document !== 'undefined') {
      if (val) document.documentElement.setAttribute('data-reduced-motion', 'true')
      else document.documentElement.removeAttribute('data-reduced-motion')
    }
  },
  { immediate: true },
)

provideMobileConfig({ locale: localeRef, reducedMotion: motionRef })
</script>

<template>
  <slot />
</template>

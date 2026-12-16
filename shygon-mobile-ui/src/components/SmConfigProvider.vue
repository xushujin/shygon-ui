<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ShygonLocale } from '@shygon/tokens'
import {
  provideMobileConfig,
  resolveMobileLocale,
  type MobileLocaleCode,
} from '../composables/useMobileConfig'

const props = withDefaults(
  defineProps<{
    locale?: ShygonLocale | MobileLocaleCode
    reducedMotion?: boolean
  }>(),
  {
    locale: 'zh-CN',
    reducedMotion: false,
  },
)

const localeRef = ref<ShygonLocale>(resolveMobileLocale(props.locale))
const motionRef = ref(props.reducedMotion)

watch(
  () => props.locale,
  (val) => (localeRef.value = resolveMobileLocale(val)),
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

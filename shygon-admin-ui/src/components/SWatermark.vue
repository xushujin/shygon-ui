<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    text?: string
    subtext?: string
    opacity?: number
  }>(),
  {
    text: 'Shygon UI · Internal',
    subtext: '2026-12-14',
    opacity: 0.085,
  },
)

const bgUrl = computed(() => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="130"><g transform="rotate(-20 110 65)" fill="#3C7351" fill-opacity="${props.opacity}" font-family="sans-serif"><text x="20" y="60" font-size="13" font-weight="600">${props.text}</text><text x="20" y="78" font-size="11">${props.subtext}</text></g></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
})
</script>

<template>
  <div class="s-wm">
    <slot />
    <div class="s-wm__layer" :style="{ backgroundImage: bgUrl }" aria-hidden="true" />
  </div>
</template>

<style scoped>
.s-wm {
  position: relative;
  overflow: hidden;
  border-radius: var(--sg-radius-lg);
}
.s-wm__layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-repeat: repeat;
  z-index: 2;
}
</style>

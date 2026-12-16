<script setup lang="ts">
import { ref } from 'vue'
import SIcon from './SIcon.vue'

const props = withDefaults(
  defineProps<{
    text: string
    code?: boolean
    successText?: string
  }>(),
  {
    code: false,
    successText: '已复制',
  },
)

const emit = defineEmits<{ copy: [text: string] }>()
const copied = ref(false)
let timer: number | null = null

const doCopy = async () => {
  try {
    await navigator.clipboard.writeText(props.text)
  } catch {
    // fallback in non-https / jsdom
  }
  copied.value = true
  emit('copy', props.text)
  if (timer) window.clearTimeout(timer)
  timer = window.setTimeout(() => (copied.value = false), 1500)
}
</script>

<template>
  <span class="s-copy" :class="{ 'is-code': code }">
    <component :is="code ? 'code' : 'span'" class="s-copy__text">
      <slot>{{ text }}</slot>
    </component>
    <button
      type="button"
      class="s-copy__btn"
      :class="{ 'is-done': copied }"
      :aria-label="copied ? successText : '复制内容'"
      @click="doCopy"
    >
      <SIcon :name="copied ? 'check' : 'copy'" :size="13" />
      <span v-if="copied" class="s-copy__tip">{{ successText }}</span>
    </button>
  </span>
</template>

<style scoped>
.s-copy {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--sg-text-primary);
}
.s-copy.is-code {
  padding: 3px 6px 3px 9px;
  border-radius: var(--sg-radius-sm);
  background: var(--sg-bg-subtle);
  border: 1px solid var(--sg-border-subtle);
}
.s-copy__text {
  font-family: inherit;
}
.s-copy.is-code .s-copy__text {
  font-family: var(--sg-font-mono);
  font-size: 12px;
  color: var(--sg-primary-600);
}
.s-copy__btn {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 22px;
  padding: 0 6px;
  border-radius: 6px;
  border: 1px solid var(--sg-border-subtle);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 200ms var(--sg-ease-spring), color 150ms, border-color 150ms;
}
.s-copy__btn:hover {
  color: var(--sg-primary-600);
  border-color: var(--sg-primary-300);
}
.s-copy__btn.is-done {
  color: var(--sg-moss-600);
  background: var(--sg-moss-soft);
  border-color: var(--sg-moss-border);
  transform: scale(1.05);
}
</style>

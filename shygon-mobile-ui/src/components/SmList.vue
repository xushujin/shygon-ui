<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SmIcon from './SmIcon.vue'
import { useMobileConfig } from '../composables/useMobileConfig'

const loading = defineModel<boolean>('loading', { default: false })
const error = defineModel<boolean>('error', { default: false })

const props = withDefaults(
  defineProps<{
    finished?: boolean
    loadingText?: string
    finishedText?: string
    errorText?: string
  }>(),
  {
    finished: false,
  },
)

const emit = defineEmits<{ load: [] }>()
const { locale } = useMobileConfig()
const sentinelRef = ref<HTMLElement | null>(null)
let io: IntersectionObserver | null = null

const triggerLoad = () => {
  if (loading.value || props.finished || error.value) return
  loading.value = true
  emit('load')
}

const retry = () => {
  error.value = false
  triggerLoad()
}

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined' || !sentinelRef.value) return
  io = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) triggerLoad()
    },
    { rootMargin: '60px' },
  )
  io.observe(sentinelRef.value)
})

onUnmounted(() => io?.disconnect())
</script>

<template>
  <div class="sm-list">
    <slot />

    <div ref="sentinelRef" class="sm-list__foot">
      <div v-if="loading" class="sm-list__loading">
        <span class="sm-list__spin"><SmIcon name="leaf-seal" :size="16" /></span>
        <span>{{ loadingText ?? locale.list.loadingText }}</span>
      </div>
      <button v-else-if="error" type="button" class="sm-list__error" @click="retry">
        {{ errorText ?? locale.list.errorText }}
      </button>
      <div v-else-if="finished" class="sm-list__done">
        <span>{{ finishedText ?? locale.list.finishedText }}</span>
      </div>
      <button v-else type="button" class="sm-list__more" @click="triggerLoad">
        加载更多
      </button>
    </div>
  </div>
</template>

<style scoped>
.sm-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sm-list__foot {
  padding: 12px 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: var(--sg-text-tertiary);
}

.sm-list__loading {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--sg-primary-600);
  font-weight: 600;
}

.sm-list__spin {
  display: inline-flex;
  animation: sg-spin 900ms linear infinite;
}

.sm-list__error {
  border: none;
  background: var(--sg-clay-soft);
  color: var(--sg-clay-600);
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.sm-list__more {
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  color: var(--sg-primary-600);
  padding: 6px 16px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  cursor: pointer;
}

.sm-list__done {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  color: var(--sg-text-tertiary);
}
.sm-list__done::before,
.sm-list__done::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--sg-border-subtle);
}
</style>

<script setup lang="ts">
import SIcon from './SIcon.vue'

withDefaults(
  defineProps<{
    spinning?: boolean
    tip?: string
  }>(),
  {
    spinning: false,
    tip: '正在加载暖茶资源…',
  },
)
</script>

<template>
  <div class="s-spin-wrap">
    <slot />
    <Transition name="sg-fade">
      <div v-if="spinning" class="s-spin-mask">
        <span class="s-spin-ring">
          <SIcon name="leaf-seal" :size="20" />
        </span>
        <span v-if="tip" class="s-spin-tip">{{ tip }}</span>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.s-spin-wrap {
  position: relative;
}

.s-spin-mask {
  position: absolute;
  inset: 0;
  z-index: 10;
  border-radius: inherit;
  background: var(--sg-bg-glass);
  backdrop-filter: blur(4px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.s-spin-ring {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  color: var(--sg-primary-500);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.s-spin-ring::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2.5px solid var(--sg-primary-soft);
  border-top-color: var(--sg-primary-500);
  animation: sg-spin 780ms linear infinite;
}

.s-spin-tip {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-primary-600);
}
</style>

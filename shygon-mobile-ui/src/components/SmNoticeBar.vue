<script setup lang="ts">
import { ref } from 'vue'
import SmIcon from './SmIcon.vue'

withDefaults(
  defineProps<{
    text: string
    tone?: 'amber' | 'primary'
    closable?: boolean
  }>(),
  {
    tone: 'amber',
    closable: true,
  },
)

const visible = ref(true)
</script>

<template>
  <Transition name="sg-fade">
    <div v-if="visible" class="sm-notice" :class="`sm-notice--${tone}`">
      <SmIcon name="volume" :size="16" class="sm-notice__icon" />
      <span class="sm-notice__text">{{ text }}</span>
      <button v-if="closable" type="button" class="sm-notice__x" aria-label="关闭" @click="visible = false">
        <SmIcon name="x" :size="14" />
      </button>
    </div>
  </Transition>
</template>

<style scoped>
.sm-notice {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 13px;
  border-radius: 16px;
  border: 1px solid transparent;
  font-size: 12.5px;
  font-weight: 550;
  box-shadow: inset 0 1px 0 var(--sg-rim-tint), var(--sg-shadow-xs);
}
.sm-notice--amber {
  background: var(--sg-amber-grad);
  border-color: var(--sg-amber-border);
  color: var(--sg-amber-600);
}
.sm-notice--primary {
  background: var(--sg-soft-grad);
  border-color: var(--sg-primary-border);
  color: var(--sg-primary-600);
}
.sm-notice__text {
  flex: 1;
  line-height: 1.4;
}
.sm-notice__x {
  border: none;
  background: transparent;
  color: currentColor;
  opacity: 0.7;
  cursor: pointer;
  padding: 2px;
}
</style>

<script setup lang="ts">
import { ref } from 'vue'
import SmIcon from './SmIcon.vue'

const model = defineModel<string>({ default: '' })

withDefaults(
  defineProps<{
    placeholder?: string
    showCancel?: boolean
  }>(),
  {
    placeholder: '搜索组件、设计规范或灵感…',
    showCancel: true,
  },
)

const emit = defineEmits<{ search: [q: string]; cancel: [] }>()
const focused = ref(false)

const cancel = () => {
  model.value = ''
  focused.value = false
  emit('cancel')
}
</script>

<template>
  <div class="sm-sb">
    <div class="sm-sb__pill" :class="{ 'is-focus': focused }">
      <SmIcon name="search" :size="16" class="sm-sb__icon" />
      <input
        v-model="model"
        type="search"
        :placeholder="placeholder"
        @focus="focused = true"
        @blur="focused = false"
        @keyup.enter="emit('search', model)"
      />
      <button
        v-if="model"
        type="button"
        class="sm-sb__clear"
        aria-label="清除"
        @click="model = ''"
      >
        <SmIcon name="x" :size="11" />
      </button>
    </div>
    <Transition name="sg-fade">
      <button v-if="showCancel && (focused || model)" type="button" class="sm-sb__cancel" @click="cancel">
        取消
      </button>
    </Transition>
  </div>
</template>

<style scoped>
.sm-sb {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sm-sb__pill {
  flex: 1;
  height: 42px;
  padding: 0 13px;
  border-radius: var(--sg-radius-pill);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow:
    inset 0 1.5px 3px rgba(45, 39, 27, 0.055),
    0 1px 0 var(--sg-rim-light),
    var(--sg-shadow-xs);
  transition: border-color 160ms, box-shadow 160ms;
}
.sm-sb__pill.is-focus {
  border-color: var(--sg-primary-500);
  box-shadow: 0 0 0 3px var(--sg-primary-ring);
}
.sm-sb__icon { color: var(--sg-text-tertiary); }
.sm-sb__pill.is-focus .sm-sb__icon { color: var(--sg-primary-500); }
.sm-sb__pill input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-family: var(--sg-font-sans);
  font-size: 13.5px;
  color: var(--sg-text-primary);
}
.sm-sb__pill input::placeholder { color: var(--sg-text-disabled); }
.sm-sb__clear {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: none;
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.sm-sb__cancel {
  border: none;
  background: transparent;
  color: var(--sg-primary-600);
  font-family: var(--sg-font-sans);
  font-size: 13.5px;
  font-weight: 600;
  padding: 4px 2px;
  white-space: nowrap;
  cursor: pointer;
}
</style>

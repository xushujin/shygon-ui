<script setup lang="ts">
import { ref, watch } from 'vue'
import SmSheet from './SmSheet.vue'
import SmIcon from './SmIcon.vue'
import SmButton from './SmButton.vue'

export interface PickerOption {
  label: string
  value: string
  description?: string
}

const open = defineModel<boolean>('open', { default: false })
const model = defineModel<string>({ required: true })

const props = defineProps<{
  title?: string
  options: PickerOption[]
}>()

const draft = ref(model.value)
watch(open, (val) => {
  if (val) draft.value = model.value
})

const confirm = () => {
  model.value = draft.value
  open.value = false
}
</script>

<template>
  <SmSheet v-model="open" :title="props.title ?? '请选择'" subtitle="点击列表项并确认选择">
    <div class="sm-pk-list">
      <button
        v-for="opt in options"
        :key="opt.value"
        type="button"
        class="sm-pk-item"
        :class="{ 'is-active': draft === opt.value }"
        @click="draft = opt.value"
      >
        <div>
          <strong>{{ opt.label }}</strong>
          <small v-if="opt.description">{{ opt.description }}</small>
        </div>
        <SmIcon v-if="draft === opt.value" name="check" :size="17" class="sm-pk-check" />
      </button>
    </div>
    <div style="margin-top: 14px">
      <SmButton variant="primary" block @click="confirm">确认选择</SmButton>
    </div>
  </SmSheet>
</template>

<style scoped>
.sm-pk-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.sm-pk-item {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-radius: 15px;
  border: 1.5px solid var(--sg-border-subtle);
  background: var(--sg-surface-grad);
  color: var(--sg-text-primary);
  font-family: var(--sg-font-sans);
  text-align: left;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: all 160ms;
}
.sm-pk-item.is-active {
  background: var(--sg-soft-grad);
  border-color: var(--sg-primary-500);
  color: var(--sg-primary-600);
  box-shadow: inset 0 1px 0 var(--sg-rim-tint), 0 0 0 3px var(--sg-primary-ring);
}
.sm-pk-item strong { display: block; font-size: 14px; }
.sm-pk-item small { font-size: 11.5px; color: var(--sg-text-tertiary); }
.sm-pk-check { color: var(--sg-primary-500); }
</style>

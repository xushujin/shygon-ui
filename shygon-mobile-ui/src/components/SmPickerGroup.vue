<script setup lang="ts">
import { ref, watch } from 'vue'
import SmSheet from './SmSheet.vue'
import SmButton from './SmButton.vue'
import { useMobileConfig } from '../composables/useMobileConfig'

export interface PickerColumn {
  label: string
  options: string[]
}

const open = defineModel<boolean>('open', { default: false })
const model = defineModel<string[]>({ default: () => [] })

const props = withDefaults(
  defineProps<{
    title?: string
    columns: PickerColumn[]
    teleport?: string | HTMLElement
  }>(),
  { title: '多列组合选择' },
)

const { locale } = useMobileConfig()
const draft = ref<string[]>([])

watch(
  open,
  (val) => {
    if (val) {
      draft.value = props.columns.map((col, idx) => model.value[idx] ?? col.options[0] ?? '')
    }
  },
  { immediate: true },
)

const confirm = () => {
  model.value = [...draft.value]
  open.value = false
}
</script>

<template>
  <SmSheet v-model="open" :title="title" :teleport="teleport" :subtitle="draft.join(' · ')">
    <div class="sm-pg" :style="{ '--cols': columns.length }">
      <div v-for="(col, cIdx) in columns" :key="col.label" class="sm-pg__col">
        <div class="sm-pg__head">{{ col.label }}</div>
        <div class="sm-pg__scroll">
          <button
            v-for="opt in col.options"
            :key="opt"
            type="button"
            class="sm-pg__opt"
            :class="{ 'is-active': draft[cIdx] === opt }"
            @click="draft[cIdx] = opt"
          >
            {{ opt }}
          </button>
        </div>
      </div>
    </div>

    <div style="margin-top: 14px">
      <SmButton variant="primary" block @click="confirm">{{ locale.common.confirm }}</SmButton>
    </div>
  </SmSheet>
</template>

<style scoped>
.sm-pg {
  display: grid;
  grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr));
  gap: 8px;
}

.sm-pg__col {
  border-radius: 15px;
  background: var(--sg-bg-inset);
  box-shadow: var(--sg-shadow-inset);
  overflow: hidden;
}

.sm-pg__head {
  padding: 7px 6px;
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  color: var(--sg-text-tertiary);
  border-bottom: 1px solid var(--sg-border-subtle);
}

.sm-pg__scroll {
  height: 168px;
  overflow-y: auto;
  padding: 5px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sm-pg__opt {
  padding: 8px 6px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 150ms;
}
.sm-pg__opt.is-active {
  background: var(--sg-elevated-grad);
  border-color: var(--sg-primary-400);
  color: var(--sg-primary-600);
  font-weight: 700;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
}
</style>

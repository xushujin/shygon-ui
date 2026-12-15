<script setup lang="ts">
import { inject, ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { FORM_CTX_KEY, type FormRule } from './formContext'

const props = defineProps<{
  prop?: string
  label?: string
  required?: boolean
  hint?: string
  rules?: FormRule | FormRule[]
}>()

const ctx = inject(FORM_CTX_KEY, null)
const elRef = ref<HTMLElement | null>(null)
const error = ref('')

const activeRules = computed<FormRule[]>(() => {
  const raw = props.rules ?? (props.prop && ctx?.rules.value ? ctx.rules.value[props.prop] : undefined)
  if (!raw) return []
  return Array.isArray(raw) ? raw : [raw]
})

const isRequired = computed(() => props.required || activeRules.value.some((r) => r.required))
const labelPos = computed(() => ctx?.labelPosition.value ?? 'top')
const labelW = computed(() => ctx?.labelWidth.value ?? '96px')

const runValidate = async (): Promise<string | null> => {
  if (!props.prop || !ctx) {
    error.value = ''
    return null
  }
  const value = ctx.model.value[props.prop]
  for (const rule of activeRules.value) {
    const isEmpty =
      value === undefined ||
      value === null ||
      (typeof value === 'string' && value.trim() === '') ||
      (Array.isArray(value) && value.length === 0)

    if (rule.required && isEmpty) {
      error.value = rule.message ?? `请填写${props.label ?? props.prop}`
      return error.value
    }
    if (!isEmpty && typeof value === 'string') {
      if (rule.min !== undefined && value.length < rule.min) {
        error.value = rule.message ?? `长度不能少于 ${rule.min} 个字符`
        return error.value
      }
      if (rule.max !== undefined && value.length > rule.max) {
        error.value = rule.message ?? `长度不能超过 ${rule.max} 个字符`
        return error.value
      }
      if (rule.pattern && !rule.pattern.test(value)) {
        error.value = rule.message ?? '格式不正确'
        return error.value
      }
    }
    if (!isEmpty && typeof value === 'number') {
      if (rule.min !== undefined && value < rule.min) {
        error.value = rule.message ?? `数值不能小于 ${rule.min}`
        return error.value
      }
      if (rule.max !== undefined && value > rule.max) {
        error.value = rule.message ?? `数值不能大于 ${rule.max}`
        return error.value
      }
    }
    if (rule.validator) {
      const res = await rule.validator(value, ctx.model.value)
      if (res === false) {
        error.value = rule.message ?? '校验未通过'
        return error.value
      }
      if (typeof res === 'string' && res.length > 0) {
        error.value = res
        return error.value
      }
    }
  }
  error.value = ''
  return null
}

// Clear error automatically when the user edits the field
watch(
  () => (props.prop && ctx ? ctx.model.value[props.prop] : undefined),
  () => {
    if (error.value) runValidate()
  },
)

onMounted(() => {
  if (props.prop && ctx) {
    ctx.register({
      prop: props.prop,
      validate: runValidate,
      clearError: () => (error.value = ''),
      scrollIntoView: () => {
        if (typeof elRef.value?.scrollIntoView === 'function') {
          elRef.value.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
      },
    })
  }
})

onUnmounted(() => {
  if (props.prop && ctx) ctx.unregister(props.prop)
})

defineExpose({ validate: runValidate, clearError: () => (error.value = '') })
</script>

<template>
  <div
    ref="elRef"
    class="s-fi"
    :class="[`is-${labelPos}`, { 'has-error': !!error }]"
  >
    <label
      v-if="label"
      class="s-fi__label"
      :style="labelPos === 'left' ? { width: labelW } : undefined"
    >
      <span v-if="isRequired" class="s-fi__req" aria-hidden="true">*</span>
      {{ label }}
    </label>
    <div class="s-fi__ctrl">
      <slot :error="error" />
      <p v-if="error" class="s-fi__err" role="alert">{{ error }}</p>
      <p v-else-if="hint" class="s-fi__hint">{{ hint }}</p>
    </div>
  </div>
</template>

<style scoped>
.s-fi {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.s-fi.is-left {
  flex-direction: row;
  align-items: flex-start;
  gap: 12px;
}

.s-fi__label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sg-text-secondary);
  flex-shrink: 0;
}
.s-fi.is-left .s-fi__label {
  padding-top: 9px;
  text-align: right;
}
.s-fi__req {
  color: var(--sg-clay-500);
  margin-right: 3px;
}

.s-fi__ctrl {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.s-fi__err {
  margin: 0;
  font-size: 12px;
  font-weight: 550;
  color: var(--sg-clay-500);
  animation: sg-shake 300ms var(--sg-ease-tactile);
}

.s-fi__hint {
  margin: 0;
  font-size: 12px;
  color: var(--sg-text-tertiary);
}
</style>

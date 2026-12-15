<script setup lang="ts">
import { provide, toRef, onMounted } from 'vue'
import { FORM_CTX_KEY, type FormFieldHandle, type FormRules } from './formContext'

const props = withDefaults(
  defineProps<{
    model: Record<string, unknown>
    rules?: FormRules
    labelPosition?: 'top' | 'left'
    labelWidth?: string
    disabled?: boolean
  }>(),
  {
    rules: () => ({}),
    labelPosition: 'top',
    labelWidth: '96px',
    disabled: false,
  },
)

const emit = defineEmits<{
  submit: [valid: boolean]
}>()

const fields = new Map<string, FormFieldHandle>()
let initialSnapshot: Record<string, unknown> = {}

onMounted(() => {
  try {
    initialSnapshot = JSON.parse(JSON.stringify(props.model))
  } catch {
    initialSnapshot = { ...props.model }
  }
})

const register = (field: FormFieldHandle) => {
  fields.set(field.prop, field)
}
const unregister = (prop: string) => {
  fields.delete(prop)
}

provide(FORM_CTX_KEY, {
  model: toRef(props, 'model'),
  rules: toRef(props, 'rules'),
  labelPosition: toRef(props, 'labelPosition'),
  labelWidth: toRef(props, 'labelWidth'),
  disabled: toRef(props, 'disabled'),
  register,
  unregister,
})

const validateField = async (prop: string): Promise<boolean> => {
  const f = fields.get(prop)
  if (!f) return true
  const err = await f.validate()
  return err === null
}

const validate = async (): Promise<boolean> => {
  let firstInvalid: FormFieldHandle | null = null
  let allValid = true
  for (const field of fields.values()) {
    const err = await field.validate()
    if (err !== null) {
      allValid = false
      if (!firstInvalid) firstInvalid = field
    }
  }
  if (firstInvalid) firstInvalid.scrollIntoView()
  return allValid
}

const clearValidate = () => {
  fields.forEach((f) => f.clearError())
}

const resetFields = () => {
  const target = props.model
  Object.keys(initialSnapshot).forEach((k) => {
    target[k] =
      typeof initialSnapshot[k] === 'object' && initialSnapshot[k] !== null
        ? JSON.parse(JSON.stringify(initialSnapshot[k]))
        : initialSnapshot[k]
  })
  clearValidate()
}

const onSubmit = async () => {
  const valid = await validate()
  emit('submit', valid)
}

defineExpose({
  validate,
  validateField,
  clearValidate,
  resetFields,
})
</script>

<template>
  <form class="s-form" novalidate @submit.prevent="onSubmit">
    <slot />
  </form>
</template>

<style scoped>
.s-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

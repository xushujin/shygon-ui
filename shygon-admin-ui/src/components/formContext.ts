import type { InjectionKey, Ref } from 'vue'

export interface FormRule {
  required?: boolean
  message?: string
  min?: number
  max?: number
  pattern?: RegExp
  validator?: (
    value: unknown,
    model: Record<string, unknown>,
  ) => boolean | string | Promise<boolean | string>
}

export type FormRules = Record<string, FormRule | FormRule[]>

export interface FormFieldHandle {
  prop: string
  validate: () => Promise<string | null>
  clearError: () => void
  scrollIntoView: () => void
}

export interface FormContext {
  model: Ref<Record<string, unknown>>
  rules: Ref<FormRules>
  labelPosition: Ref<'top' | 'left'>
  labelWidth: Ref<string>
  disabled: Ref<boolean>
  register: (field: FormFieldHandle) => void
  unregister: (prop: string) => void
}

export const FORM_CTX_KEY: InjectionKey<FormContext> = Symbol('shygon-form-ctx')

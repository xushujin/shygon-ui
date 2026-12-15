import { createVNode, render, ref, defineComponent, h } from 'vue'
import SModal from '../components/SModal.vue'
import SButton from '../components/SButton.vue'
import { useShygonConfig } from './useConfig'

export interface ConfirmModalOptions {
  title: string
  content: string
  subtitle?: string
  confirmText?: string
  cancelText?: string
  danger?: boolean
  width?: string
  onOk?: () => void | Promise<void>
}

export function confirmModal(options: ConfirmModalOptions): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof document === 'undefined') {
      resolve(false)
      return
    }
    const container = document.createElement('div')
    document.body.appendChild(container)

    let settled = false
    const finish = (result: boolean) => {
      if (settled) return
      settled = true
      resolve(result)
      window.setTimeout(() => {
        render(null, container)
        container.remove()
      }, 260)
    }

    const Host = defineComponent({
      name: 'SConfirmModalHost',
      setup() {
        const { locale } = useShygonConfig()
        const open = ref(true)
        const loading = ref(false)

        const handleCancel = () => {
          if (loading.value) return
          open.value = false
          finish(false)
        }

        const handleConfirm = async () => {
          if (options.onOk) {
            try {
              loading.value = true
              await options.onOk()
            } catch {
              loading.value = false
              return
            } finally {
              loading.value = false
            }
          }
          open.value = false
          finish(true)
        }

        return () =>
          h(
            SModal,
            {
              modelValue: open.value,
              'onUpdate:modelValue': (v: boolean) => {
                if (!v) handleCancel()
              },
              title: options.title,
              subtitle: options.subtitle,
              width: options.width ?? '420px',
            },
            {
              default: () =>
                h('p', { style: 'margin: 0; line-height: 1.7; font-size: 13.5px;' }, options.content),
              footer: () => [
                h(
                  SButton,
                  { variant: 'ghost', disabled: loading.value, onClick: handleCancel },
                  () => options.cancelText ?? locale.value.common.cancel,
                ),
                h(
                  SButton,
                  {
                    variant: options.danger ? 'danger' : 'primary',
                    loading: loading.value,
                    onClick: handleConfirm,
                  },
                  () => options.confirmText ?? locale.value.common.confirm,
                ),
              ],
            },
          )
      },
    })

    const vnode = createVNode(Host)
    render(vnode, container)
  })
}

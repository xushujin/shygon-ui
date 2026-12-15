import { createVNode, render, ref, defineComponent, h } from 'vue'
import SmDialog from '../components/SmDialog.vue'
import { useMobileConfig } from './useMobileConfig'

export interface ConfirmDialogOptions {
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  showCancel?: boolean
  onOk?: () => void | Promise<void>
}

export function confirmDialog(options: ConfirmDialogOptions): Promise<boolean> {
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
      name: 'SmConfirmDialogHost',
      setup() {
        const { locale } = useMobileConfig()
        const open = ref(true)
        const handleCancel = () => {
          open.value = false
          finish(false)
        }
        const handleConfirm = async () => {
          if (options.onOk) {
            await options.onOk()
          }
          open.value = false
          finish(true)
        }

        return () =>
          h(SmDialog, {
            modelValue: open.value,
            'onUpdate:modelValue': (v: boolean) => {
              if (!v) handleCancel()
            },
            title: options.title,
            message: options.message,
            confirmText: options.confirmText ?? locale.value.common.confirm,
            cancelText: options.cancelText ?? locale.value.common.cancel,
            showCancel: options.showCancel ?? true,
            onConfirm: handleConfirm,
            onCancel: handleCancel,
          })
      },
    })

    render(createVNode(Host), container)
  })
}

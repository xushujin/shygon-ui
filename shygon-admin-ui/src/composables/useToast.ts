import { ref } from 'vue'

export type ToastTone = 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface ToastItem {
  id: number
  title: string
  description?: string
  tone: ToastTone
  duration: number
}

const toasts = ref<ToastItem[]>([])
let seed = 1

export function useToast() {
  const remove = (id: number) => {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  const push = (opts: {
    title: string
    description?: string
    tone?: ToastTone
    duration?: number
  }) => {
    const id = seed++
    const item: ToastItem = {
      id,
      title: opts.title,
      description: opts.description,
      tone: opts.tone ?? 'primary',
      duration: opts.duration ?? 3200,
    }
    toasts.value = [item, ...toasts.value].slice(0, 4)
    if (item.duration > 0) {
      window.setTimeout(() => remove(id), item.duration)
    }
    return id
  }

  return {
    toasts,
    push,
    remove,
  }
}

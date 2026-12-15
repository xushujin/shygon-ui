import { ref } from 'vue'

export type NotificationTone = 'primary' | 'success' | 'warning' | 'danger'

export interface NotificationItem {
  id: number
  title: string
  message: string
  tone: NotificationTone
  actionLabel?: string
  onAction?: () => void
  duration: number
}

const items = ref<NotificationItem[]>([])
let seq = 1

export function useNotification() {
  const close = (id: number) => {
    items.value = items.value.filter((i) => i.id !== id)
  }

  const notify = (opts: {
    title: string
    message: string
    tone?: NotificationTone
    actionLabel?: string
    onAction?: () => void
    duration?: number
  }) => {
    const id = seq++
    const item: NotificationItem = {
      id,
      title: opts.title,
      message: opts.message,
      tone: opts.tone ?? 'primary',
      actionLabel: opts.actionLabel,
      onAction: opts.onAction,
      duration: opts.duration ?? 5200,
    }
    items.value = [item, ...items.value].slice(0, 3)
    if (item.duration > 0) {
      window.setTimeout(() => close(id), item.duration)
    }
    return id
  }

  return { items, notify, close }
}

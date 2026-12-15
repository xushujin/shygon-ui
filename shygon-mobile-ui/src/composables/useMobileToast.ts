import { ref } from 'vue'

export type MobileToastTone = 'forest' | 'amber' | 'clay'

export interface MobileToastState {
  visible: boolean
  message: string
  tone: MobileToastTone
}

const state = ref<MobileToastState>({
  visible: false,
  message: '',
  tone: 'forest',
})

let timer: number | null = null

export function useMobileToast() {
  const show = (message: string, tone: MobileToastTone = 'forest', duration = 2200) => {
    if (timer) window.clearTimeout(timer)
    state.value = { visible: true, message, tone }
    timer = window.setTimeout(() => {
      state.value.visible = false
    }, duration)
  }

  return { state, show }
}

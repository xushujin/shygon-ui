import { ref, watch, onUnmounted, nextTick, type Ref } from 'vue'
import { nextZIndex } from './zIndex'

export interface FloatingOptions {
  placement?: 'bottom-start' | 'bottom-end' | 'top-center'
  offset?: number
  matchWidth?: boolean
}

export function useFloating(
  triggerRef: Ref<HTMLElement | null>,
  panelRef: Ref<HTMLElement | null>,
  open: Ref<boolean>,
  options: FloatingOptions = {},
) {
  const offset = options.offset ?? 6
  const placement = options.placement ?? 'bottom-start'
  const matchWidth = options.matchWidth ?? false

  const floatingStyle = ref<Record<string, string>>({})
  const zIndex = ref(nextZIndex())

  const update = async () => {
    if (!open.value) return
    await nextTick()
    const trigger = triggerRef.value
    const panel = panelRef.value
    if (!trigger) return

    const tr = trigger.getBoundingClientRect()
    const panelW = matchWidth ? tr.width : panel?.offsetWidth || 240
    const panelH = panel?.offsetHeight || 220
    const vw = window.innerWidth
    const vh = window.innerHeight
    const pad = 10

    let top: number
    let left: number

    if (placement === 'top-center') {
      const preferTop = tr.top - panelH - offset
      top = preferTop >= pad ? preferTop : Math.min(vh - panelH - pad, tr.bottom + offset)
      left = tr.left + tr.width / 2 - panelW / 2
    } else {
      const spaceBelow = vh - tr.bottom
      const spaceAbove = tr.top
      const flipUp = spaceBelow < panelH + offset + pad && spaceAbove > spaceBelow
      top = flipUp ? Math.max(pad, tr.top - panelH - offset) : tr.bottom + offset
      left = placement === 'bottom-end' ? tr.right - panelW : tr.left
    }

    // Horizontal viewport clamping
    left = Math.max(pad, Math.min(left, vw - panelW - pad))

    const style: Record<string, string> = {
      position: 'fixed',
      top: `${Math.round(top)}px`,
      left: `${Math.round(left)}px`,
      zIndex: String(zIndex.value),
    }
    if (matchWidth) {
      style.width = `${Math.round(tr.width)}px`
    }
    floatingStyle.value = style
  }

  const onViewportChange = () => {
    if (open.value) update()
  }

  watch(open, (val) => {
    if (val) {
      zIndex.value = nextZIndex()
      update()
      window.addEventListener('scroll', onViewportChange, true)
      window.addEventListener('resize', onViewportChange)
    } else {
      window.removeEventListener('scroll', onViewportChange, true)
      window.removeEventListener('resize', onViewportChange)
    }
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onViewportChange, true)
    window.removeEventListener('resize', onViewportChange)
  })

  return { floatingStyle, update, zIndex }
}

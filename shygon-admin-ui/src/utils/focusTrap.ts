import { watch, onUnmounted, nextTick, type Ref } from 'vue'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

export function useFocusTrap(containerRef: Ref<HTMLElement | null>, active: Ref<boolean>) {
  let previousFocused: HTMLElement | null = null

  const getFocusable = () => {
    const el = containerRef.value
    if (!el) return []
    return Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
      (node) => node.offsetParent !== null,
    )
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Tab' || !active.value) return
    const list = getFocusable()
    if (!list.length) {
      e.preventDefault()
      return
    }
    const first = list[0]
    const last = list[list.length - 1]
    const current = document.activeElement as HTMLElement | null
    if (e.shiftKey) {
      if (!current || current === first || !containerRef.value?.contains(current)) {
        e.preventDefault()
        last.focus()
      }
    } else if (!current || current === last || !containerRef.value?.contains(current)) {
      e.preventDefault()
      first.focus()
    }
  }

  const activate = async () => {
    previousFocused = document.activeElement as HTMLElement | null
    await nextTick()
    const list = getFocusable()
    if (list.length) list[0].focus()
    else containerRef.value?.focus()
    document.addEventListener('keydown', onKeyDown)
  }

  const deactivate = () => {
    document.removeEventListener('keydown', onKeyDown)
    if (previousFocused && typeof previousFocused.focus === 'function') {
      previousFocused.focus()
    }
    previousFocused = null
  }

  watch(active, (isOpen) => {
    if (isOpen) activate()
    else deactivate()
  })

  onUnmounted(deactivate)
}

import { watch, onUnmounted, type Ref } from 'vue'

let lockCount = 0
let prevBodyOverflow = ''
let prevViewportOverflow = ''

function applyLock() {
  if (typeof document === 'undefined') return
  lockCount++
  if (lockCount === 1) {
    prevBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const vp = document.querySelector<HTMLElement>('.phone-viewport')
    if (vp) {
      prevViewportOverflow = vp.style.overflowY
      vp.style.overflowY = 'hidden'
    }
  }
}

function releaseLock() {
  if (typeof document === 'undefined' || lockCount <= 0) return
  lockCount--
  if (lockCount === 0) {
    document.body.style.overflow = prevBodyOverflow
    const vp = document.querySelector<HTMLElement>('.phone-viewport')
    if (vp) {
      vp.style.overflowY = prevViewportOverflow
    }
  }
}

export function useScrollLock(active: Ref<boolean>) {
  let lockedByMe = false

  watch(
    active,
    (val) => {
      if (val && !lockedByMe) {
        lockedByMe = true
        applyLock()
      } else if (!val && lockedByMe) {
        lockedByMe = false
        releaseLock()
      }
    },
    { immediate: true },
  )

  onUnmounted(() => {
    if (lockedByMe) {
      lockedByMe = false
      releaseLock()
    }
  })
}

import { ref } from 'vue'
import { applyTheme, getInitialTheme, type ShygonTheme } from '@shygon/tokens'

const theme = ref<ShygonTheme>(getInitialTheme('shygon-admin-theme'))
applyTheme(theme.value)

export function useTheme() {
  const setTheme = (next: ShygonTheme) => {
    theme.value = next
    applyTheme(next)
    try {
      window.localStorage.setItem('shygon-admin-theme', next)
    } catch {
      // ignore storage errors
    }
  }

  const toggleTheme = () => {
    setTheme(theme.value === 'light' ? 'dark' : 'light')
  }

  return {
    theme,
    setTheme,
    toggleTheme,
  }
}

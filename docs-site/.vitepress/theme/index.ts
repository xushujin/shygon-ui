import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import '@shygon/tokens/all.css'
import ShygonAdminUI from '@shygon/admin-ui'
import ShygonMobileUI from '@shygon/mobile-ui'
import './custom.css'

const theme: Theme = {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.use(ShygonAdminUI)
    app.use(ShygonMobileUI)

    // Keep Shygon data-theme in sync with VitePress dark toggle on client
    if (typeof document !== 'undefined') {
      const sync = () => {
        const isDark = document.documentElement.classList.contains('dark')
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
      }
      sync()
      const mo = new MutationObserver(sync)
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    }
  },
}

export default theme

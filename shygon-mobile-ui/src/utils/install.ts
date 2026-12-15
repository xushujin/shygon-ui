import type { App, Component, Plugin } from 'vue'

export type SFCWithInstall<T> = T & Plugin

export function withInstall<T extends Component>(comp: T, name: string): SFCWithInstall<T> {
  const c = comp as SFCWithInstall<T> & { name?: string }
  c.name = name
  c.install = (app: App) => {
    app.component(name, comp)
  }
  return c
}

/**
 * Resolve teleport mount target for mobile overlays:
 * uses `#sm-overlay-host` when mounted inside a preview device shell,
 * and falls back seamlessly to `body` in standalone consumer apps.
 */
export function resolveOverlayTarget(custom?: string | HTMLElement): string | HTMLElement {
  if (custom) return custom
  if (typeof document !== 'undefined' && document.querySelector('#sm-overlay-host')) {
    return '#sm-overlay-host'
  }
  return 'body'
}

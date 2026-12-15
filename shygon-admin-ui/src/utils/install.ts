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

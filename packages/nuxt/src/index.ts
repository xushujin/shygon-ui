export interface ShygonNuxtOptions {
  /** Include `@shygon/admin-ui` Web components & styles (default: true) */
  admin?: boolean
  /** Include `@shygon/mobile-ui` Mobile H5 components & styles (default: false) */
  mobile?: boolean
  /** Initial SSR theme attribute on <html> ('light' | 'dark') */
  theme?: 'light' | 'dark'
  /** Enable subtle 2.4% linen grain body class (default: true) */
  linenGrain?: boolean
}

export interface NuxtLikeApp {
  options: {
    css: string[]
    app?: {
      head?: {
        htmlAttrs?: Record<string, string>
        bodyAttrs?: Record<string, string>
      }
    }
  }
  hook?: (name: string, cb: (...args: any[]) => void) => void
}

/**
 * Lightweight zero-dependency Nuxt 3 module for Shygon UI.
 * Usage in nuxt.config.ts:
 *   export default defineNuxtConfig({
 *     modules: ['@shygon/nuxt'],
 *     shygon: { admin: true, theme: 'light' },
 *   })
 */
export function shygonNuxtModule(
  inlineOptions: ShygonNuxtOptions = {},
  nuxt?: NuxtLikeApp,
): ShygonNuxtOptions {
  const options: Required<ShygonNuxtOptions> = {
    admin: inlineOptions.admin ?? true,
    mobile: inlineOptions.mobile ?? false,
    theme: inlineOptions.theme ?? 'light',
    linenGrain: inlineOptions.linenGrain ?? true,
  }

  if (nuxt?.options) {
    nuxt.options.css = nuxt.options.css ?? []
    if (options.admin && !nuxt.options.css.includes('@shygon/admin-ui/style.css')) {
      nuxt.options.css.push('@shygon/admin-ui/style.css')
    }
    if (options.mobile && !nuxt.options.css.includes('@shygon/mobile-ui/style.css')) {
      nuxt.options.css.push('@shygon/mobile-ui/style.css')
    }

    nuxt.options.app = nuxt.options.app ?? {}
    nuxt.options.app.head = nuxt.options.app.head ?? {}
    nuxt.options.app.head.htmlAttrs = {
      ...(nuxt.options.app.head.htmlAttrs ?? {}),
      'data-theme': options.theme,
    }
    if (options.linenGrain) {
      const prevClass = nuxt.options.app.head.bodyAttrs?.class ?? ''
      nuxt.options.app.head.bodyAttrs = {
        ...(nuxt.options.app.head.bodyAttrs ?? {}),
        class: prevClass.includes('sg-linen-grain')
          ? prevClass
          : `${prevClass} sg-linen-grain`.trim(),
      }
    }
  }

  return options
}

shygonNuxtModule.meta = {
  name: '@shygon/nuxt',
  configKey: 'shygon',
}

export default shygonNuxtModule

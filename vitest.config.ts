import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      {
        find: '@shygon/tokens/all.css',
        replacement: fileURLToPath(new URL('./packages/tokens/src/all.css', import.meta.url)),
      },
      {
        find: /^@shygon\/tokens$/,
        replacement: fileURLToPath(new URL('./packages/tokens/src/index.ts', import.meta.url)),
      },
    ],
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.spec.ts'],
  },
})

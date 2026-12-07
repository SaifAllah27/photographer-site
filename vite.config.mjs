import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

const pages = ['index.html', 'gallery/index.html', 'about/index.html', 'packages/index.html', 'contact/index.html']

export default defineConfig({
  build: {
    rolldownOptions: {
      input: pages.map(page => fileURLToPath(new URL(page, import.meta.url))),
    },
  },
})

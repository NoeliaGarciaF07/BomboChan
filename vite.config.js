
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        inicio: resolve(import.meta.dirname, 'index.html'),
        anime: resolve(import.meta.dirname, 'src/pages/anime/index.html'),
        noticias: resolve(import.meta.dirname, 'src/pages/noticias/index.html'),
        tienda: resolve(import.meta.dirname, 'src/pages/tienda/index.html'),
      },
    },
  },
})

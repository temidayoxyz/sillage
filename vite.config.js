import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/sillage/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        scents: resolve(__dirname, 'scents.html'),
        maison: resolve(__dirname, 'maison.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})

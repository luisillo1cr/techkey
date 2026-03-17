import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Configuración principal de Vite.
 *
 * Se mantiene una configuración simple y estable para
 * despliegue en GitHub Pages.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
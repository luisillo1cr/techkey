import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Configuración principal de Vite.
 *
 * Notas:
 * - base debe coincidir con el nombre del repositorio
 *   porque GitHub Pages publica el sitio bajo:
 *   /techkey/
 * - HashRouter resuelve rutas internas
 * - base resuelve rutas de assets del build
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/techkey/',
})
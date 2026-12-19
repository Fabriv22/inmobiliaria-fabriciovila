import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_BASE lo define el flujo de publicación (GitHub Pages sirve el sitio en /nombre-del-repo/).
// Con dominio propio o en desarrollo queda en '/'.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})

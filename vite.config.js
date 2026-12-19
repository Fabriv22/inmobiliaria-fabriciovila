import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// El sitio se publica en Firebase Hosting con dominio propio, así que se sirve desde la raíz.
export default defineConfig({
  plugins: [react()],
})

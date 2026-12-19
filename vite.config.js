import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// El sitio se publica en Firebase Hosting con dominio propio, así que se sirve desde la raíz.
export default defineConfig({
  plugins: [react()],
  build: {
    // El único archivo grande es el SDK de Firebase, que carga solo el panel /admin.
    chunkSizeWarningLimit: 650,
    rollupOptions: {
      output: {
        // Librerías en archivos propios: cambian poco y el navegador las guarda en caché.
        // Firebase queda separado y solo lo descarga quien entra al panel /admin.
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/node_modules\/(@?firebase)\//.test(id)) return 'firebase'
          if (/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(id)) return 'react'
        },
      },
    },
  },
})

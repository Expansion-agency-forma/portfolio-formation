import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild
    ? {}
    : {
        manifest: true,
        // « mesure » : bandeau cookies et mesure d'audience des pages autonomes (src/statique).
        rollupOptions: { input: { index: 'index.html', mesure: 'src/statique/mesure.jsx' } },
      },
}))

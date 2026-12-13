import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative Pfade: So läuft der Build auch in einem Unterordner, z.B. auf GitHub Pages unter /wissens-app/.
  base: './',
  server: { port: 5173, strictPort: true },
})

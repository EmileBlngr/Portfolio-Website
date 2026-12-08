import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // Vercel attend la sortie dans build/, comme avec Create React App
  build: {
    outDir: 'build',
  },
})

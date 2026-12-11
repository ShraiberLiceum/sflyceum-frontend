import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Працює як на кастомному домені (sflyceum.com), так і на GitHub Pages (/repo-name/)
})

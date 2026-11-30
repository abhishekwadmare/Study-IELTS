import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Served from https://abhishekwadmare.github.io/Study-IELTS/ (path is case-sensitive)
export default defineConfig({
  base: '/Study-IELTS/',
  plugins: [react(), tailwindcss()],
})

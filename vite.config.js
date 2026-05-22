import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Esta linha é obrigatória para o GitHub Pages não carregar uma página em branco!
  base: '/portal-de-qualidade-alvorar/', 
})
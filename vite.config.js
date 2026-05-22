import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/portal-de-qualidade-alvorar/", // <-- Nome exato do seu repositório com as barras nas pontas
})

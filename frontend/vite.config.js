import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const apiProxy = {
  // Repassa as chamadas do chatbot para a API Spring Boot em desenvolvimento.
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true,
  },
}

export default defineConfig({
  // No GitHub Pages o site fica em /MulherMais/; o workflow define VITE_BASE.
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  server: {
    proxy: apiProxy,
  },
  preview: {
    proxy: apiProxy,
  },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // O nome correto é @vitejs/plugin-react
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
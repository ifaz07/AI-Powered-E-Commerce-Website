import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// The storefront uses 5173 and the admin console 5174, so the merchant studio gets its own port.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5175 },
  preview: { port: 4175 },
})

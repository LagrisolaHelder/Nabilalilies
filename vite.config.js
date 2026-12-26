import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { frontmanPlugin } from '@frontman-ai/vite';
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    frontmanPlugin({ host: 'api.frontman.sh' }),react(), tailwindcss()],

})

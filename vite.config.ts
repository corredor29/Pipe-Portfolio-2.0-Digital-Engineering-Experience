import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { preloadHome } from './scripts/preload-home';
export default defineConfig({
  plugins: [react(), tailwindcss(), preloadHome()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});

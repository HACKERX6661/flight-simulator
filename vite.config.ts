import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

// Machline builds straight into ../public, which the Worker serves as static
// assets (wrangler.jsonc: assets.directory = "./public").
export default defineConfig({
  base: './',
  publicDir: false,
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  build: {
    outDir: '../public',
    emptyOutDir: true,
    target: 'es2022',
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/machline-[name]-[hash].js',
        chunkFileNames: 'assets/machline-[name]-[hash].js',
        assetFileNames: 'assets/machline-[name]-[hash][extname]'
      }
    }
  }
});

/**
 * Vite build configuration.
 * Libraries:
 * - vite: Fast dev server and ES-module production bundler.
 * - @vitejs/plugin-react: Enables React Fast Refresh and JSX compilation.
 * - @tailwindcss/vite: Compiles Tailwind CSS v4 utility classes directly in Vite.
 */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Base path required for GitHub Pages deployment at /KMS_Portfolio/
  base: '/KMS_Portfolio/',
  plugins: [react(), tailwindcss()],
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        // Isolate heavy vendor libraries into long-lived cacheable chunks
        manualChunks: {
          'three-vendor': ['three'],
          'react-vendor': ['react', 'react-dom'],
          'icons-vendor': ['lucide-react'],
        },
      },
    },
  },
});

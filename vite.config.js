import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],

  // Proxy API calls to the Express backend during development.
  // This avoids CORS issues and keeps the API_URL config-free.
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        // Rewrite /api/xxx → /xxx  so Express routes stay clean
        rewrite: (path) => path.replace(/^\/api/, ''),
        // Don't fail on self-signed certs in dev
        secure: false,
      },
    },
  },

  // Build optimisations
  build: {
    // Minify with esbuild (default, fastest)
    minify: 'esbuild',
    // Split vendor chunk for better long-term caching
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
    // Warn when a chunk exceeds 500 KB
    chunkSizeWarningLimit: 500,
  },
});

import { defineConfig } from 'vite';

// Relative base so the build runs from a subfolder (company page) and from the
// Android WebView (file:// via Capacitor) without rewriting anything.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    target: 'es2020',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
  },
  server: { host: '127.0.0.1', port: 5173 },
});

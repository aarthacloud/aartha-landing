import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    sourcemap: false,
    // Inline compact WebP/SVG assets so images render reliably behind any preview proxy
    assetsInlineLimit: 100000,
  },
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, isPreview }) => ({
  // Production builds are deployed to GitHub Pages under /smart-christmas/ (preview mirrors that)
  base: command === 'build' || isPreview ? '/smart-christmas/' : '/',
  plugins: [react()],
  server: { port: 3000 },
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
}));

import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  server: {
    port: 5118,
    strictPort: true,
    open: true
  }
});
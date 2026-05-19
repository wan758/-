import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// host: true → 监听 0.0.0.0，便于本机 127.0.0.1、局域网、以及 IDE 内置预览
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5193,
    strictPort: false,
  },
  preview: {
    host: true,
    port: 8080,
    strictPort: true,
  },
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  plugins: [react({ include: /\.[jt]sx?$/ })],
  base: command === 'serve' ? '/' : '/game-portfolio/',
  server: {
    host: '127.0.0.1',
    port: 5500,
    strictPort: false
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js'
  }
}));

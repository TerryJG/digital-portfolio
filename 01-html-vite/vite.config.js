import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  build: {
    rolldownOptions: {
      input: {
        main: path.resolve(import.meta.dirname, 'index.html'),
        projects: path.resolve(import.meta.dirname, 'projects.html'),
        credits: path.resolve(import.meta.dirname, 'credits.html')
      }
    }
  },
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
      '/portfolio': 'http://localhost:3000',
    }
  },
});
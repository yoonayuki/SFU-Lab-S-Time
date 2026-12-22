import { defineConfig } from 'vite';
import { api } from './api.mjs';

export default defineConfig({
  base: '/Lab10/',
  plugins: [{
    name: 'skillspace-api',
    configureServer(server) {
      server.middlewares.use(api);
    },
    configurePreviewServer(server) {
      server.middlewares.use(api);
    }
  }]
});

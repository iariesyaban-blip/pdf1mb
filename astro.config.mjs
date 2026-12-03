import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pdf1mb.com',
  trailingSlash: 'ignore',
  build: { format: 'directory', assets: 'assets' },
  vite: {
    build: { target: 'es2019', chunkSizeWarningLimit: 2000 },
    optimizeDeps: { exclude: ['pdfjs-dist'] },
  },
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { PATHS } from './src/routes.js';
import { SITE_URL } from './src/config/site.js';

// sitemap.xml généré depuis les projets : rien à tenir à jour à la main.
const sitemap = () => ({
  name: 'sitemap',
  generateBundle() {
    const urls = PATHS.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n');
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
    });
  }
});

// /dev-simulator/ est un site à part, absent du dépôt : en local on va le chercher en ligne.
// Sans effet sur le build.
const proxy = { '/dev-simulator/': { target: SITE_URL, changeOrigin: true } };

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), !isSsrBuild && sitemap()],
  server: { proxy },
  preview: { proxy },
  build: {
    copyPublicDir: !isSsrBuild,
    rollupOptions: isSsrBuild ? {} : {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'emailjs': ['@emailjs/browser']
        }
      }
    }
  }
}));

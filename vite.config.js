import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { projectsData } from './src/data/projects.js';
import { SITE_URL } from './src/config/site.js';

// sitemap.xml généré depuis les projets : rien à tenir à jour à la main.
const sitemap = () => ({
  name: 'sitemap',
  generateBundle() {
    const paths = ['/', '/projets', ...projectsData.map((p) => `/projet/${p.id}`), '/mentions-legales'];
    const urls = paths.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n');
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
    });
  }
});

export default defineConfig({
  plugins: [react(), sitemap()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'emailjs': ['@emailjs/browser']
        }
      }
    }
  }
});

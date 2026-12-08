import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Atualize `site` com o dominio real do seu projeto antes de publicar
export default defineConfig({
  site: 'https://meu-site-astro-teste.pages.dev',
  output: 'static',
  integrations: [sitemap()],
  compressHTML: true,
});

import { existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

if (existsSync('.env')) process.loadEnvFile('.env');
const { SITE_URL, OPERATOR_READY } = await import('./src/lib/site.mjs');
const { inSitemap } = await import('./src/lib/data.mjs');
const { CHECKED } = await import('./src/lib/guides.mjs');
if (!SITE_URL) console.warn('SITE_URL is empty: this build is hidden from search engines.');
if (!OPERATOR_READY) console.warn('OPERATOR_* is incomplete: fill it in before going live (Impressum).');

export default defineConfig({
  site: SITE_URL || 'http://localhost:4321',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never', concurrency: 4 },
  integrations: [sitemap({
    filter: (url) => inSitemap(new URL(url).pathname),
    serialize: (item) => (/\/ratgeber\/[^/]+\/$/.test(item.url) ? { ...item, lastmod: CHECKED } : item),      // only dates we really know
  })],
});

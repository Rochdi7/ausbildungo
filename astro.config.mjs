import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { rm } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

if (existsSync('.env')) process.loadEnvFile('.env');
const { SITE_URL, OPERATOR_READY } = await import('./src/lib/site.mjs');
const { sitemapPages } = await import('./src/lib/sitemap.mjs');
const { redirectRules } = await import('./src/lib/paths.mjs');
const { LANGS } = await import('./src/lib/i18n.mjs');
await import('./src/lib/data.mjs');                 // brings the addresses of the professions and Bundesländer
const pages = sitemapPages();
// addresses from before each language had its own words: the web server forwards them (public/.htaccess)
const forward = ({ dir }) => { const file = new URL('.htaccess', dir), text = readFileSync(file, 'utf8'); if (!text.includes('  # OLD ADDRESSES')) throw new Error('public/.htaccess: the line "# OLD ADDRESSES" is missing'); writeFileSync(file, text.replace('  # OLD ADDRESSES', () => `  # OLD ADDRESSES\n${redirectRules(Object.fromEntries(Object.entries(LANGS).map(([l, { base }]) => [l, base])), SITE_URL)}`)); };
if (!SITE_URL) console.warn('SITE_URL is empty: this build is hidden from search engines.');
if (!OPERATOR_READY) console.warn('OPERATOR_* is incomplete: fill it in before going live (Impressum).');

// Astro empties dist/ with rmSync, which on Windows leaves folders with Arabic names behind: pages that no longer exist would be uploaded
const empty = () => rm(new URL('dist/', import.meta.url), { recursive: true, force: true, maxRetries: 3 });

export default defineConfig({
  site: SITE_URL || 'http://localhost:4321',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never', concurrency: 4 },
  integrations: [{ name: 'empty-dist', hooks: { 'astro:build:start': empty } }, sitemap({ serialize: pages.entry }), { name: 'sitemap-dates', hooks: { 'astro:build:done': pages.save } }, ...(SITE_URL ? [{ name: 'old-addresses', hooks: { 'astro:build:done': forward } }] : [])],
});

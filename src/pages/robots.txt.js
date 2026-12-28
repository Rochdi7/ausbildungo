import { PUBLIC, SITE_URL } from '../lib/site.mjs';
// Hidden builds rely on noindex: a crawler must be able to read the page to see it.
export const GET = () => new Response(`User-agent: *\nAllow: /\n${PUBLIC ? `\nSitemap: ${SITE_URL}/sitemap-index.xml\n` : ''}`);

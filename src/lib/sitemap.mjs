// The sitemap is read off the finished pages, so a new page appears in it (and a noindex one stays out) without any list to maintain.
// data/pages.json remembers each page's text: <lastmod> is the day that text last changed, and is left out while unknown.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const plainText = (html) => (html.match(/<main[\s\S]*<\/main>/)?.[0] ?? html).replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

export function sitemapPages({ dist = 'dist', store = 'data/pages.json', today = new Date().toISOString().slice(0, 10) } = {}) {
  const first = !existsSync(store), before = first ? {} : JSON.parse(readFileSync(store, 'utf8')), now = {};
  return {
    /** One sitemap entry, or undefined for a page that search engines should not list */
    entry({ url }) {
      const path = decodeURI(new URL(url).pathname), html = readFileSync(join(dist, path, 'index.html'), 'utf8');
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      if (canonical !== url || /<meta name="robots" content="[^"]*noindex/.test(html)) return undefined;
      const hash = createHash('sha1').update(plainText(html)).digest('hex').slice(0, 12), old = before[path];
      const date = old?.hash === hash ? old.date : first ? null : today;
      now[path] = { hash, date };
      const lastmod = html.match(/"dateModified":"([^"]+)"/)?.[1] ?? date;          // guides name their own date
      const links = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(([, lang, href]) => ({ lang, url: href }));
      const picture = html.match(/<figure class="picture"><img src="([^"]+)"/)?.[1];          // the photo of a guide, for the image search
      return { url, links, ...(lastmod && { lastmod }), ...(picture && { img: [{ url: new URL(picture, url).href }] }) };
    },
    save() { if (Object.keys(now).length) writeFileSync(store, JSON.stringify(now)); },
  };
}

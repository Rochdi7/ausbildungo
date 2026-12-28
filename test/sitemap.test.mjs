import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { sitemapPages } from '../src/lib/sitemap.mjs';

test('sitemap: finds new pages, dates real changes, leaves out noindex pages and copies', () => {
  const dist = mkdtempSync(join(tmpdir(), 'sitemap-')), store = join(dist, 'pages.json'), at = (p) => `https://x.test/${p}/`;
  const page = (p, text, head = `<link rel="canonical" href="${at(p)}">`) => { mkdirSync(join(dist, p), { recursive: true }); writeFileSync(join(dist, p, 'index.html'), `<head>${head}</head><main>${text}</main>`); };
  const build = (today, ...paths) => { const s = sitemapPages({ dist, store, today }), out = paths.map((p) => s.entry({ url: at(p) })); s.save(); return out; };
  try {
    page('a', 'one', `<link rel="canonical" href="${at('a')}"><link rel="alternate" hreflang="fr" href="${at('fr/a')}">`); page('b', 'two');
    page('private', 'x', `<link rel="canonical" href="${at('private')}"><meta name="robots" content="noindex, follow">`);
    page('copy', 'one', `<link rel="canonical" href="${at('a')}">`);
    const [a, b, hidden, copy] = build('2027-01-01', 'a', 'b', 'private', 'copy');
    assert.deepEqual(a, { url: at('a'), links: [{ lang: 'fr', url: at('fr/a') }] });        // first build: change dates are not known yet
    assert.deepEqual([b.lastmod, hidden, copy], [undefined, undefined, undefined]);
    page('b', 'two, changed'); page('new', 'three');
    assert.deepEqual(build('2027-01-02', 'a', 'b', 'new').map((x) => x.lastmod), [undefined, '2027-01-02', '2027-01-02']);
    assert.deepEqual(build('2027-01-03', 'a', 'b', 'new').map((x) => x.lastmod), [undefined, '2027-01-02', '2027-01-02']);
  } finally { rmSync(dist, { recursive: true, force: true }); }
});

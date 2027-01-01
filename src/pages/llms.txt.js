import { BRAND, SITE_URL } from '../lib/site.mjs';
import { offers, professions, regions } from '../lib/data.mjs';
import { CHECKED, GUIDES } from '../lib/guides.mjs';
import { LANGS, inLang } from '../lib/i18n.mjs';
// Overview of the site for AI assistants (llmstxt.org). Built from the same data as the pages.
const link = (L, path, name, note) => `- [${name.replace(/[[\]]/g, '')}](${SITE_URL}${encodeURI(L.url(path))})${note ? `: ${note}` : ''}`;
const section = (title, lines) => `## ${title}\n\n${lines.join('\n')}\n`;
const de = inLang('de');
const groups = (list) => list.filter((g) => g.index).slice(0, 20).map((g) => link(de, g.url, g.name, `${g.offers.length} offers`));

export const GET = () => new Response([
  `# ${BRAND}

> Guide to the German Ausbildung (paid vocational training) for readers in Morocco, Algeria, Tunisia and Egypt, in Arabic, French and German: pay, requirements, German level, visa and application, with ${offers.length} training offers from German companies to read.

The offers are examples for information and may no longer be open; the site takes no applications. Pay figures are medians counted from these offers, before deductions. The guides were last checked on ${CHECKED} and are not legal advice. Arabic pages are at /, French at /fr/, German at /de/; each language has its own words in the addresses, except the offers, which are at /ausbildung/ in all three.
`,
  ...Object.keys(LANGS).map((l) => { const L = inLang(l); return section(`Guides and blog (${LANGS[l].name})`, GUIDES.map((g) => link(L, g.url, g[l].title, g[l].meta))); }),
  section('Browse', Object.keys(LANGS).flatMap((l) => { const L = inLang(l), { t } = L; return [link(L, '/', `${BRAND} (${LANGS[l].name})`, t.tagline), link(L, '/ausbildungen/', t.allTitle), link(L, '/berufe/', t.jobsTitle), link(L, '/orte/', t.placesTitle), link(L, '/blog/', t.blogTitle), link(L, '/ueber/', t.about)]; })),
  section('Professions with most offers (German pages)', groups(professions)),
  section('Federal states (German pages)', groups(regions)),
].join('\n'));

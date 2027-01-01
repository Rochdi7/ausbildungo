// Addresses in each language. The code names every page by its German path (/ratgeber/visum/); readers get the words of their language
// (/fr/guide/visa-ausbildung-allemagne/). German pages keep the German path. The offers stay at /ausbildung/… everywhere: it is the word people search for.
// Changing a word here moves live pages: add the old address to MOVED, so that the web server keeps forwarding it.
import { slugify } from './text.mjs';

// German path: [Arabic, French]. The last part only; the part before it has its own line.
const WORDS = {
  '/ausbildungen': ['عروض-الأوسبيلدونغ', 'offres-ausbildung'],
  '/berufe': ['مهن', 'metiers'],
  '/beruf': ['مهنة', 'metier'],
  '/orte': ['مدن', 'villes'],
  '/stadt': ['مدينة', 'ville'],
  '/bundesland': ['ولاية', 'region'],
  '/suche': ['بحث', 'recherche'],
  '/ueber': ['عن-الموقع', 'a-propos'],
  '/impressum': ['بيانات-الناشر', 'mentions-legales'],
  '/datenschutz': ['الخصوصية', 'confidentialite'],
  '/ratgeber': ['دليل', 'guide'],
  '/blog': ['مدونة', 'blog'],
  '/blog/telc-marokko-tunesien': ['شهادة-telc-المغرب-تونس', 'telc-maroc-tunisie-visa'],
  '/ratgeber/ausbildung-in-deutschland': ['الأوسبيلدونغ-في-ألمانيا', 'ausbildung-en-allemagne'],
  '/ratgeber/visum': ['فيزا-الأوسبيلدونغ', 'visa-ausbildung-allemagne'],
  '/ratgeber/verguetung': ['راتب-الأوسبيلدونغ', 'salaire-ausbildung-allemagne'],
  '/ratgeber/bewerbung': ['التقديم-على-الأوسبيلدونغ', 'candidature-ausbildung-allemagne'],
};
// [address that is no longer used, German path, language]
const MOVED = ['ar', 'fr', 'de'].map((lang) => ['/ratgeber/telc-marokko-tunesien', '/blog/telc-marokko-tunesien', lang]);

const words = { ar: new Map(), fr: new Map() }, german = { ar: new Map(), fr: new Map() };
const parent = (path) => path.slice(0, path.lastIndexOf('/'));
function add(path, lang, word) {
  const local = `${parent(path) ? words[lang].get(parent(path)) : ''}/${word}`;
  if (german[lang].has(local)) throw new Error(`Two pages with the address ${local} (${lang}): ${path} and ${german[lang].get(local)}`);
  words[lang].set(path, local); german[lang].set(local, path);
}
for (const [path, [ar, fr]] of Object.entries(WORDS)) { add(path, 'ar', ar); add(path, 'fr', fr); }

/** Arabic words for an address: letters and digits stay, vowel signs go */
export const arabicSlug = (s) => s.normalize('NFC').toLowerCase().replace(/[\u0640\u064b-\u0652]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

/** Pages made from the offers (professions, Bundesländer): `names` gives [Arabic, French] or nothing; keep = also keep the German word */
export function addNames(groups, names, keep) {
  for (const g of groups) {
    const [ar, fr] = names(g) ?? [], path = g.url.slice(0, -1);
    const word = (own) => (!own || own === g.slug ? g.slug : keep ? `${own}-${g.slug}` : own);
    add(path, 'ar', word(ar && arabicSlug(ar))); add(path, 'fr', word(fr && slugify(fr)));
  }
}

// the longest known beginning of a path is translated, the rest (page number, search words, a city's name) stays
function translate(map, path) {
  if (!map) return path;
  for (const end of [path.split('/').slice(0, 3).join('/'), path.split('/').slice(0, 2).join('/')]) if (map.has(end)) return map.get(end) + path.slice(end.length);
  return path;
}
/** German path → address in this language, without the language prefix */
export const localPath = (lang, path) => translate(words[lang], path);
/** … and back */
export const germanPath = (lang, path) => translate(german[lang], path);

/** Every address that was used before the pages had their own words: [old, new]. The most exact ones come first. */
export function redirects(bases) {
  const list = Object.keys(words).flatMap((lang) => [...words[lang]].filter(([path, local]) => path !== local).map(([path, local]) => [bases[lang] + path, bases[lang] + local]));
  const moved = MOVED.map(([old, path, lang]) => [bases[lang] + old, bases[lang] + localPath(lang, path)]);
  return [...moved, ...list].sort((a, b) => b[0].split('/').length - a[0].split('/').length);
}
/** The same as rules for Apache / LiteSpeed */
export const redirectRules = (bases, site) => redirects(bases)
  .map(([from, to]) => `  RewriteRule ^${from.slice(1).replace(/[.+?()[\]{}^$|\\]/g, '\\$&')}(/.*)?$ ${site}${to}$1 [L,R=301]`).join('\n');

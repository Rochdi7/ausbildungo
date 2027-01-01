import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDate, shorten, slugify, toHtml } from '../src/lib/text.mjs';
import { LANGS, barePath, inLang, pathParams } from '../src/lib/i18n.mjs';
import { addNames, redirectRules, redirects } from '../src/lib/paths.mjs';
import { COVERS, PHOTOS } from '../src/lib/images.mjs';
import { GUIDES } from '../src/lib/guides.mjs';
import { job, sector } from '../src/lib/jobs.mjs';
import { fold, words } from '../src/lib/fold.mjs';
import { isPortalLogo } from '../src/lib/logos.mjs';

test('offer text becomes safe, structured HTML', () => {
  assert.equal(toHtml('**Aufgaben:**\n• Backen &amp; Kochen\n• **Service**\nText'),
    '<h3>Aufgaben</h3>\n<ul><li>Backen &amp; Kochen</li><li><strong>Service</strong></li></ul>\n<p>Text</p>');
  assert.ok(!/<(script|img)/.test(toHtml('<script>x</script> &lt;img src=x onerror=1&gt; # <img>')));
});
test('slugs', () => assert.equal(slugify('Ausbildung Bäcker (m/w/d) in Köln'), 'ausbildung-baecker-in-koeln'));
test('all stored date formats', () => {
  assert.deepEqual(['2027-08-01', '01.08.2027', '2027-08', 'Ab sofort', null].map((d) => formatDate(d)),
    ['1. August 2027', '1. August 2027', 'August 2027', null, null]);
});
test('shorten cuts at a word', () => assert.equal(shorten('eins zwei drei vier', 12), 'eins zwei…'));
test('shared portal images are not company logos', () => {
  assert.ok(isPortalLogo('https://x/a.png', 46) && isPortalLogo('https://x/Logo_Ausbildung.de.png', 1) && !isPortalLogo('https://x/a.png', 4));
});
test('languages: dates, amounts, durations and counts', () => {
  const ar = inLang('ar'), fr = inLang('fr'), plainText = (s) => s.replace(/[\u2066-\u2069]/g, '').replace(/[\u00a0\u202f]/g, ' ');
  assert.equal(ar.date('8. Dezember 2026'), '8 ديسمبر 2026');
  assert.equal(fr.date('1. August 2027'), '1er août 2027');
  assert.deepEqual(['2 Jahre', '3,5 Jahre (Teilzeit möglich)', '36', '1,75 Jahre'].map(fr.duration), ['2 ans', '3,5 ans (temps partiel possible)', '36 mois', '1,75 Jahre']);
  assert.equal(plainText(ar.pay({ pay: { min_salary: 1356, max_salary: 1460 } })), '1.356 – 1.460 €');
  assert.deepEqual([1, 2, 5, 53, 200].map(ar.count), ['عرض واحد', 'عرضان', '5 عروض', '53 عرضًا', '200 عرض']);
});
test('professions are found in Arabic and French', () => {
  const finds = (typed, name) => words(typed).every((w) => fold(job(name).find).includes(w));
  assert.ok(finds('خباز', 'Bäcker/in') && finds('الممرض', 'Pflegefachmann/frau') && finds('Electricien', 'Elektroniker/in für Betriebstechnik'));
  assert.equal(job('Unbekannter Beruf'), null);
  assert.deepEqual([sector('Bäcker/in'), sector(null, 'Ausbildung Zahnmedizinische Fachangestellte'), sector(null, 'Ausbildung 2027')], ['food', 'health', 'city']);
});
test('addresses: words of each language, there and back', () => {
  addNames([{ name: 'Koch', slug: 'koch', url: '/beruf/koch/' }, { name: 'Neu', slug: 'neu', url: '/beruf/neu/' }], (g) => (g.name === 'Koch' ? ['الطَّبخ', 'Cuisine & hôtel'] : null), true);
  const all = (path) => ['ar', 'fr', 'de'].map((l) => inLang(l).url(path));
  assert.deepEqual(all('/ratgeber/visum/'), ['/دليل/فيزا-الأوسبيلدونغ/', '/fr/guide/visa-ausbildung-allemagne/', '/de/ratgeber/visum/']);
  assert.deepEqual(all('/beruf/koch/2/'), ['/مهنة/الطبخ-koch/2/', '/fr/metier/cuisine-hotel-koch/2/', '/de/beruf/koch/2/']);
  assert.deepEqual(all('/beruf/neu/'), ['/مهنة/neu/', '/fr/metier/neu/', '/de/beruf/neu/']);
  assert.deepEqual(all('/suche/?sort=pay'), ['/بحث/?sort=pay', '/fr/recherche/?sort=pay', '/de/suche/?sort=pay']);
  assert.deepEqual(all('/ausbildung/koch-berlin-1/'), ['/ausbildung/koch-berlin-1/', '/fr/ausbildung/koch-berlin-1/', '/de/ausbildung/koch-berlin-1/']);
  for (const path of ['/', '/beruf/koch/2/', '/stadt/berlin/', '/ratgeber/visum/', '/ausbildung/koch-berlin-1/', '/friseur/'])
    for (const l of ['ar', 'fr', 'de']) assert.equal(barePath(encodeURI(inLang(l).url(path))), path);
  assert.deepEqual(pathParams('fr', '/beruf/koch/'), { lang: 'fr', beruf: 'metier', slug: 'cuisine-hotel-koch' });
  assert.deepEqual(pathParams(undefined, '/'), { lang: undefined });
});
test('every old address is forwarded once, straight to the new one', () => {
  const bases = Object.fromEntries(Object.entries(LANGS).map(([l, { base }]) => [l, base]));
  const rules = redirectRules(bases, 'https://x.test').split('\n').map((line) => { const [, from, to] = line.match(/RewriteRule (\S+) https:\/\/x\.test(\S+) \[L,R=301\]$/); return [new RegExp(from), to]; });
  const follow = (path) => { for (const [from, to] of rules) { const m = path.slice(1).match(from); if (m) return to.replace('$1', m[1] ?? ''); } return null; };
  for (const [l, L] of [['ar', inLang('ar')], ['fr', inLang('fr')]]) for (const path of ['/ratgeber/', '/ratgeber/visum/', '/berufe/', '/beruf/koch/', '/beruf/koch/2/', '/stadt/berlin/', '/ausbildungen/3/']) {
    assert.equal(follow(bases[l] + path), L.url(path));
    assert.equal(follow(L.url(path)), null);
  }
  for (const path of ['/', '/fr/', '/de/berufe/', '/de/ratgeber/visum/', '/ausbildung/koch-berlin-1/', '/fr/ausbildung/koch-berlin-1/']) assert.equal(follow(path), null);
  // the telc article moved from the guides to the blog
  for (const l of ['ar', 'fr', 'de']) assert.equal(follow(bases[l] + '/ratgeber/telc-marokko-tunesien/'), inLang(l).url('/blog/telc-marokko-tunesien/'));
  assert.equal(follow('/fr/blog/'), null);
  assert.equal(new Set(redirects(bases).map(([from]) => from)).size, rules.length);
});
test('every guide has its words in the address and its picture a description, in every language', () => {
  for (const g of GUIDES) {
    assert.equal(new Set(['ar', 'fr', 'de'].map((l) => inLang(l).url(g.url).split('/').at(-2))).size, 3, `${g.slug}: add it to WORDS in src/lib/paths.mjs`);
    for (const l of ['ar', 'fr', 'de']) assert.ok(PHOTOS[g.picture]?.[l]?.every(Boolean), `${g.picture}: add it to PHOTOS in src/lib/images.mjs`);
  }
  for (const [name, texts] of Object.entries(COVERS)) for (const l of ['ar', 'fr', 'de']) assert.ok(texts[l], name);
});

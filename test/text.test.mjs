import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDate, shorten, slugify, toHtml } from '../src/lib/text.mjs';
import { barePath, inLang } from '../src/lib/i18n.mjs';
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
  assert.deepEqual([ar.url('/berufe/'), fr.url('/berufe/'), barePath('/fr/berufe/'), barePath('/de/'), barePath('/friseur/')], ['/berufe/', '/fr/berufe/', '/berufe/', '/', '/friseur/']);
});
test('professions are found in Arabic and French', () => {
  const finds = (typed, name) => words(typed).every((w) => fold(job(name).find).includes(w));
  assert.ok(finds('خباز', 'Bäcker/in') && finds('الممرض', 'Pflegefachmann/frau') && finds('Electricien', 'Elektroniker/in für Betriebstechnik'));
  assert.equal(job('Unbekannter Beruf'), null);
  assert.deepEqual([sector('Bäcker/in'), sector(null, 'Ausbildung Zahnmedizinische Fachangestellte'), sector(null, 'Ausbildung 2027')], ['food', 'health', 'city']);
});

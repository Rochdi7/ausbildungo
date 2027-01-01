import { existsSync, readFileSync } from 'node:fs';
import { decode, formatDate, parseDate, plain, slugify } from './text.mjs';
import { job, jobKey, sector } from './jobs.mjs';
import { REGIONS } from './i18n.mjs';
import { addNames } from './paths.mjs';
import { repair } from './repair.mjs';

export const MIN_TEXT = 500;          // shorter offers stay readable here but are not offered to search engines
export const MIN_GROUP = 3;           // same for profession / city pages with fewer offers

const FILE = 'data/offers.json';
if (!existsSync(FILE)) throw new Error('data/offers.json is missing: run "npm run sync" first.');

const clean = (v) => (v ? plain(v) : null);

// portals sometimes put a date, "N/A" or a heading where the city belongs
const place = (v) => { const s = clean(v); return s && !/^(n\/?a|stellenmarkt|deutschland|bundesweit|unbekannt|-+)$|\d{4}|^\d/i.test(s) ? s : null; };

function shape(o) {
  const title = clean(o.title) || 'Ausbildung', company = clean(o.company), city = place(o.city);
  const full = plain(o.description);
  // description often already contains these sections: show each text once
  const extra = [['Aufgaben', o.responsibilities], ['Anforderungen', o.requirements], ['Leistungen', o.benefits]]
    .filter(([, t]) => plain(t).length > 20 && !full.includes(plain(t).slice(0, 50)))
    .map(([heading, text]) => ({ heading, text }));
  const textLength = full.length + extra.reduce((n, e) => n + plain(e.text).length, 0);
  const pay = o.pay?.interval === 'monthly' && o.pay.min_salary >= 300 ? o.pay : null;
  const slug = [slugify(title), city && !slugify(title).includes(slugify(city)) ? slugify(city) : '', o.id].filter(Boolean).join('-');
  return {
    id: o.id, slug, url: `/ausbildung/${slug}/`, title, company, city, extra, textLength, pay,
    region: clean(o.region), profession: clean(o.profession), postalCode: clean(o.postal_code), description: decode(o.description),
    summary: full, logo: o.logo,
    deadline: formatDate(o.application_deadline), start: formatDate(o.start_date, false), startYear: parseDate(o.start_date)?.y ?? null,
    duration: clean(o.training_duration), school: clean(o.required_qualification), posted: formatDate(o.posted_at),
    vacancies: /^\d{1,3}$/.test(o.vacancies ?? '') && +o.vacancies > 0 ? +o.vacancies : null,
    sector: sector(clean(o.profession), title),
  };
}

export const offers = JSON.parse(readFileSync(FILE, 'utf8')).map(repair).map(shape).sort((a, b) => b.id - a.id);

// The same ad published for several places: the first one is the canonical page of all copies.
const firstOf = new Map();
for (const o of offers) {
  const key = o.summary.length >= 200 ? `${o.company}|${o.summary.slice(0, 1500)}` : String(o.id);
  if (!firstOf.has(key)) firstOf.set(key, o);
  o.canonical = firstOf.get(key).url;
  o.index = o.textLength >= MIN_TEXT && o.canonical === o.url;
}

const count = (list, field) => { const n = new Map(); for (const o of list) if (o[field]) n.set(o[field], (n.get(o[field]) ?? 0) + 1); return [...n].sort((a, b) => b[1] - a[1]); };

function groupBy(field, base, keyOf = slugify) {
  const groups = new Map();
  for (const o of offers) {
    const key = o[field] && keyOf(o[field]);
    if (!key) continue;
    if (!groups.has(key)) groups.set(key, { key, offers: [] });
    groups.get(key).offers.push(o);
  }
  // several spellings: the most frequent one names the page
  const named = (g) => { const [name] = count(g.offers, field)[0], slug = slugify(name.replace(/^(.+?) \/ [^/]*?(in|frau|te)\b/, '$1')); return { ...g, name, slug, url: `/${base}/${slug}/`, index: g.offers.length >= MIN_GROUP }; };
  return [...groups.values()].map(named)
    .sort((a, b) => b.offers.length - a.offers.length || a.name.localeCompare(b.name, 'de'));
}
const NO_PROFESSION = ['jobs', 'ausbildung', 'sonstige'];      // portal categories, not professions
export const professions = groupBy('profession', 'beruf', jobKey).filter((g) => !NO_PROFESSION.includes(g.slug));
export const regions = groupBy('region', 'bundesland');
// Berlin, Hamburg and Bremen already have their Bundesland page
export const cities = groupBy('city', 'stadt').filter((c) => !regions.some((r) => r.slug === c.slug));

// /fr/metier/cuisine-koch-koechin/ keeps the German word, because people search for it too; cities keep their German name
addNames(professions, (g) => { const j = job(g.name); return j && [j.ar, j.fr]; }, true);
addNames(regions, (g) => REGIONS[g.name]);

const lookup = new Map([professions, regions, cities].map((groups) => [groups, new Map(groups.map((g) => [g.key, g]))]));
export const groupOf = (groups, name) => (name ? lookup.get(groups).get(groups === professions ? jobKey(name) : slugify(name)) : undefined);

const payOf = (list) => list.filter((o) => o.pay).map((o) => o.pay.min_salary).sort((a, b) => a - b);
const median = (sorted) => sorted[Math.floor(sorted.length / 2)];

/** All offers with a pay figure, counted in steps of 100 € (home page). */
export function payOverview(L) {
  const paid = payOf(offers);
  if (paid.length < 50) return null;
  const mid = median(paid), LOW = 900, HIGH = 1500, bins = [];
  for (let from = LOW - 100; from <= HIGH; from += 100) {
    const lo = from < LOW ? 0 : from, hi = from === HIGH ? Infinity : from + 100;
    bins.push({ n: paid.filter((p) => p >= lo && p < hi).length, mid: mid >= lo && mid < hi,
      label: from < LOW ? `${L.t.under} ${L.euro(LOW)}` : from === HIGH ? `${L.t.over} ${L.euro(HIGH)}` : L.range(from, from + 99) });
  }
  const most = Math.max(...bins.map((b) => b.n));
  return { total: paid.length, median: L.euro(mid), bins: bins.map((b) => ({ ...b, share: (b.n / most).toFixed(3) })) };
}

/** What the offers of a group show together: only figures with enough data behind them. */
export function facts(list, L) {
  const { t } = L;
  const out = [];
  const paid = payOf(list);
  if (paid.length >= 3) out.push({ key: 'pay', label: t.pay1, value: L.euro(median(paid)), note: t.median(L.count(paid.length)) });
  const top = (field) => {
    const n = new Map();
    for (const o of list) if (o[field]) n.set(o[field], (n.get(o[field]) ?? 0) + 1);
    return { best: [...n].sort((a, b) => b[1] - a[1])[0], known: [...n.values()].reduce((a, b) => a + b, 0) };
  };
  for (const [field, label] of [['duration', t.topDuration], ['start', t.topStart], ['region', t.topRegion]]) {
    const { best, known } = top(field);
    if (best && known >= 3 && best[1] >= 2) out.push({ key: field, label, value: { duration: L.duration, start: L.date, region: L.region }[field](best[0]), note: t.ofN(L.n(best[1]), L.n(known)) });
  }
  const school = Object.entries(Object.groupBy(list.filter((o) => o.school), (o) => SCHOOLS.find(([, re]) => re.test(o.school))?.[0] ?? '')).filter(([k]) => k).sort((a, b) => b[1].length - a[1].length)[0];
  if (school && school[1].length >= 3) out.push({ key: 'school', label: t.topSchool, value: school[0], note: L.school(school[0]) || t.ofN(L.n(school[1].length), L.n(list.filter((o) => o.school).length)) });
  return out;
}

// school certificates, by the word the ad starts with
const SCHOOLS = [['Hauptschulabschluss', /^(hauptschul|berufsbildungsreife|qualifizierender|mittelschul)/i], ['Mittlere Reife', /^(realschul|mittlere|fachoberschulreife)/i], ['Fachabitur', /^fach(abitur|hochschulreife)/i], ['Abitur', /^(abitur|allgemeine hochschul)/i]];

/** Median pay for each training year, where at least three offers name it. */
export function payByYear(list, L) {
  const whole = list.filter((o) => o.pay?.by_year?.['1'] && o.pay.by_year['2']);           // the same offers in every row
  return ['1', '2', '3', '4'].map((y) => [y, whole.map((o) => o.pay?.by_year?.[y]).filter((v) => v >= 300).sort((a, b) => a - b)])
    .filter(([, v]) => v.length >= 3).map(([y, v]) => ({ year: y, value: L.euro(median(v)), n: v.length }));
}

/** Words applicants meet again and again in the ads: [key into t.asked, German word, pattern] */
const ASKED = [
  ['german', 'Deutschkenntnisse', /deutschkenntnis|deutsch in wort/i], ['maths', 'Mathematik', /mathemat/i], ['english', 'Englisch', /englisch/i],
  ['licence', 'Führerschein', /führerschein/i], ['team', 'Teamfähigkeit', /teamf|teamgeist|teamplay/i], ['fit', 'Körperliche Belastbarkeit', /körperlich/i],
  ['computer', 'PC-Kenntnisse', /ms[- ]office|pc-kenntnis|edv/i], ['shift', 'Schichtdienst', /schicht(dienst|arbeit)|wochenend/i], ['trial', 'Praktikum', /praktikum/i],
  ['stay', 'Übernahme', /übernahme/i], ['bonus', 'Weihnachtsgeld / Jahressonderzahlung', /weihnachtsgeld|jahressonderzahlung|13\. (monats)?gehalt/i], ['room', 'Unterkunft', /wohnheim|unterkunft/i],
  ['ticket', 'Jobticket / Fahrtkosten', /job-?ticket|deutschland-?ticket|fahrt?kosten/i], ['saving', 'Vermögenswirksame Leistungen', /vermögenswirksam/i],
];
export function asked(list) {
  const texts = list.filter((o) => o.textLength >= MIN_TEXT).map((o) => `${o.summary} ${o.extra.map((e) => e.text).join(' ')}`);
  if (texts.length < 5) return null;
  const items = ASKED.map(([key, word, re]) => ({ key, word, n: texts.filter((x) => re.test(x)).length })).filter((x) => x.n >= 2).sort((a, b) => b.n - a.n).slice(0, 8);
  return items.length >= 3 ? { total: texts.length, items } : null;
}

const biggest = (groups, field, list) => count(list, field).map(([name]) => groupOf(groups, name)).filter((g, i, all) => g && all.indexOf(g) === i);
/** Where else to look from a profession or place page */
export const nearby = (g) => (g.url.startsWith('/beruf/')
  ? { places: biggest(cities, 'city', g.offers).slice(0, 8), jobs: professions.filter((p) => p !== g && p.index && p.offers[0].sector === g.offers[0].sector).slice(0, 8) }
  : { places: g.url.startsWith('/bundesland/') ? biggest(cities, 'city', g.offers).slice(0, 8) : [], jobs: biggest(professions, 'profession', g.offers).slice(0, 8) });

/** Pay per trade for the guide */
export const payBySector = (L) => Object.entries(Object.groupBy(offers.filter((o) => o.pay), (o) => o.sector)).filter(([k, list]) => k !== 'city' && list.length >= 8)
  .map(([key, list]) => ({ key, n: list.length, mid: median(payOf(list)) })).sort((a, b) => b.mid - a.mid).map((x) => ({ ...x, value: L.euro(x.mid) }));

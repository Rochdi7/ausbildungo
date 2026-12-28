// Page titles of the offers: what is searched for comes first, nothing is cut off in a result list, no two pages share one.
import { offers } from './data.mjs';
import { inLang, LANGS } from './i18n.mjs';
import { shorten } from './text.mjs';
import { BRAND } from './site.mjs';

const MAX = 62;
const tidy = (s) => s.replace(/\s*\((?:[mwfdxig]\s*[/|,]\s*)+[mwfdxig]\)/gi, '').replace(/^(?:\d{4}\s+)?(?:Ausbildung|Auszubildende[rn]?)\s+(?:zum\/zur|zur\/zum|zum|zur|als)\s+/i, '').replace(/\s+/g, ' ').trim();
const plain = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

function parts(o, L) {
  const job = L.gloss(o.profession), title = tidy(o.title), city = o.city && !title.includes(o.city) ? ` – ${shorten(o.city, 24)}` : '';
  const lead = job && !plain(title).includes(plain(job)) ? `${job}: ` : '';
  return { lead, title, city };
}
const make = ({ lead, title, city }, extra = '') => {
  const tail = extra ? ` · ${shorten(extra, 26)}` : '';
  return lead + shorten(title, Math.max(18, MAX - lead.length - city.length - tail.length)) + city + tail;
};

const ALL = Object.fromEntries(Object.keys(LANGS).map((lang) => {
  const L = inLang(lang), out = new Map(offers.map((o) => [o.id, make(parts(o, L))]));
  // still the same: tell them apart by employer, then by start and number
  for (const extra of [(o) => o.company, (o) => L.date(o.start), (o) => `${o.id}`]) {
    for (const same of Map.groupBy(offers.filter((o) => o.index), (o) => out.get(o.id)).values()) if (same.length > 1) for (const o of same) if (extra(o)) out.set(o.id, make(parts(o, L), extra(o)));
  }
  return [lang, out];
}));
export const offerTitle = (o, lang) => { const t = ALL[lang].get(o.id); return t.length + BRAND.length <= MAX ? `${t} | ${BRAND}` : t; };

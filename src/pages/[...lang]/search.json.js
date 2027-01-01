import { offers } from '../../lib/data.mjs';
import { findWords, inLang, langPaths } from '../../lib/i18n.mjs';
export const getStaticPaths = () => langPaths('/');
// Order of the fields: see suche.astro
export const GET = ({ params }) => {
  const L = inLang(params.lang);
  return new Response(JSON.stringify(offers.map((o) => [L.url(o.url), o.title, o.company ?? '', o.city ?? '', findWords(o), o.region ?? '',
    L.gloss(o.profession) ?? o.profession ?? '', L.pay(o) ?? '', L.date(o.start) ?? '', o.logo?.src ?? '', o.sector, o.id % 3, o.pay?.max_salary ?? o.pay?.min_salary ?? 0])));
};

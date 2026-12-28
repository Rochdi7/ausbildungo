// Corrects what the portals' data gets wrong before an offer is used anywhere on the site.

/** A lost decimal comma: 124296 was 1.242,96 €, 14182 was 1.418,2 € */
const euro = (v) => { while (v >= 10000) v /= 10; return v; };

function pay(p) {
  if (!p || p.interval !== 'monthly') return p;
  const years = p.by_year && Object.fromEntries(Object.entries(p.by_year).map(([y, v]) => [y, euro(v)]));
  const all = years ? Object.values(years).filter((v) => v > 0) : [];
  return all.length
    ? { ...p, by_year: years, min_salary: Math.min(...all), max_salary: Math.max(...all) }
    : { ...p, min_salary: euro(p.min_salary), max_salary: p.max_salary && euro(p.max_salary) };
}

/** The ads are no longer for applying: addresses of the people named in them are not published again. */
export const withoutMail = (s) => s && s.replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[E-Mail]');

export function repair(o) {
  const texts = ['title', 'description', 'responsibilities', 'requirements', 'benefits'].map((k) => [k, withoutMail(o[k])]);
  return { ...o, ...Object.fromEntries(texts), pay: pay(o.pay) };
}

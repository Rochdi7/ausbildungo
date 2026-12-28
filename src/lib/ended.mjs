import { parseDate } from './text.mjs';

const day = (v) => { const p = parseDate(v); return p && p.y * 10000 + p.m * 100 + (p.d ?? 31); };

/** Only offers that have ended belong on this site; what may still be open stays with German-Job-Fetcher.
 *  Second check of the rule in its public_api.py. */
export function ended(o, now = new Date()) {
  const today = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate(), deadline = day(o.application_deadline);
  if (deadline) return deadline < today;
  if (/^\s*abgelaufen/i.test(o.application_deadline ?? '') || o.removed) return true;
  if (/^\s*(laufend|offen)/i.test(o.application_deadline ?? '')) return false;
  return (day(o.start_date) ?? Infinity) < today;
}

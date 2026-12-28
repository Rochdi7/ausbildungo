const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
export const decode = (s) => String(s ?? '')
  .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, n) => ENTITIES[n])
  .replace(/&#(\d{2,6});/g, (m, n) => (n < 0x10ffff ? String.fromCodePoint(+n) : m));
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => escape(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*\*/g, '');

/** The offers' light markdown (**bold**, # headings, • lists) → safe HTML: everything else is escaped. */
export function toHtml(text) {
  const out = [];
  let list = [], last = '';
  const flush = () => { if (list.length) out.push(`<ul>${list.map((l) => `<li>${l}</li>`).join('')}</ul>`); list = []; };
  for (const raw of decode(text).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line === last) continue;             // portals repeat the title line
    last = line;
    const bullet = line.match(/^[•·▪*-]\s+(.*)/);
    if (bullet) { list.push(inline(bullet[1])); continue; }
    flush();
    const heading = line.match(/^#{1,6}\s+(.*)/) ?? line.match(/^\*\*([^*]{2,90})\*\*:?$/);
    out.push(heading ? `<h3>${escape(heading[1].replace(/\*\*/g, '').replace(/:$/, ''))}</h3>` : `<p>${inline(line)}</p>`);
  }
  flush();
  return out.join('\n');
}

export const plain = (s) => decode(s).replace(/[*#•]+/g, ' ').replace(/\s+/g, ' ').trim();

export function shorten(s, max) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return cut.slice(0, Math.max(cut.lastIndexOf(' '), max / 2)).replace(/[\s,;:–-]+$/, '') + '…';
}

export const slugify = (s) => decode(s).toLowerCase()
  .replace(/\((?:[mwfdxig]\s*[/|,]\s*)+[mwfdxig]\)/g, ' ')
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80).replace(/-$/, '');

/** '2027-08-01…' | '01.08.2027' | '2027-08' → { y, m, d } or null */
export function parseDate(v) {
  const s = String(v ?? '');
  let m = s.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?/);
  if (m) return { y: +m[1], m: +m[2], d: m[3] ? +m[3] : null };
  m = s.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  return m ? { y: +m[3], m: +m[2], d: +m[1] } : null;
}
const MONTHS = 'Januar Februar März April Mai Juni Juli August September Oktober November Dezember'.split(' ');
export function formatDate(v, withDay = true) {
  const p = parseDate(v);
  if (!p || !MONTHS[p.m - 1]) return null;
  return `${withDay && p.d ? `${p.d}. ` : ''}${MONTHS[p.m - 1]} ${p.y}`;
}

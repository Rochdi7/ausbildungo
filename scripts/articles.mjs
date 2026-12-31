// Draws the large picture of an article, once per language: public/articles/<slug>-<lang>.png (1200 × 630, also the shared-link preview).
// Run again after changing a headline or the drawing: node scripts/articles.mjs
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';
import { COLORS as C, mark, wordmark } from '../src/lib/logo.mjs';

const W = 1200, H = 630;
const FONT = 'Cairo, Segoe UI, Arial, sans-serif';
const r = (x, y, w, h, f, rx = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${more}/>`;
const c = (x, y, rad, f, more = '') => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" ${more}/>`;
const line = (d, s, w, more = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;

// A certificate with an open question, on top of a passport. Deliberately no real logo, seal or coat of arms.
const seal = Array.from({ length: 12 }, (_, i) => `<rect x="-47" y="-47" width="94" height="94" rx="16" fill="${C.red}" transform="rotate(${i * 7.5})"/>`).join('');
const telc = `
<g transform="translate(-150 40) rotate(-13)">${r(-118, -160, 250, 344, '#0000004d', 24, 'transform="translate(10 16)"')}${r(-118, -160, 250, 344, '#1f6f5c', 24)}${r(-118, -160, 26, 344, '#175546', 12)}
  ${c(18, -30, 58, 'none', 'stroke="#ffd43b" stroke-width="7"')}${line('M-40-30H76M18-88c-34 34-34 82 0 116M18-88c34 34 34 82 0 116', '#ffd43b', 6)}${r(-36, 70, 108, 12, '#ffd43b', 6)}${r(-14, 98, 64, 12, '#ffd43b', 6)}</g>
<g transform="translate(64 -4) rotate(7)">${r(-158, -206, 316, 412, '#00000059', 20, 'transform="translate(12 18)"')}${r(-158, -206, 316, 412, '#fff', 20)}${r(-138, -186, 276, 372, 'none', 12, 'stroke="#e6e6e1" stroke-width="4"')}
  ${r(-106, -152, 120, 16, C.ink, 8)}${r(-106, -124, 76, 10, '#c9c9c4', 5)}
  <text x="0" y="6" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="118" fill="${C.ink}">B1</text>
  ${[0, 1, 2].map((i) => `${c(-94, 54 + i * 34, 11, '#2fae7a')}${line(`M-99 ${54 + i * 34}l4 4 7-8`, '#fff', 3.5)}${r(-72, 49 + i * 34, [150, 118, 84][i], 10, '#d9d9d4', 5)}`).join('')}
  <g transform="translate(104 142)">${seal}${c(0, 0, 41, 'none', 'stroke="#ffffff66" stroke-width="3"')}<text x="0" y="25" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="72" fill="#fff">?</text></g></g>`;

const ARTICLES = {
  telc: { art: telc, texts: {
    ar: { tag: 'المغرب · تونس', lines: ['شهادة telc', 'هل ما زالت', 'مقبولة للفيزا؟'] },
    fr: { tag: 'Maroc · Tunisie', lines: ['Certificat telc :', 'encore accepté', 'pour le visa ?'] },
    de: { tag: 'Marokko · Tunesien', lines: ['telc-Zertifikat:', 'Gilt es noch', 'fürs Visum?'] },
  } },
};

mkdirSync('public/articles', { recursive: true });
for (const [slug, { art, texts }] of Object.entries(ARTICLES)) for (const [lang, { tag, lines }] of Object.entries(texts)) {
  const rtl = lang === 'ar', x = rtl ? W - 80 : 80, side = rtl ? 320 : 895, size = rtl ? 82 : 64;
  const text = (s, y, px, fill, weight = 800) => `<text x="${x}" y="${y}" ${rtl ? 'direction="rtl"' : ''} text-anchor="start" font-family="${FONT}" font-weight="${weight}" font-size="${px}" fill="${fill}">${s}</text>`;
  const tagWidth = tag.length * 15 + 56;
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs><radialGradient id="glow"><stop offset="0" stop-color="#ffc91f"/><stop offset="1" stop-color="#ffb02e"/></radialGradient></defs>
${r(0, 0, W, H, C.ink)}${c(side, 315, 420, '#1f1f25')}${c(side, 315, 345, '#2a2a32')}${c(side, 315, 268, 'url(#glow)')}
${[[-300, -210, 9], [290, -235, 13], [330, 190, 8], [-318, 170, 12]].map(([dx, dy, s], i) => c(side + dx, 315 + dy, s, i % 2 ? C.red : '#ffd43b')).join('')}
<g transform="translate(${side} 315)">${art}</g>
${r(rtl ? x - tagWidth : x, 96, tagWidth, 54, C.red, 27)}<text x="${rtl ? x - tagWidth / 2 : x + tagWidth / 2}" y="132" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="27" fill="#fff">${tag}</text>
${lines.map((s, i) => text(s, 248 + i * (size * 1.28), size, i ? '#fff' : '#ffd43b')).join('')}
<g transform="translate(${rtl ? x - 268 : x} 520) scale(.82)">${mark(C.white)}<g transform="translate(76 8) scale(.42)">${wordmark(C.white, C.yellow)}</g></g>
</svg>`)).png({ palette: true, quality: 90 }).toFile(`public/articles/${slug}-${lang}.png`);
}

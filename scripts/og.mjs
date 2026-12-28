// Writes the brand files from src/lib/logo.mjs: public/favicon.svg, public/brand/* and public/og.png (shared-link preview).
import { mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { COLORS as C, WORD_WIDTH, logo, mark, svg, tile, wordmark } from '../src/lib/logo.mjs';
import { inLang } from '../src/lib/i18n.mjs';
const { t } = inLang('ar');
mkdirSync('public/brand', { recursive: true });
const icon = tile(), light = logo(C.ink, C.red), dark = logo(C.white, C.yellow);
writeFileSync('public/favicon.svg', icon);
for (const [name, body] of [['mark', svg(64, 64, mark(C.ink))], ['mark-dark', svg(64, 64, mark(C.white))], ['icon', icon], ['logo', light], ['logo-dark', dark]]) writeFileSync(`public/brand/${name}.svg`, body);
writeFileSync('public/brand/word-faint.svg', svg(WORD_WIDTH + 5, 74, wordmark('#232329', '#2b2b32')));    // the footer cuts it off
writeFileSync('public/brand/a.svg', svg(64, 64, mark('#ffb02e').replaceAll(C.red, '#ffb02e').replaceAll(C.yellow, '#fff3b8')));
await sharp(Buffer.from(icon), { density: 600 }).resize(512).png().toFile('public/brand/icon.png');
await sharp(Buffer.from(tile(0)), { density: 300 }).resize(180).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(light), { density: 200 }).resize(1400).png().toFile('public/brand/logo.png');
await sharp(Buffer.from(svg(1200, 630, `<rect width="1200" height="630" fill="${C.ink}"/>
<g transform="translate(700 130) scale(9)" opacity=".07">${mark(C.white).replaceAll('"m"', '"n"').replace('#m', '#n')}</g>
<rect y="606" width="400" height="24" fill="#3a3a42"/><rect x="400" y="606" width="400" height="24" fill="${C.red}"/><rect x="800" y="606" width="400" height="24" fill="${C.yellow}"/>
<g transform="translate(120 175) scale(2.500)">${mark(C.white)}</g><g transform="translate(300 192) scale(1.300)">${wordmark(C.white, C.yellow)}</g>
<text x="1060" y="430" direction="rtl" font-family="Cairo, Segoe UI, Arial, sans-serif" font-weight="600" font-size="46" fill="#d6d7de">${t.tagline}</text>`))).png().toFile('public/og.png');

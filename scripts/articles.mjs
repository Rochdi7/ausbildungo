// Designs the pictures of the guides from the photos in scripts/photos (sources and licences: README there).
//   public/articles/<name>-<lang>.jpg  1200 × 630 with headline: top of the guide and shared-link preview
//   public/articles/<name>.webp        photo only: guide cards
//   public/articles/<name>-large.webp  the same, larger: for articles on current topics (large: true), which lead the cards
// node scripts/articles.mjs [name …]   Needs Google Chrome (CHROME=path if it is not found): it sets the type in the site's own fonts.
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { COLORS as C, logo } from '../src/lib/logo.mjs';

// focus: the part of the photo to show, in % from the left and top, for text on the left (fr, de) and on the right (ar); zoom: 1 = whole width
// light: brightness before the colour grade. yellow: the headline line to highlight
const ARTICLES = {
  telc: { large: true, zoom: 1.15, ltr: [0, 62], rtl: [78, 62], light: 1.25, yellow: 0,
    ar: ['المغرب · تونس', 'شهادة telc', 'هل ما زالت', 'مقبولة للفيزا؟'], fr: ['Maroc · Tunisie', 'Certificat telc :', 'encore accepté', 'pour le visa ?'], de: ['Marokko · Tunesien', 'telc-Zertifikat:', 'Gilt es noch', 'fürs Visum?'] },
  ausbildung: { zoom: 1, ltr: [50, 35], rtl: [50, 35], light: .92, yellow: 1,
    ar: ['الدليل', 'ما هو', 'الأوسبيلدونغ', 'وكيف يعمل؟'], fr: ['Guide', "C'est quoi une", 'Ausbildung ?', 'Le guide simple'], de: ['Ratgeber', 'Was ist eine', 'Ausbildung?', 'Einfach erklärt'] },
  visum: { zoom: 1.35, ltr: [0, 52], rtl: [60, 52], light: 1.3, yellow: 0,
    ar: ['الدليل', 'فيزا الأوسبيلدونغ', 'الشروط', 'والوثائق'], fr: ['Guide', 'Visa Ausbildung', 'Conditions', 'et documents'], de: ['Ratgeber', 'Ausbildungsvisum', 'Voraussetzungen', 'und Unterlagen'] },
  verguetung: { zoom: 1.1, ltr: [30, 60], rtl: [70, 60], light: .9, yellow: 0,
    ar: ['الدليل · 2027', 'كم الراتب', 'أثناء', 'الأوسبيلدونغ؟'], fr: ['Guide · 2027', 'Quel salaire', 'pendant une', 'Ausbildung ?'], de: ['Ratgeber · 2027', 'Wie viel Geld', 'gibt es in der', 'Ausbildung?'] },
  bewerbung: { zoom: 1, ltr: [50, 70], rtl: [50, 70], light: .9, yellow: 0,
    ar: ['الدليل', 'ملف التقديم', 'على الأوسبيلدونغ', 'خطوة بخطوة'], fr: ['Guide', 'Candidature', 'Ausbildung', 'étape par étape'], de: ['Ratgeber', 'Bewerbung', 'um eine Ausbildung', 'Schritt für Schritt'] },
};

const CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && existsSync(p));
if (!CHROME) { console.error('Google Chrome not found: set CHROME to its path.'); process.exit(1); }
const only = process.argv.slice(2), run = promisify(execFile), dir = mkdtempSync(join(tmpdir(), 'articles-'));
const data = (buffer, type) => `data:${type};base64,${buffer.toString('base64')}`;
const font = (pkg, set) => data(readFileSync(`node_modules/@fontsource-variable/${pkg}/files/${pkg}-${set}-wght-normal.woff2`), 'font/woff2');
const FONTS = `@font-face{font-family:G;src:url(${font('geist', 'latin')});font-weight:100 900}@font-face{font-family:K;src:url(${font('cairo', 'arabic')});font-weight:200 1000;unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF}`;

const page = (a, lang, photo) => {
  const rtl = lang === 'ar', [tag, ...lines] = a[lang], [fx, fy] = a[rtl ? 'rtl' : 'ltr'];
  const X = (n) => (rtl ? 1200 - n : n), edge = (top, bottom, w) => `${X(top)},0 ${X(top + w)},0 ${X(bottom + w)},630 ${X(bottom)},630`;
  return `<!doctype html><html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}"><meta charset="utf-8"><style>${FONTS}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;background:${C.ink};font-family:G,K,sans-serif;color:#fff}
.photo{position:absolute;inset-block:0;${rtl ? 'left' : 'right'}:0;width:780px;overflow:hidden}
.photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${fx}% ${fy}%;transform:scale(${a.zoom});transform-origin:${fx}% ${fy}%;filter:brightness(${a.light}) contrast(1.08) saturate(.92)}
.photo::before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(200deg,#ffb02e55,#d92b2022 45%,#16161a99);mix-blend-mode:soft-light}
.photo::after{content:'';position:absolute;inset:0;z-index:2;background:linear-gradient(${rtl ? 270 : 90}deg,#16161acc,#16161a00 55%),linear-gradient(0deg,#16161a99,#16161a00 40%)}
svg.cut{position:absolute;inset:0;z-index:3}
.text{position:absolute;z-index:4;inset-block:0;inset-inline-start:72px;width:640px;display:flex;flex-direction:column;justify-content:center;padding-bottom:62px}
.tag{align-self:flex-start;background:${C.red};border-radius:9px;padding:${rtl ? '5px 18px 8px' : '8px 18px 9px'};font-size:25px;font-weight:700;line-height:1.3;margin-bottom:26px}
h1{font-weight:${rtl ? 900 : 800};letter-spacing:${rtl ? 0 : '-.035em'};line-height:${rtl ? 1.32 : 1.08}}h1 span{display:block;width:max-content}h1 .y{color:#ffd43b}
.logo{position:absolute;z-index:4;bottom:44px;${rtl ? 'right' : 'left'}:72px;height:46px}.logo svg{height:46px;width:auto;display:block}
</style><div class="photo"><img src="${photo}"></div>
<svg class="cut" width="1200" height="630"><polygon points="${X(0)},0 ${X(640)},0 ${X(470)},630 ${X(0)},630" fill="${C.ink}"/><polygon points="${edge(640, 470, 12)}" fill="${C.red}"/><polygon points="${edge(652, 482, 7)}" fill="${C.yellow}"/></svg>
<div class="text"><p class="tag">${tag}</p><h1>${lines.map((l, i) => `<span${i === a.yellow ? ' class="y"' : ''}>${l}</span>`).join('')}</h1></div><div class="logo" dir="ltr">${logo(C.white, C.yellow)}</div>
<script>document.fonts.ready.then(()=>{const h=document.querySelector('h1'),rtl=${rtl};let s=${rtl ? 80 : 76};
// every line has to end before the slanted edge
const fits=()=>{h.style.fontSize=s+'px';return [...h.children].every(e=>{const b=e.getBoundingClientRect(),end=rtl?1200-b.left:b.right;return end<640-170*b.bottom/630-26})};while(!fits()&&s>40)s--})</script></html>`;
};

mkdirSync('public/articles', { recursive: true });
const jobs = [];
for (const [name, a] of Object.entries(ARTICLES).filter(([n]) => !only.length || only.includes(n))) {
  const file = readFileSync(`scripts/photos/${name}.jpg`), photo = data(file, 'image/jpeg');
  for (const [size, w, h] of [['', 900, 420], ...(a.large ? [['-large', 1400, 980]] : [])]) jobs.push(() => sharp(file).resize(w, h, { fit: 'cover', position: name === 'telc' ? 'south' : 'centre' }).modulate({ brightness: Math.min(a.light, 1.45), saturation: .95 }).linear(1.06, -6).webp({ quality: 76 }).toFile(`public/articles/${name}${size}.webp`));
  for (const lang of ['ar', 'fr', 'de']) jobs.push(async () => {
    const html = join(dir, `${name}-${lang}.html`), png = join(dir, `${name}-${lang}.png`);
    writeFileSync(html, page(a, lang, photo));
    await run(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars', '--force-device-scale-factor=1', `--user-data-dir=${join(dir, `profile-${name}-${lang}`)}`, '--window-size=1200,630', '--virtual-time-budget=3000', `--screenshot=${png}`, pathToFileURL(html).href], { timeout: 60000 });
    await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/articles/${name}-${lang}.jpg`);
  });
}
try { await Promise.all([0, 1, 2, 3].map(async () => { for (let job; (job = jobs.shift());) await job(); })); }
finally { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); }

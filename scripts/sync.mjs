// Pulls every expired offer (full details) from the German-Job-Fetcher API into data/offers.json and stores the company
// logos as small WebP files in public/logos. Keeps the previous data when the API fails or returns suspiciously little.
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { ended } from '../src/lib/ended.mjs';
import { isPortalLogo } from '../src/lib/logos.mjs';

const { API_URL, API_KEY } = process.env;
const OUT = 'data/offers.json', LOGOS = 'public/logos', PAGE = 100;
const MAX_IMAGE = 5 * 1024 * 1024, PARALLEL = 6;

if (!API_URL || !API_KEY) { console.error('Set API_URL and API_KEY in .env (see .env.example).'); process.exit(1); }

const fetchWithTimeout = (url, options = {}) => fetch(url, { ...options, signal: AbortSignal.timeout(90_000) });

async function fetchOffers() {
  const offers = new Map();
  for (let offset = 0, total = 1; offset < total; offset += PAGE) {
    const url = `${API_URL.replace(/\/$/, '')}/api/public/expired-ausbildungen?full=1&limit=${PAGE}&offset=${offset}`;
    const res = await fetchWithTimeout(url, { headers: { 'X-API-Key': API_KEY } });
    if (!res.ok) throw new Error(`API answered ${res.status} at offset ${offset}`);
    const body = await res.json();
    total = body.total;
    for (const o of body.items) offers.set(o.id, o);
    if (!body.items.length) break;
  }
  return [...offers.values()];
}

async function saveLogo(url) {
  const name = createHash('sha1').update(url).digest('hex').slice(0, 16) + '.webp';
  const file = `${LOGOS}/${name}`;
  if (!existsSync(file)) {
    if (!url.startsWith('https://')) throw new Error('not https');
    const res = await fetchWithTimeout(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const bytes = Buffer.from(await res.arrayBuffer());
    if (bytes.length > MAX_IMAGE) throw new Error('too large');
    await sharp(bytes, { limitInputPixels: 40_000_000 })
      .resize(320, 160, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(file);
  }
  const { width, height } = await sharp(file).metadata();
  return { src: `/logos/${name}`, width, height };
}

const received = await fetchOffers(), offers = received.filter((o) => ended(o));
if (offers.length < received.length) console.warn(`${received.length - offers.length} offers left out: they may still be open.`);
const before = existsSync(OUT) ? JSON.parse(await readFile(OUT, 'utf8')).length : 0;
if (!offers.length || offers.length < before / 2) {
  console.error(`API returned ${offers.length} offers, ${before} are stored: kept the stored ones.`);
  process.exit(1);
}

await mkdir('data', { recursive: true });
await mkdir(LOGOS, { recursive: true });
const companies = new Map();
for (const o of offers) if (o.company_logo) {
  if (!companies.has(o.company_logo)) companies.set(o.company_logo, new Set());
  companies.get(o.company_logo).add(o.company);
}
const queue = [...companies].filter(([url, names]) => !isPortalLogo(url, names.size)).map(([url]) => url);
const saved = new Map(), wanted = queue.length;
let failed = 0;
await Promise.all(Array.from({ length: PARALLEL }, async () => {
  for (let url; (url = queue.pop());) {
    try { saved.set(url, await saveLogo(url)); } catch (e) { failed++; console.warn(`logo skipped (${e.message}): ${url}`); }
  }
}));

for (const o of offers) { o.logo = saved.get(o.company_logo) ?? null; delete o.company_logo; }
await writeFile(`${OUT}.tmp`, JSON.stringify(offers));
await rename(`${OUT}.tmp`, OUT);
const used = new Set([...saved.values()].map((l) => l.src.split('/').pop()));
if (!failed) for (const f of await readdir(LOGOS)) if (!used.has(f)) await rm(`${LOGOS}/${f}`);
console.log(`${offers.length} offers, ${saved.size}/${wanted} logos.`);

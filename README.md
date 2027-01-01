# Ausbildungo

Guide to the German Ausbildung for readers in Morocco, Algeria, Tunisia and Egypt: offers to read, pay, professions, visa and application guides. Static site (Astro) in Arabic,
French and German, filled from the German-Job-Fetcher API.

## Start

1. In German-Job-Fetcher's `.env`, add a key to `PUBLIC_API_KEYS` and restart the backend.
   `data/` and `public/logos/` are not in the repository: step 3 fills them.
2. Here: `npm install`, copy `.env.example` to `.env` and fill it in.
3. `npm run update` syncs the offers and logos, then builds the site into `dist/`.
4. `npm run preview` shows the result at http://localhost:4321.

`npm test` checks the text handling. `npm run dev` starts the development server.

## Put it on Hostinger shared hosting

The host only serves finished files: no Node.js, database or PHP needed there. Sync and build run on your computer or on
the server of German-Job-Fetcher. Set `SITE_URL` (your domain) in `.env` before building.

By hand, on every plan:

1. `npm run update`, then `npm run pack`.
2. hPanel → File Manager → empty `public_html` → upload `ausbildungo.tar.gz` → Extract into that folder → delete the archive.

With one command, on plans with SSH access: turn on SSH in hPanel, fill in `HOST_SSH` and `HOST_PATH`, then
`npm run publish-site`. It replaces the whole folder, and refuses one that holds files from another site.
Use an SSH key instead of the password if it should run on its own.

`.htaccess` (from `public/`) handles HTTPS, www → bare domain, `/sitemap.xml`, the 404 page, compression and caching.

## Keep it up to date

Once a day from a Linux server with an SSH key for the host (`crontab -e`):

    0 4 * * * cd /var/www/ausbildungo && npm run publish-site >> update.log 2>&1

The sync keeps the stored offers when the API fails or returns less than half as many as before.
An offer that is open again disappears from the API, and from this site with the next update.

## Search engines

- While `SITE_URL` is empty, every page is `noindex`.
- The sitemap builds itself from the finished pages (`src/lib/sitemap.mjs`): new pages appear, `noindex` pages and copies stay out.
  `data/pages.json` holds the change dates, so keep `data/` on the machine that builds.
- Offers with under 500 characters of text, copies of the same ad for other places, and profession or city pages with
  fewer than 3 offers stay reachable but are not submitted to search engines (`src/lib/data.mjs`).
- There is deliberately no `JobPosting` markup: Google allows it only for jobs people can apply for on that page. Add it with a source of open offers.
- `/llms.txt` (`src/pages/llms.txt.js`) describes the site for AI assistants and is written anew with every build.
- Offer titles: `src/lib/titles.mjs` (searched words first, about 62 characters, no two alike in one language).
- Spellings of one profession ("Gärtner/in", "Gärtner / Gärtnerin") share a page: `jobKey` in `src/lib/jobs.mjs`.
- Profession and place pages show figures counted from their own offers: `src/components/Insights.astro`.

## Analytics

Set `GTM_ID` in `.env` (also on the server that builds the site). Google Tag Manager loads only after the visitor agrees
(`src/components/Consent.astro`); GA4 is configured inside the container, so do not add a separate `G-` tag.
The privacy page changes with it: `src/pages/[...lang]/datenschutz.astro`.

## Guides

Texts in three languages: `src/lib/guides.mjs`. Check the facts at least every January (minimum pay, visa rules), then change `CHECKED`. The short answers on the home page (`FAQ`, same file) repeat some of them.

Articles of the blog (`/blog/`) are in the same file, with two options at the end: `checked` (their own date) and `news: true`. The newest stands first.

Pictures of the guides, also used for shared links: put a free photo into `scripts/photos/` (note source and licence in the README there),
add the headline in all three languages to `scripts/articles.mjs` and run `node scripts/articles.mjs <name>`. It needs Google Chrome.

## Languages

Arabic is the default at `/`, French is at `/fr/`, German at `/de/`. The offers' own texts stay German.

- Addresses: `src/lib/paths.mjs` gives each German path its Arabic and French words. The code always uses the German path (`L.url('/ratgeber/visum/')`);
  folders in brackets in `src/pages` are filled with the word of the language. The offers stay at `/ausbildung/` in all languages.
  A new guide needs a line there. The build writes a permanent redirect for every former address into `dist/.htaccess`. To change a word that is already live, add its old address to `MOVED`.
- What the pictures show (alt texts, captions, descriptions): `src/lib/images.mjs`.

- Interface texts, regions, dates, durations: `src/lib/i18n.mjs`.
- Professions: `src/lib/jobs.mjs` gives each German profession a field name in Arabic and French plus extra search words.
  A new profession without a match is shown in German.

## Pictures on the cards

`src/lib/jobs.mjs` (`SECTORS`) picks a trade for each offer; `node scripts/covers.mjs` draws the pictures into `public/covers/`.

## Wording

Offers are labelled "عرض للاطلاع" (for information) and never claimed to be open. No page links to another website.
It must not claim that they are open either; the application deadline stays visible among the facts.

## Brand

Logo, wordmark and colours: `src/lib/logo.mjs`. `node scripts/og.mjs` writes them to `public/brand/`, the icons and the preview image.

| Colour | Value | Use |
| --- | --- | --- |
| Ink | `#16161a` | Text, footer |
| Red | `#d92b20` | Buttons, links, logo |
| Yellow | `#ffc91f` (logo), `#ffd43b` (page) | Arrow, "go" on dark ground, highlights |
| Paper | `#f5f5f3` | Page background |

Fonts: Geist (Latin) and Cairo (Arabic).

## Rename

Name: `src/lib/site.mjs` and the outlines in `src/lib/logo.mjs`, tagline: `src/lib/i18n.mjs`. Then run `node scripts/og.mjs` for the preview image.

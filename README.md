# tryoud

Marketing site for tryoud: custom websites first, photo, video and drone work as a
separate service. Static Astro with plain CSS, deployed on Cloudflare Pages.

## Commands

| Command        | Action                                    |
| :------------- | :---------------------------------------- |
| `pnpm install` | Install dependencies                      |
| `pnpm dev`     | Dev server on http://localhost:4321       |
| `pnpm build`   | Build the static site to `./dist/`        |
| `pnpm preview` | Serve the production build locally        |

## Structure

```
content/site.json          Page titles, contact details, form endpoint, legal texts
src/i18n.ts                pick() for texts, url() for links in both languages
src/pages/                 German pages at the root, English ones under en/
src/components/Home.astro  Order of the homepage sections
src/components/sections/   One file per homepage section
src/components/{Imprint,Privacy,Legal,Review,Navigation,FlightPlan}.astro
src/data/                  Client reviews and FAQ
src/scripts/home.js        Living headline, blueprint scroll, tabs, reviews, form
src/styles/global.css      All styles
src/layouts/Layout.astro   <head>, meta tags, JSON-LD, language redirect
```

## How the two languages work

Every page is built twice: `/` in German and `/en/` in English, linked through
`hreflang`. Texts sit next to each other in the markup: `t('Hallo', 'Hello')`.

The switch in the header remembers the choice in `localStorage` (`site-language`). A
visitor who chose English is sent from `/` to `/en/`. Links from the old site with
`?lang=en` still work.

English shows translated review excerpts; the full text stays in the original German.

## Prices

Starting prices live in three places and must be changed together:

- `src/components/sections/Services.astro`
- `src/data/faq.json` (the "Was kostet eine Website?" answer, both languages)
- `src/layouts/Layout.astro` (the `offers` array behind the JSON-LD)

Google flags structured data that disagrees with the visible page.

## Blueprint animation

`Process.astro` holds the markup, block 2 in `home.js` drives it from the scroll
position. The layers are cut out of `public/work/hnopraxis-*.webp` by percentages (`A`
in `home.js`), so a new screenshot of that site needs those numbers checked.

## Screenshots

Project screenshots are committed files in `public/work/`: `<key>-800.webp` and
`<key>-1600.webp`, where `<key>` is the project key in `Work.astro`. They were captured
from the live client sites in headless Chrome at a 1440x900 viewport and 2x scale, then
converted with `cwebp -q 80 -resize 1600 0` (and `800 0`). Refresh them when a client
site changes visibly; a new project needs both files under its key.

## Fonts

Two self-hosted subsets of Roboto Flex (SIL Open Font License) in `src/assets/fonts/`:
`flex-text` for body copy and `flex-display` for headlines (weight 150-950, width
46-130). They contain Latin characters for German and English only. Nothing is loaded
from Google's servers, which German courts have treated as a GDPR violation - keep it
that way.

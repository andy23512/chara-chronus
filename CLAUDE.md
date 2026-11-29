# CLAUDE.md

## What this is

CharaChronus — an unofficial, community-maintained chronicle of CharaChorder
company events/products, rendered as a static timeline site. Not affiliated
with CharaChorder. Live at https://andy23512.github.io/chara-chronus/.

## Stack

Astro 7 (static output) + React 19 (for a few components) + Tailwind CSS 4 +
TypeScript (strict, via `astro/tsconfigs/strict`). Package manager is Yarn 4
(`packageManager` pinned in `package.json`; Yarn Berry config in `.yarnrc.yml`
/ `.yarn/`).

## Commands

```bash
yarn install
yarn dev          # start dev server (astro dev)
yarn build        # build static site into dist/
yarn preview       # serve the built site locally
yarn check         # type-check Astro + TS sources (astro check)
yarn check:links   # verify every source link in timeline.ts still resolves
yarn og            # rebuild build, then regenerate public/image/og.png (needs local Chrome)
```

There is no separate lint script. `yarn test` runs the Vitest suite (`test/`), and
`yarn check` / `yarn check:links` cover types and source links.

## Architecture / layout

- `src/data/timeline.ts` — the actual content: a `timelineData` array, one
  entry per year, each with `items` (time + description, where description is
  an array of strings and `{ type: "url", url, content }` link objects).
  This is the English original. Adding an event touches this file **and** the
  two translation files (see i18n below).
- `src/components/TimelinePages.tsx` — renders `timelineData` into one
  full-screen page per year.
- `src/components/HeaderPage.tsx`, `src/components/Clock.tsx` — other page
  components.
- `src/layouts/Layout.astro`, `src/pages/index.astro` — main site shell/page
  (English, at the root). `src/pages/[lang]/index.astro` builds the same page for
  `zh-TW` and `ja`.
- `src/i18n/` — `languages.ts` (codes, `languageSubpath`), `messages.ts` +
  `messages/{en,zh-TW,ja}.ts` (site texts). `src/data/content.ts` +
  `src/data/translations/{zh-TW,ja}.ts` — the timeline in each language.
  `src/components/LanguageNav.tsx` — the language links.
- `src/pages/og.astro` — a page that exists only to be screenshotted for the
  social preview image (reuses `HeaderPage`); excluded from the sitemap in
  `astro.config.mjs`.
- `src/lib/utils.ts` — shared utilities (shadcn-style `cn` helper).
- `components.json` — shadcn/ui config (New York style, gray base, `@/*` →
  `src/*` aliases; components would land in `src/components/ui`).
- `scripts/check-links.mjs` — Node-stdlib-only script that checks every source
  link in the timeline; run weekly by `.github/workflows/check-links.yml`.
- `scripts/generate-og-image.mjs` — screenshots `/og` into
  `public/image/og.png`; requires a local Chrome install.

## Conventions / gotchas

- **No client-side JavaScript ships.** React components are rendered to
  static HTML at build time. Adding a `client:*` hydration directive changes
  this — prefer CSS-only solutions instead.
- Every timeline entry must include a source link (`{ type: "url", ... }`) —
  the chronicle's credibility depends on being verifiable. The link-check
  workflow fails CI-style if a source starts 404ing, so broken links surface
  without manual checking.
- `astro.config.mjs` sets `base: "/chara-chronus"` and
  `site: "https://andy23512.github.io"` (GitHub Pages project site) — keep
  this in mind when constructing internal links/assets.
- CI (`.github/workflows/deploy.yml`) explicitly runs `corepack enable`
  before `withastro/action`, because that action's runner otherwise keeps a
  global Yarn 1.x that ignores the `packageManager` pin.
- Regenerate `public/image/og.png` with `yarn og` after changing the hero /
  `HeaderPage`, so the social preview doesn't drift from the real site.

## i18n

- Languages: English (`/chara-chronus/`), Traditional Chinese (`/chara-chronus/zh-TW/`) and
  Japanese (`/chara-chronus/ja/`). One static page per language (Astro `i18n` routing,
  `prefixDefaultLocale: false`), so the "no client-side JavaScript" rule still holds: the
  language switch is plain links (`LanguageNav`), and there is no automatic redirect by browser
  language and nothing in localStorage.
- `Layout.astro` sets `<html lang>`, title, description, canonical, `hreflang` alternates and
  `og:locale` per language; `@astrojs/sitemap` has an `i18n` option that lists the alternates in
  the sitemap. The preview image `public/image/og.png` is shared by all languages (English).
- `timeline.ts` stays the English original and the only place with URLs (`check-links.mjs`
  reads it). A translation lists, for each year and item in the **same order**, the sentence as
  parts: strings and `{ link: n }` (the n-th link of the English sentence, with an optional
  `content` to translate the link text). The word order differs between languages, which is why
  links are referred to by number. `timelineFor(language)` in `src/data/content.ts` builds the
  result. Months come from `MESSAGES[language].months`.
- Product and event names (CharaChorder One, ChorderCon 2023, Kickstarter …) stay in their
  original spelling, and the links still point to the original (English) sources.
- Adding an event: add it to `timeline.ts`, then add its sentence to both translation files at the
  same position. `test/i18n.test.tsx` fails if a count or a link does not line up.

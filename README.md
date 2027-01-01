# UNTITLED // LOG (Provisional)

Personal blog and knowledge index built with **Astro** in a functional **Neo-Swiss** editorial grid style.  
The production domain is configured as `https://yukari502.fyi`, while the blog title remains provisional and centralized in `src/site.config.ts` so it can be updated cleanly anytime.

## Key Features

- **Neo-Swiss Functional Grid**: Modular masthead, category composition spectrum bar, URL-synced category filters (`?cat=`), `GRID` / `INDEX` view switcher, and sticky category directory across desktop landscape and mobile portrait.
- **Adaptive Light & Dark Themes**: Powered by native CSS `color-scheme: light dark` and `light-dark()`, with FOUC prevention, system-preference tracking, and a masthead toggle synchronized with Mermaid diagrams and Giscus comments.
- **Inline Dropdown Search**: Masthead inline combobox on desktop and expandable search bar on mobile (`/` or `Ctrl/Cmd + K`), displaying a Top-Layer dropdown with category filters, heading matches, and recent quick-picks (`/search-index.json`).
- **Enhanced Article Reader**: Scroll-driven reading progress bar, sticky TOC with active section tracking, heading `#` anchor copy buttons, native `<dialog>` image lightbox, same-category prev/next navigation, Back-to-Top control, and a swipeable mobile `<dialog>` drawer.
- **Single-Source Dossier & Error Page**: `src/pages/about.astro` renders `content/about.md` directly, alongside a custom `404.astro` page and OpenGraph metadata.

## Quick Configuration (Renaming Site, Domain & Categories)

1. Edit `src/site.config.ts` to update `title`, `brandPrimary`, `brandSecondary`, `brandStatus`, `domainNote`, author dossier, category codes/colors (`SITE_CONFIG.categories`), and Giscus settings.
2. Edit `content/category_order.json` to pin category display ordering (any unlisted categories receive automatic fallback codes/colors and sort alphabetically).
3. Update `site` in `astro.config.mjs` and `name` in `wrangler.jsonc` when switching to the final production domain.

## Architecture Documentation

For full technical architecture, directory structure, configuration playbook, and maintenance instructions, see **[Webmaster's Manual](content/posts/Odds_and_ends/Webmaster's_Manual.md)**.

## Local Development

```bash
npm install
npm run dev
npm run build
```

## License

- Source code is licensed under **AGPL-3.0** (`LICENSE`).
- All personal articles, notes, and media assets under `content/` and `public/` remain the intellectual property of the author and may not be repurposed or republished without explicit permission.

+++
title = "Webmaster's Manual"
date = 2026-12-16T18:20:00+08:00
draft = false
categories = ['Odds_and_ends']
description = "Technical architecture, Neo-Swiss design system, responsive layout mechanics, and configuration playbook for the blog."
+++

Welcome to the technical manual for this blog. Built on **Astro**, the site uses a functional **Neo-Swiss** grid system engineered for both desktop landscape and mobile portrait viewports, with native light and dark mode support.

Because the final blog name is currently provisional, all branding and identity metadata are centralized in a single configuration module (with the target domain currently configured as `https://yukari502.fyi`).

## License

This project is open-sourced under the **GNU Affero General Public License v3.0 (AGPL-3.0)**.
You are free to fork, modify, and distribute the source code under AGPLv3. However, **the content of all personal articles, notes, and media assets inside `content/` and `public/` belong to the author and may not be modified, repurposed, or republished without explicit permission**.

---

## Tech Stack

- **Core Framework**: [Astro (v7+)](https://astro.build/) — Static Site Generator (SSG) with `<ClientRouter />` View Transitions.
- **Styling**: Native CSS (`color-scheme`, `light-dark()`, CSS Grid, Anchor Positioning + fallback, Scroll-Driven Animations, and `forced-colors` support).
- **Content Management**: Astro Content Layer API (`astro/loaders`) for `posts` (`content/posts/`) and `pages` (`content/about.md`).
- **Markdown Enhancements**: `@astrojs/markdown-remark` `unified()` processor with `remark-math`, `rehype-katex` (LaTeX equations), custom `rehypePublicPath` plugin, and dynamic ESM Mermaid diagram rendering.
- **Comments**: [Giscus](https://giscus.app/) (GitHub Discussions), theme-synchronized dynamically with the active color scheme.
- **Hosting & Adapter**: Cloudflare (`@astrojs/cloudflare` + `wrangler.jsonc` static asset deployment).

---

## Project Structure

```text
.
├── content/
│   ├── category_order.json         # Explicit category ordering for sidebar trees & filters
│   ├── about.md                    # Single source of truth rendered by src/pages/about.astro
│   └── posts/                      # Markdown articles grouped by category folders
├── public/
│   ├── Audio/                      # Local audio assets (/Audio/...)
│   ├── Pic/                        # Local image assets (/Pic/...)
│   ├── Video/                      # Local video assets (/Video/...)
│   └── favicon.svg
├── src/
│   ├── site.config.ts              # Central branding, provisional status, author, category palette, Giscus
│   ├── content.config.ts           # Astro content collections (posts + pages)
│   ├── utils/
│   │   └── posts.ts                # Post queries, category metadata & fallback, reading stats, date formatters
│   ├── styles/
│   │   └── global.css              # Design tokens, light-dark() palette, prose styles, forced-colors rules
│   ├── layouts/
│   │   └── Layout.astro            # Sticky masthead, popover menu, theme toggle, OpenGraph, Lightbox, Mermaid
│   ├── components/
│   │   ├── Search.astro            # Inline header combobox + Top-Layer dropdown search with category filters
│   │   └── HoloCard.astro          # Pointer-tilt specimen card (desktop fine-pointer only)
│   └── pages/
│       ├── index.astro             # Masthead grid, spectrum bar, URL-synced Grid/Index feed, sticky directory
│       ├── about.astro             # Specimen card + content/about.md dossier renderer
│       ├── 404.astro               # Swiss 404 error page with search and archive shortcuts
│       ├── search-index.json.ts    # Lightweight prerendered JSON index (titles, headings, trimmed body)
│       └── posts/
│           ├── index.astro         # Chronological year/month ledger with category filters
│           └── [...slug].astro     # Article reader, sticky TOC, category pager, Back-to-Top, mobile drawer
├── astro.config.mjs                # Astro integrations, unified() markdown pipeline, Cloudflare adapter
├── wrangler.jsonc                  # Cloudflare Workers static assets configuration
└── package.json
```

---

## Future Configuration Playbook

Use this checklist whenever you want to finalize the site identity, switch domains, tune colors, add categories, or update deployments.

### 1. Finalize Blog Name, Provisional Badges & Author Info

All identity strings live in `src/site.config.ts`:

```ts
export const SITE_CONFIG = {
  title: 'YOUR BLOG NAME',
  titleTemplate: '%s — YOUR BLOG NAME',
  brandPrimary: 'YOUR',
  brandSeparator: '//',
  brandSecondary: 'BLOG',
  brandStatus: 'EST. 2026',
  domainNote: 'yourdomain.com',
  // ...
};
```

- **Header & Footer Badges**: Updating `brandPrimary`, `brandSeparator`, `brandSecondary`, `brandStatus`, and `domainNote` updates the sticky masthead, page `<title>` defaults, and footer (including the `COLOPHON` copyright line) simultaneously. To remove the `PROVISIONAL` pill entirely, set `brandStatus: ''` in `src/site.config.ts`.
- **Editing the Author Introduction Card & Cover Plate**:
  1. **Text, Avatar & Images (`src/site.config.ts`)**: Edit `SITE_CONFIG.author`:
     - `name`, `handle`, `role`, `bio`: Displayed on the homepage card and `/about` specimen card.
     - `avatar`: Author portrait path (default `/Pic/avatar.png` → `public/Pic/avatar.png`).
     - `coverPlate`: Cover plate image on the homepage card (default `/Pic/hero.jpg` → `public/Pic/hero.jpg`). Automatically hidden in portrait orientation and narrow mobile viewports (`@media (orientation: portrait), (max-width: 640px)`) so it never obstructs vertical reading.
     - `githubUrl`: External profile button destination.
  2. **Card Markup & Buttons**:
     - **Homepage Card**: Rendered in `src/pages/index.astro` inside `<aside class="masthead-dossier">` (where the `Dossier / About` and `GitHub` action buttons live).
     - **About Page Card**: Rendered in `src/pages/about.astro` using `src/components/HoloCard.astro`, displaying `SITE_CONFIG.author.avatar` in a `1:1` specimen portrait frame (falling back to `coverPlate`) above a typographic author identity block (`name`, `handle`, and `role`).
  3. **About Page Long-Form Prose**: Update `content/about.md` to edit the About page body directly (single source of truth).

### 2. Switch Domain & Cloudflare Worker Setup

1. **`astro.config.mjs`**: Set `site: 'https://yukari502.fyi'` (or your new HTTPS origin; required for `@astrojs/sitemap`, canonical links, and OpenGraph URLs).
2. **`src/site.config.ts`**: Update `domainNote` (currently `'yukari502.fyi'`) to match the domain badge shown in the homepage masthead and footer.
3. **`wrangler.jsonc`**: Keep `"name"` aligned with the exact Worker name in your Cloudflare Dashboard (currently `"astro-temp"`). Changing `"name"` creates/targets a different Worker unless renamed intentionally.
4. **Cloudflare Dashboard — Worker Builds Configuration**:
   Under **Workers & Pages → `<your worker>` → Settings → Build**:
   - **Build command**: `npm run build` (must run before deploy so Astro generates `dist/` and `@astrojs/cloudflare/entrypoints/server`)
   - **Deploy command**: `npx wrangler deploy`
   - **Build Token**: Make sure an active Build Token is selected in Worker Builds settings if prompted.
5. **Cloudflare Dashboard — Bind Custom Domain**:
   Under **Workers & Pages → `<your worker>` → Settings → Domains & Routes → + Add → Custom Domain**:
   - Add `yukari502.fyi` (Cloudflare automatically manages the DNS record and TLS certificate when DNS is hosted on Cloudflare).
   - Optionally configure a redirect rule or secondary custom domain for `www.yukari502.fyi` → `https://yukari502.fyi` so canonical URLs stay consistent, and remove any retired domain binding.

### 3. Adding a New Category (Automatic Fallback vs. Manual Customization)

When you create a new category in an article's `categories = ['New_Category']` frontmatter, **manual registration is optional**:

- **Automatic Fallback (Zero Config)**: If you do not edit any config files, `getCategoryMeta()` in `src/utils/posts.ts` automatically generates:
  - A two-digit index code (`05`, `06`, etc.)
  - An automatic short label (first 4 ASCII alphanumeric characters, or `C05` for non-ASCII names)
  - A deterministic accent color selected from the 6-color Swiss palette (`vermilion`, `cobalt`, `chlorophyll`, `ochre`, `violet`, `magenta`)
- **Manual Customization (Recommended for Custom Code, Color & Order)**:
  1. **Pin Display Order**: Add `'New_Category'` to `content/category_order.json` at your preferred position (unlisted categories sort alphabetically at the end).
  2. **Assign Custom Code, Short Label & Color**: Add an entry under `SITE_CONFIG.categories` in `src/site.config.ts`:
     ```ts
     New_Category: {
       code: '05',
       shortLabel: 'BIOL',
       accentVar: 'var(--cat-ochre)', // or --cat-vermilion / --cat-cobalt / --cat-chlorophyll / --cat-violet / --cat-magenta
     },
     ```

### 4. Customize Colors, Fonts & Swiss Grid Tokens

All theme variables live at the top of `src/styles/global.css`:

- **Paper & Ink Surfaces (`:root`)**:
  - `--bg-light` / `--bg-dark`: Main canvas backgrounds (`#f2efe9` warm newsprint / `#0c0d10` deep carbon).
  - `--surface-light` / `--surface-dark` & `--surface-elevated-*`: Card and dropdown backgrounds.
  - `--ink-light` / `--ink-dark` & `--ink-muted-*`: Primary and muted text colors (maintain `>= 4.5:1` contrast).
- **Accent Palette**:
  - `--color-accent`, `--color-cobalt`, `--color-emerald`, `--color-ochre`, `--color-violet`, `--color-magenta`.
  - Also update the legacy fallback block under `@supports not (color: light-dark(white, black))` if modifying base colors.
- **Background Grid**: Edit `body { background-image: ...; background-size: 48px 48px; }` in `src/styles/global.css` to adjust or remove the drafting-table hairline grid.
- **Typography**: Update the Google Fonts `<link>` in `src/layouts/Layout.astro` and `--font-display` / `--font-sans` / `--font-mono` in `src/styles/global.css`.

### 5. Configure Giscus Comments

1. Enable **GitHub Discussions** on your target repository and install the [Giscus App](https://github.com/apps/giscus).
2. Generate your `repoId` and `categoryId` at [giscus.app](https://giscus.app/).
3. Update `SITE_CONFIG.giscus` inside `src/site.config.ts` (`repo`, `repoId`, `category`, `categoryId`, `mapping`, `lang`). Light/dark theme switching is synchronized automatically.

---

## Maintenance Guidelines

### 1. Publishing Articles

Create a new `.md` file inside `content/posts/` (or a category subdirectory):

```toml
+++
title = "Article Title"
date = 2026-12-16T18:00:00+08:00  # ISO 8601 timestamp
draft = false
categories = ['Odds_and_ends']
description = "Concise summary shown in cards and search excerpts."
+++
```

Setting `draft = true` excludes the entry from the homepage, archives, article routes, and `/search-index.json`.

### 2. Local Media References (`/Public/...`)

Store images, audio, or video inside `public/Pic/`, `public/Audio/`, or `public/Video/`. Reference them in Markdown with `/Public/...` so local editors (VS Code, Obsidian) resolve previews directly:

```markdown
![Diagram](/Public/Pic/example.png)
```

```html
<audio controls src="/Public/Audio/sample.mp3"></audio>
<video controls src="/Public/Video/sample.mp4"></video>
```

At build time, `rehypePublicPath` in `astro.config.mjs` strips the `/Public` prefix so URLs resolve against static root assets. Clicking any image inside an article opens the native `<dialog>` lightbox preview.

---

## Core Architecture Details

### 1. Adaptive Color Scheme (`light-dark()`)

- `<meta name="color-scheme" content="light dark">` is declared in `Layout.astro` and synchronized before first paint via an inline script reading `localStorage.getItem('color-scheme')` (and re-applied on `astro:after-swap`).
- CSS maps explicit overrides back to `:root` via `:has(> head > meta[name="color-scheme"][content="dark" | "light"])`, while `light-dark()` tokens in `src/styles/global.css` handle component surfaces, ink contrast, scrollbars, and category accents.

### 2. Inline Dropdown Search (`src/components/Search.astro`)

- **Desktop**: Uses an inline combobox input right inside the sticky masthead (`/` or `Ctrl/Cmd + K` focuses immediately) paired with a Top-Layer `popover="manual"` dropdown anchored beneath it (CSS Anchor Positioning with `getBoundingClientRect()` fallback).
- **Mobile Portrait**: Clicking the search icon expands a full-width search bar directly underneath the header with a viewport-bounded dropdown (`max-block-size: min(56dvh, 420px)`).
- Supports category scoping pills inside the dropdown, recent-entry quick picks on empty input, heading/title/body match scoring, and full arrow-key navigation.

### 3. Homepage URL State & Article Reader UX

- **Homepage (`src/pages/index.astro`)**: Syncs category filter (`?cat=...`) and `GRID` / `INDEX` view mode (`?view=list`) to the URL via `history.replaceState` so filtered views are shareable and survive refresh.
- **Article Reader (`src/pages/posts/[...slug].astro`)**: Desktop landscape displays a sticky TOC + directory rail; mobile portrait provides a swipeable `<dialog>` drawer (`scroll-snap-type: x mandatory`) and a sentinel-driven `↑ TOP` button. Adjacent navigation prefers entries within the same primary category before falling back to the global timeline.

---

## Local Development & Deployment

| Command | Description |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local development server (`http://localhost:4321`) |
| `npm run build` | Build static site into `dist/` |
| `npm run preview` | Build and preview locally via Wrangler |
| `npm run deploy` | Build and deploy via Wrangler |

> **Windows Note**: On newer Node.js versions (e.g., v25+), if `@astrojs/cloudflare` prerendering encounters a localhost `fetch failed` error during `npm run build`, set `NODE_OPTIONS="--dns-result-order=ipv4first"` before building.

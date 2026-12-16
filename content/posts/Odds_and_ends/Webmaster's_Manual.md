+++
title = "Webmaster's Manual"
date = 2026-12-16T17:30:00+08:00
draft = false
categories = ['Odds_and_ends']
description = "Technical architecture, Neo-Swiss design system, responsive layout mechanics, and maintenance guidelines for the blog."
+++

Welcome to the technical manual for this blog. Built on **Astro**, the site uses a functional **Neo-Swiss** grid system engineered for both desktop landscape and mobile portrait viewports, with native light and dark mode support.

Because the final blog name and domain are currently provisional, all branding and identity metadata are centralized in a single configuration module.

## License

This project is open-sourced under the **GNU Affero General Public License v3.0 (AGPL-3.0)**.
You are free to fork, modify, and distribute the source code under AGPLv3. However, **the content of all personal articles, notes, and media assets inside `content/` and `public/` belong to the author and may not be modified, repurposed, or republished without explicit permission**.

---

## Tech Stack

- **Core Framework**: [Astro (v7+)](https://astro.build/) — Static Site Generator (SSG) with `<ClientRouter />` View Transitions.
- **Styling**: Native CSS (`color-scheme`, `light-dark()`, CSS Grid, Container/Media queries, Scroll-Driven Animations, and `forced-colors` support).
- **Content Management**: Astro Content Layer API (`astro/loaders`) with TOML/YAML Markdown frontmatter.
- **Markdown Enhancements**: `remark-math`, `rehype-katex` (LaTeX equations), custom `rehypePublicPath` plugin, and dynamic ESM Mermaid diagram rendering.
- **Comments**: [Giscus](https://giscus.app/) (GitHub Discussions), theme-synchronized dynamically with the active color scheme.
- **Hosting & Adapter**: Cloudflare (`@astrojs/cloudflare` + `wrangler.jsonc` static asset deployment).

---

## Project Structure

```text
.
├── content/
│   ├── category_order.json         # Explicit category ordering for sidebar trees
│   ├── about.md                    # Author reference notes
│   └── posts/                      # Markdown articles grouped by category folders
├── public/
│   ├── Audio/                      # Local audio assets (/Audio/...)
│   ├── Pic/                        # Local image assets (/Pic/...)
│   ├── Video/                      # Local video assets (/Video/...)
│   └── favicon.svg
├── src/
│   ├── site.config.ts              # Central branding, provisional status, author, category palette, Giscus
│   ├── content.config.ts           # Astro content collection schema
│   ├── utils/
│   │   └── posts.ts                # Post queries, deterministic category metadata, reading stats, date formatters
│   ├── styles/
│   │   └── global.css              # Design tokens, light-dark() palette, prose styles, forced-colors rules
│   ├── layouts/
│   │   └── Layout.astro            # Sticky masthead, responsive popover menu, theme toggle, Mermaid & table helpers
│   ├── components/
│   │   ├── Search.astro            # Modal <dialog> full-text search command palette
│   │   └── HoloCard.astro          # Pointer-tilt specimen card (desktop fine-pointer only)
│   └── pages/
│       ├── index.astro             # Masthead grid, category spectrum bar, filterable Grid/Index feed, sticky directory
│       ├── about.astro             # Author dossier and Q&A
│       ├── search-index.json.ts    # Prerendered JSON index for client-side search
│       └── posts/
│           ├── index.astro         # Chronological year/month ledger with category filters
│           └── [...slug].astro     # Article reader, sticky TOC, prev/next pager, swipeable mobile drawer
├── astro.config.mjs                # Astro integrations, markdown plugins, and Cloudflare adapter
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
  brandStatus: 'EST. 2026', // Replace "PROVISIONAL" or leave "" to adjust status badge
  domainNote: 'yourdomain.com',
  // ...
};
```

- **Header & Footer Badges**: Updating `brandPrimary`, `brandSeparator`, `brandSecondary`, `brandStatus`, and `domainNote` updates the sticky masthead, search modal eyebrow, page `<title>` defaults, and footer simultaneously. If you want to remove the `PROVISIONAL` pill completely, remove `<span class="logo-status">...</span>` in `src/layouts/Layout.astro`.
- **Author Dossier & Cover Plate**: Replace `public/Pic/avatar.png` and `public/Pic/hero.jpg`, or point `author.avatar` and `author.coverPlate` in `src/site.config.ts` to new files under `public/Pic/`. Update `src/pages/about.astro` if you change the Q&A text.

### 2. Switch Domain & Cloudflare Worker Name

1. **`astro.config.mjs`**: Change `site: 'https://yukari.online'` to your final HTTPS origin (required for `@astrojs/sitemap` and canonical URLs).
2. **`wrangler.jsonc`**: Change `"name": "astro-temp"` to your Cloudflare Worker/Pages project name if deploying via Wrangler CLI.
3. **Cloudflare Dashboard**: Bind your custom domain under **Workers & Pages → Settings → Domains & Routes**, then redeploy.

### 3. Customize Colors, Fonts & Swiss Grid Tokens

All theme variables live at the top of `src/styles/global.css`:

- **Paper & Ink Surfaces (`:root`)**:
  - `--bg-light` / `--bg-dark`: Main canvas backgrounds (currently `#f2efe9` warm newsprint and `#0c0d10` deep carbon).
  - `--surface-light` / `--surface-dark` & `--surface-elevated-*`: Card and modal backgrounds.
  - `--ink-light` / `--ink-dark` & `--ink-muted-*`: Primary and secondary text colors (keep `>= 4.5:1` contrast).
- **Accent Palette**:
  - `--color-accent`: Primary Swiss signal color (`light-dark(#d63315, #ff5b37)`).
  - `--color-cobalt`, `--color-emerald`, `--color-ochre`, `--color-violet`, `--color-magenta`: Used for category stripes, spectrum bar, and UI badges.
  - Legacy fallback values inside `@supports not (color: light-dark(white, black))` should be updated if you modify the main tokens.
- **Background Grid**: Edit `body { background-image: ...; background-size: 48px 48px; }` in `src/styles/global.css` to adjust or remove the drafting-table hairline grid.
- **Typography**: Update the Google Fonts `<link>` in `src/layouts/Layout.astro` and `--font-display` / `--font-sans` / `--font-mono` in `src/styles/global.css`.

### 4. Add or Reorder Categories

1. **Order**: Add new category folder/tag names to `content/category_order.json` in the exact order they should appear in the homepage directory, filter bar, and article sidebar.
2. **Color & Code**: Add an entry under `SITE_CONFIG.categories` in `src/site.config.ts`:
   ```ts
   New_Category: {
     code: '05',
     shortLabel: 'CODE',
     accentVar: 'var(--cat-ochre)',
   }
   ```
   If omitted, `getCategoryMeta()` in `src/utils/posts.ts` automatically assigns a two-digit code and deterministic accent color.

### 5. Configure Giscus Comments

1. Enable **GitHub Discussions** on your target repository and install the [Giscus App](https://github.com/apps/giscus).
2. Generate your `repoId` and `categoryId` at [giscus.app](https://giscus.app/).
3. Update `SITE_CONFIG.giscus` inside `src/site.config.ts` (`repo`, `repoId`, `category`, `categoryId`, `mapping`, `lang`). Light/dark theme switching is handled automatically by `src/pages/posts/[...slug].astro` and `src/layouts/Layout.astro`.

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

At build time, `rehypePublicPath` in `astro.config.mjs` automatically strips the `/Public` prefix so URLs resolve against static root assets.

### 3. Category Ordering & Colors

- **Sidebar & Filter Order**: Controlled by `content/category_order.json`. Unlisted categories are appended alphabetically.
- **Category Accents & Index Codes**: Configured in `SITE_CONFIG.categories` inside `src/site.config.ts`. Any new category not explicitly mapped receives a deterministic fallback color token and two-digit index code via `getCategoryMeta()` in `src/utils/posts.ts`.

---

## Core Architecture Details

### 1. Adaptive Color Scheme (`light-dark()`)

- `<meta name="color-scheme" content="light dark">` is declared in `Layout.astro` and synchronized before first paint via an inline script reading `localStorage.getItem('color-scheme')` (and re-applied on `astro:after-swap`).
- CSS maps explicit overrides back to `:root` via `:has(> head > meta[name="color-scheme"][content="dark" | "light"])`, while `light-dark()` tokens in `src/styles/global.css` handle component surfaces, ink contrast, scrollbars, and category accents.
- Toggling themes in the masthead overrides `localStorage` only when diverging from the OS preference and clears the override when returning to match the OS preference.

### 2. Responsive Navigation & Mobile Article Drawer

- **Masthead (`Layout.astro`)**: Uses a `ResizeObserver` to measure whether the primary `<nav>` links fit inline; when space is constrained (mobile portrait), the same `<ul>` switches declaratively to a native `popover="auto"` menu anchored to the `MENU` trigger.
- **Article Reader (`src/pages/posts/[...slug].astro`)**: Desktop landscape renders a sticky left rail with live TOC highlighting (`IntersectionObserver`) and the category tree. Mobile portrait reveals a floating `TOC / INDEX` button opening a swipeable modal `<dialog>` drawer driven by CSS `scroll-snap-type: x mandatory` and scroll-driven backdrop fade (`animation-timeline: scroll()`).

### 3. Search Index & Modal Palette

- `src/pages/search-index.json.ts` prerenders a clean JSON index of all non-draft posts (stripping markdown and LaTeX syntax).
- `src/components/Search.astro` renders a native modal `<dialog closedby="any">` (with pointer-bounds light-dismiss fallback for browsers lacking `closedby`), keyboard shortcuts (`/` and `Ctrl/Cmd + K`), `Esc` dismissal, and highlighted excerpts.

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

# UNTITLED // LOG (Provisional)

Personal blog and knowledge index built with **Astro** in a functional **Neo-Swiss** editorial grid style.  
The blog name and target domain are currently provisional and centralized in `src/site.config.ts` so they can be updated cleanly once finalized.

## Key Features

- **Neo-Swiss Functional Grid**: Modular masthead, category composition spectrum bar, Grid / Dense Index view switcher, and sticky category directory on desktop landscape, adapting cleanly to mobile portrait.
- **Adaptive Light & Dark Themes**: Powered by native CSS `color-scheme: light dark` and `light-dark()`, with FOUC prevention, system-preference tracking, and a persistent header toggle that also synchronizes Mermaid diagrams and Giscus comments.
- **Full-Text Client Search**: Native `<dialog>` command palette (`/` or `Ctrl/Cmd + K`) powered by a prerendered `/search-index.json` endpoint.
- **Rich Technical Markdown**: Supports LaTeX math (`remark-math` + `rehype-katex`), dynamic Mermaid diagrams, responsive tables, copy-to-clipboard code blocks, and `/Public/` media path mapping.
- **Mobile-First Article Reader**: Desktop sticky TOC + directory rail paired with a swipeable native modal `<dialog>` navigation drawer on mobile portrait.

## Quick Configuration (Renaming Site & Domain)

1. Edit `src/site.config.ts` to update `title`, `brandPrimary`, `brandSecondary`, `brandStatus`, `domainNote`, author dossier, category accent themes, and Giscus settings.
2. Update `site` in `astro.config.mjs` when switching to the final production domain.

## Architecture Documentation

For full technical architecture, directory structure, content frontmatter conventions, and maintenance instructions, see **[Webmaster's Manual](content/posts/Odds_and_ends/Webmaster's_Manual.md)**.

## Local Development

```bash
npm install
npm run dev
npm run build
```

## License

- Source code is licensed under **AGPL-3.0** (`LICENSE`).
- All personal articles, notes, and media assets under `content/` and `public/` remain the intellectual property of the author and may not be repurposed or republished without explicit permission.

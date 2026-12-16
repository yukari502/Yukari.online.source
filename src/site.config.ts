/**
 * Central site configuration.
 * Rename the blog, update the provisional status, or switch the target domain
 * from this single file when the final identity is decided.
 */

export interface CategoryTheme {
  code: string;
  shortLabel: string;
  accentVar: string;
}

export const SITE_CONFIG = {
  // Tentative identity (easily replaceable once final blog name and domain are chosen)
  title: 'YUKARI // UNTITLED LOG',
  titleTemplate: '%s — UNTITLED LOG',
  brandPrimary: 'UNTITLED',
  brandSeparator: '//',
  brandSecondary: 'LOG',
  brandStatus: 'PROVISIONAL',
  domainNote: 'DOMAIN TBD',
  description:
    'Field notes: Anime,Games,Comics,Hardware,Lang learning,and side Quests that got delightfully out of hand.',
  tagline: 'NOTES IN PROGRESS // ANIME, GAMES, COMICS, HARDWARE, LANGUAGES, BIOLOGY & ODDITIES',
  locale: 'en',

  // Author dossier
  author: {
    name: 'Yukari',
    handle: '@yukari502',
    role: 'Builder · Tinkerer · Bio, Tech & Side Quests',
    bio: 'A serial tinkerer fueled by Anime,tech, and curiosity. Notes on Hardware Hacks, Lang-learning, and whatever rabbit hole won this week.',
    avatar: '/Pic/avatar.png',
    coverPlate: '/Pic/hero.jpg',
    githubUrl: 'https://github.com/yukari502',
    repoUrl: 'https://github.com/yukari502/Yukari.online.source',
  },

  // Primary navigation items
  nav: [
    { label: 'Index', code: '01', href: '/' },
    { label: 'Archives', code: '02', href: '/posts' },
    { label: 'About', code: '03', href: '/about' },
  ],

  // Giscus comment widget settings
  giscus: {
    repo: 'yukari502/Yukari.online.source',
    repoId: 'R_kgDORFD2tA',
    category: 'Show and tell',
    categoryId: 'DIC_kwDORFD2tM4C_8Bn',
    mapping: 'pathname',
    lang: 'en',
  },

  // Deterministic Swiss category color & code mapping
  categories: {
    Lang_learning: {
      code: '01',
      shortLabel: 'LANG',
      accentVar: 'var(--cat-violet)',
    },
    Odds_and_ends: {
      code: '02',
      shortLabel: 'ODDS',
      accentVar: 'var(--cat-vermilion)',
    },
    植物生理学: {
      code: '03',
      shortLabel: 'PHYS',
      accentVar: 'var(--cat-chlorophyll)',
    },
    遗传学: {
      code: '04',
      shortLabel: 'GENE',
      accentVar: 'var(--cat-cobalt)',
    },
  } as Record<string, CategoryTheme>,
} as const;

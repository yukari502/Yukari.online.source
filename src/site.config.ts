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
    'A functional Swiss-grid personal knowledge log: hardware tinkering, language acquisition, plant physiology, genetics, and notes.',
  tagline: 'FUNCTIONAL NOTES // SYSTEMS, BIOLOGY, LANGUAGE & HARDWARE',
  locale: 'zh-CN',

  // Author dossier
  author: {
    name: 'Yukari',
    handle: '@yukari502',
    role: 'Builder · Tinkerer · Biology & Tech Notes',
    bio: '一个爱玩、爱技术、爱二次元、喜欢折腾的玩家。记录硬件折腾、语言学习、植物生理学与遗传学笔记。',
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

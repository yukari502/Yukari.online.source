import { getCollection, type CollectionEntry } from 'astro:content';
import categoryOrder from '../../content/category_order.json';
import { SITE_CONFIG, type CategoryTheme } from '../site.config';

export type PostEntry = CollectionEntry<'posts'>;

const FALLBACK_ACCENTS = [
  'var(--cat-vermilion)',
  'var(--cat-cobalt)',
  'var(--cat-chlorophyll)',
  'var(--cat-ochre)',
  'var(--cat-violet)',
  'var(--cat-magenta)',
];

/**
 * Fetch all non-draft posts sorted from newest to oldest.
 */
export async function getPublishedPosts(): Promise<PostEntry[]> {
  const allPosts = await getCollection('posts');
  return allPosts
    .filter((post) => !post.data.draft)
    .sort((a, b) => {
      const timeA = a.data.date ? new Date(a.data.date).getTime() : 0;
      const timeB = b.data.date ? new Date(b.data.date).getTime() : 0;
      return timeB - timeA;
    });
}

/**
 * Resolve deterministic Swiss metadata (index code, short tag, CSS color variable)
 * for any category name, including future categories not explicitly listed in site.config.ts.
 */
export function getCategoryMeta(category: string, fallbackIndex = 0): CategoryTheme {
  const configured = SITE_CONFIG.categories[category];
  if (configured) return configured;

  let hash = 0;
  for (let i = 0; i < category.length; i += 1) {
    hash = (hash * 31 + category.charCodeAt(i)) >>> 0;
  }

  const orderIndex = categoryOrder.indexOf(category);
  const numericCode =
    orderIndex >= 0
      ? String(orderIndex + 1).padStart(2, '0')
      : String(Math.max(fallbackIndex + 1, 1)).padStart(2, '0');

  const asciiTokens = category.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  const shortLabel = asciiTokens.slice(0, 4) || `C${numericCode}`;

  return {
    code: numericCode,
    shortLabel,
    accentVar: FALLBACK_ACCENTS[hash % FALLBACK_ACCENTS.length],
  };
}

/**
 * Build a sorted list of [category, posts[]] tuples using category_order.json
 * with alphabetical fallback for unlisted categories.
 */
export function buildCategoryTree(posts: PostEntry[]): Array<[string, PostEntry[]]> {
  const tree = new Map<string, PostEntry[]>();

  for (const post of posts) {
    const categories = post.data.categories?.length ? post.data.categories : ['Uncategorized'];
    for (const cat of categories) {
      const list = tree.get(cat) ?? [];
      list.push(post);
      tree.set(cat, list);
    }
  }

  return Array.from(tree.entries()).sort(([catA], [catB]) => {
    const idxA = categoryOrder.indexOf(catA);
    const idxB = categoryOrder.indexOf(catB);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return catA.localeCompare(catB, 'zh-CN');
  });
}

/**
 * Compute CJK-aware character/word count and reading time in minutes.
 */
export function computeReadingStats(rawBody: string | undefined): {
  words: number;
  minutes: number;
} {
  if (!rawBody) return { words: 0, minutes: 1 };

  // Strip fenced code blocks and URLs before counting prose length
  const stripped = rawBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`~|$\\]/g, ' ');

  const cjkMatches = stripped.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) ?? [];
  const latinMatches = stripped
    .replace(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g, ' ')
    .match(/[a-zA-Z0-9_-]+/g) ?? [];

  const totalUnits = cjkMatches.length + latinMatches.length;
  const minutes = Math.max(1, Math.round(cjkMatches.length / 360 + latinMatches.length / 220));

  return { words: totalUnits, minutes };
}

/**
 * Format a post date into crisp Swiss tabular format: YYYY.MM.DD
 */
export function formatTabularDate(dateInput?: string | Date): string {
  if (!dateInput) return '----.--.--';
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return '----.--.--';

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}

/**
 * Format a post date into short month.day format for dense tables: MM.DD
 */
export function formatMonthDay(dateInput?: string | Date): string {
  if (!dateInput) return '--.--';
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return '--.--';

  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}.${day}`;
}

/**
 * Extract post summary with clean fallback.
 */
export function getPostSummary(post: PostEntry): string {
  return post.data.summary || post.data.description || 'No abstract provided.';
}

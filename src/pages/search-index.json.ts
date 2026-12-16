import type { APIRoute } from 'astro';
import { formatTabularDate, getPostSummary, getPublishedPosts } from '../utils/posts';

export const prerender = true;

const MAX_CONTENT_LENGTH = 1600;

/**
 * Extract Markdown headings (H2-H4) for targeted heading search matches.
 */
const extractHeadings = (markdown: string): string[] => {
  const matches = markdown.match(/^#{2,4}\s+.+$/gm) ?? [];
  return matches
    .map((line) => line.replace(/^#{2,4}\s+/, '').replace(/[`*_~[\]()]/g, '').trim())
    .filter(Boolean);
};

/**
 * Strip Markdown, HTML, and LaTeX syntax to keep the search index lightweight.
 */
const cleanMarkdown = (value: string) =>
  value
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$([^$\n]+)\$/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^[#>*+-]+\s*/gm, '')
    .replace(/[`_*~|\\]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_CONTENT_LENGTH);

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const records = posts.map((post) => {
    const body = 'body' in post && typeof post.body === 'string' ? post.body : '';

    return {
      url: `/posts/${post.id}`,
      title: post.data.title || post.id,
      date: formatTabularDate(post.data.date),
      summary: getPostSummary(post),
      categories: post.data.categories || [],
      tags: post.data.tags || [],
      headings: extractHeadings(body),
      content: cleanMarkdown(body),
    };
  });

  return new Response(JSON.stringify(records), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
};

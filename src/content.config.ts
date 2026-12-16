import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const basePostSchema = z.object({
  title: z.string().optional(),
  date: z.union([z.string(), z.date()]).optional(),
  categories: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  summary: z.string().optional(),
  description: z.string().optional(),
  draft: z.boolean().optional().default(false),
});

const postsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/posts' }),
  schema: basePostSchema,
});

// Standalone informational pages (e.g. content/about.md)
const pagesCollection = defineCollection({
  loader: glob({ pattern: 'about.md', base: './content' }),
  schema: basePostSchema,
});

export const collections = {
  posts: postsCollection,
  pages: pagesCollection,
};

import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const reviews = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/reviews' }),
  schema: z.object({
    title: z.string(),
    product: z.string(),
    description: z.string(),
    reviewedAt: z.coerce.date(),
    productUrl: z.url().optional(),
    version: z.string().optional(),
    category: z.string().optional(),
    summary: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { reviews };

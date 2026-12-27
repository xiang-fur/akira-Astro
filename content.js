import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Create the Akira blog content collection with optional custom base/pattern.
 *
 * @param {{ base?: string; pattern?: string }} [options]
 */
export function createAkiraBlogCollection(options = {}) {
  const {
    base = './src/content/blog',
    pattern = '**/*.{md,mdx}',
  } = options;

  return defineCollection({
    loader: glob({ pattern, base }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        description: z.string().optional(),
        heroImage: image().optional(),
        tags: z.array(z.string()).optional().default([]),
        featured: z.boolean().optional().default(false),
        draft: z.boolean().optional().default(false),
      }),
  });
}

export const akiraBlogCollection = createAkiraBlogCollection();

export const collections = {
  blog: akiraBlogCollection,
};

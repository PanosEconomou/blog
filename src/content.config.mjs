// Posts: posts/<name>.md, or posts/<name>/index.md with its images in the same folder; either way
// it is published at /<name>. Front matter: title, subtitle (optional), date, cover (optional: an
// image path relative to the post, or "generated"; without it the post's first image is used),
// draft (optional)
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { smart } from './site.mjs';

export const collections = {
  posts: defineCollection({
    loader: glob({ base: './posts', pattern: '**/*.md', generateId: ({ entry }) => entry.replace(/\.md$/i, '').replace(/\/index$/i, '') }),
    schema: z.object({
      title: z.string().transform(smart),
      subtitle: z.string().transform(smart).optional(),
      credit: z.string().optional(),   // the cover's credit: Photo by [Name](url) on [Unsplash](url)
      date: z.coerce.date(),
      cover: z.string().optional(),
      draft: z.boolean().default(false),
    }),
  }),
};

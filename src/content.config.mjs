// Posts: one Markdown file each in posts/ (images next to them). Front matter:
//   title, subtitle (optional), date, cover (optional image path, relative to the post), draft (optional)
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  posts: defineCollection({
    loader: glob({ base: './posts', pattern: '**/*.md' }),
    schema: z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      date: z.coerce.date(),
      cover: z.string().optional(),
      draft: z.boolean().default(false),
    }),
  }),
};

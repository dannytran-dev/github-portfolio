import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(['professional', 'personal']),
      company: z.string().optional(),
      description: z.string(),
      pills: z.array(
        z.object({
          label: z.string(),
          type: z.enum(['language', 'engine', 'company', 'tool', 'platform']),
        }),
      ),
      thumbnail: image().optional(),
      thumbnailGif: z.string().optional(),
      date: z.coerce.date(),
      order: z.number().default(0),
    }),
});

export const collections = { projects };

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    email: z.string().optional(),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    summary: z.string().optional(),
    link: z.string().optional(),
    tags: z.array(z.string()).optional(),
    featured: z.boolean().optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    venue: z.string().optional(),
    summary: z.string().optional(),
    link: z.string().optional(),
  }),
});

const teaching = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/teaching' }),
  schema: z.object({
    title: z.string(),
    term: z.string().optional(),
    institution: z.string().optional(),
    description: z.string().optional(),
  }),
});

const arts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/arts' }),
  schema: z.object({
    title: z.string(),
    image: z.string().optional(),
    medium: z.string().optional(),
    year: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = { pages, research, writing, teaching, arts };

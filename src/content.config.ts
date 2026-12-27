import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    type: z.string(),
    status: z.string(),
    stack: z.array(z.string()),
    order: z.number(),
    draft: z.boolean().default(true),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tools: z.array(z.string()),
    order: z.number(),
    draft: z.boolean().default(true),
    references: z.array(z.object({ title: z.string(), url: z.url({ protocol: /^https$/ }) })).default([]),
  }),
});

export const collections = { projects, work };

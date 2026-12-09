import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project in src/content/software/.
// The Markdown body is the project description; everything else is front matter.
const software = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/software' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      eyebrow: z.string(), // small label above the title
      tagline: z.string(), // the big one-line statement
      order: z.number(), // display order on the page
      image: image().optional(), // path relative to the .md file
      imageAlt: z.string().optional(),
      imageStyle: z.enum(['figure', 'logo']).default('figure'),
      prompts: z.array(z.string()).optional(), // shown in a terminal panel instead of an image
      stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
    }),
});

export const collections = { software };

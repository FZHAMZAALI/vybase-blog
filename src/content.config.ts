import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['Launch', 'News', 'Feature', 'Engineering', 'Guides']),
    author: z.string().default('Hamza Ali'),
    authorRole: z.string().default('Founder & CEO at Zyvraon Terminals Pvt Ltd'),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    faq: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        }),
      )
      .optional(),
  }),
});

const changelog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/changelog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    types: z.array(z.enum(['New', 'Improved', 'Beta', 'Breaking', 'Security'])).min(1),
    areas: z
      .array(z.enum(['Database', 'Auth', 'Storage', 'MCP', 'CLI', 'SDKs', 'Console']))
      .min(1),
    whatsNew: z.string(),
    whyItMatters: z.string(),
    docsUrl: z.string().url(),
    usage: z.string().optional(),
    usageLang: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles, changelog };

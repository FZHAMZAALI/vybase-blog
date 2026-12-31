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
    authorRole: z.string().default('Founder & CEO at Vybase Platforms'),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    /** The article in three or four sentences: shown at its top, and in llms-full.txt. */
    points: z.array(z.string()).max(5).default([]),
    /** Questions people really ask. Shown at the end and marked up as FAQPage. */
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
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
      .array(z.enum(['Database', 'Auth', 'Storage', 'MCP', 'CLI', 'SDKs', 'Console', 'Payments', 'Hosting']))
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

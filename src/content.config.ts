import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Longer posts. `teaser` is the one line on the home page; `summary` is the paragraph on /blogs.
const blogs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blogs" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    teaser: z.string(),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

// Short write-ups. `when` is what the date column shows ("2026.10", "Cornell");
// `sort` orders them. A cover image is optional: without one the card draws a stat or the summary.
const fragments = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/fragments" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      when: z.string(),
      sort: z.coerce.date(),
      summary: z.string(),
      cover: image().optional(),
      stat: z.array(z.object({ k: z.string(), v: z.string() })).optional(),
      repo: z.string().url().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blogs, fragments };

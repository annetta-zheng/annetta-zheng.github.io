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
    // The same post on Substack; shows the "Discuss on Substack" link. Fine to add by hand.
    substack: z.string().url().optional(),
    // Written by `npm run sync` only: the file came from Substack, so `sync -- --force` may rewrite it.
    source: z.enum(["substack"]).optional(),
    // Optional paid source pack. `url` is the checkout link (Lemon Squeezy, Gumroad, Polar, Stripe).
    // The files themselves live on the seller platform, never in this repo.
    unlock: z
      .object({
        price: z.string(),
        url: z.string().url(),
        // What the files are, in one sentence. Shown under the card's title.
        about: z.string().default("The files behind this post."),
        includes: z.array(z.string()).default([]),
        // One sentence on what the data is (e.g. simulated vs live). Shown in the terms line.
        note: z.string().optional(),
        // While true, the card says the files are not on sale yet and links to /blogs/<slug>/preparing/
        // instead of checkout.
        preparing: z.boolean().default(false),
      })
      .optional(),
  }).refine((d) => !d.source || d.substack, { path: ["substack"], message: "a synced post needs its Substack URL" }),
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

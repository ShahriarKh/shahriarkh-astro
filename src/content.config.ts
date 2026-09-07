import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const notes = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/notes",
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    image: z.string().optional(),
    tags: z.array(z.string()).optional(),
    summary: z.string().optional(),
    order: z.number(),
    // draft: z.boolean().default(false),
  }),
});

export const collections = { notes };

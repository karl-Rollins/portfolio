import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      stack: z.array(z.string()),
      repo: z.url(),
      live: z.url().optional(),
      docs: z.url().optional(),
      image: image().optional(),
    }),
});

const achievements = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/achievements" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      issuer: z.string(),
      date: z.coerce.date(),
      link: z.url().optional(),
      image: image().optional(),
      pdf: z.string().optional(),
    }),
});

export const collections = { projects, achievements };

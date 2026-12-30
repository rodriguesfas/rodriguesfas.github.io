import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const engineering = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/engineering" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    period: z.string(),
    role: z.string(),
    status: z.enum(["production", "published", "completed", "in-progress"]),
    domain: z.string(),
    lang: z.enum(["pt", "en"]).default("pt"),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    stack: z.array(z.string()),
    problem: z.string(),
    outcome: z.string(),
    repoUrl: z.string().optional(),
    liveUrl: z.string().optional(),
    paperUrl: z.string().optional(),
    archNodes: z
      .array(z.object({ title: z.string(), detail: z.string() }))
      .optional(),
  }),
});

const lab = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/lab" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    area: z.string(),
    stage: z.enum(["interest", "experiment", "in-progress", "completed"]),
    period: z.string(),
    stack: z.array(z.string()),
    repoUrl: z.string().optional(),
    paperUrl: z.string().optional(),
    order: z.number().default(99),
  }),
});

const garden = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/garden" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    category: z.string(),
    section: z.enum(["technical", "personal"]).default("technical"),
    maturity: z.enum(["seed", "growing", "evergreen"]).default("growing"),
    tags: z.array(z.string()).default([]),
    originalPath: z.string().optional(),
  }),
});

const teaching = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/teaching" }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    institution: z.string().default("UniFAP"),
    program: z.string().default("ADS / Sistemas de Informação"),
    order: z.number().default(99),
    tags: z.array(z.string()).default([]),
  }),
});

const talks = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/talks" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    location: z.string().optional(),
    tags: z.array(z.string()).default([]),
    summary: z.string().optional(),
  }),
});

const pesquisa = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pesquisa" }),
  schema: z.object({
    title: z.string(),
    sidebarLabel: z.string().optional(),
    order: z.number().default(99),
    group: z.string().default("Diário"),
  }),
});

export const collections = {
  engineering,
  lab,
  garden,
  teaching,
  talks,
  pesquisa,
};

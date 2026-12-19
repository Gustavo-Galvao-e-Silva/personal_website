import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Entries live in en/ and pt/ folders; the id is "<lang>/<slug>".
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/[^_]*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    binomial: z.string(), // playful, invented Latin name
    animal: z.string(), // common name of the animal, shown in the plate caption
    // Drawn plate; optional when the project has its own icon/logo. Missing → the "not yet sighted" plate.
    illustration: z.enum(['tamarin', 'sagui', 'chimp', 'langur']).optional(),
    // Optional brand marks: shown instead of the drawn plate when present.
    icon: image().optional(), // square-ish mark for cards and the troop strip
    logo: image().optional(), // full logo for the project page header
    iconDark: image().optional(), // light-coloured versions, shown in Chuva (dark)
    logoDark: image().optional(),
    summary: z.string(),
    status: z.enum(['active', 'shipped', 'dormant']),
    habitat: z.array(z.string()), // the stack
    range: z.string().optional(), // only real numbers, never placeholders
    firstCommit: z.coerce.date().optional(),
    date: z.coerce.date(), // last notable sighting (release, launch); used in "Recently observed"
    links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
    order: z.number().default(0),
  }),
});

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/[^_]*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    project: z.string().optional(), // slug of a related project
    translation: z.string().optional(), // slug of the same note in the other language
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, notes };

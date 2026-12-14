import { defineCollection, z } from "astro:content";

// Fallback icon so a class added in the CMS without an icon never breaks the page.
export const DEFAULT_CLASS_ICON = "/img/icons/default.svg";

// Empty CMS fields may arrive as "", null, or be missing — treat them all as "not set".
const optionalText = z
  .string()
  .nullish()
  .transform((v) => (v && v.trim() ? v.trim() : null));

// Classes are edited by Cathy in Sveltia CMS (/admin). One YAML file per class.
const classes = defineCollection({
  type: "data",
  schema: z.object({
    name: z.string(),
    when: z.string(),
    open: z.boolean().nullish().transform((v) => v ?? false),
    full: z.boolean().nullish().transform((v) => v ?? false),
    sponsor: optionalText,
    description: z.string(),
    icon: optionalText.transform((v) => v ?? DEFAULT_CLASS_ICON),
    order: z.number().nullish().transform((v) => v ?? 100),
  }),
});

export const collections = { classes };

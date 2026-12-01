import { z } from "zod";

/**
 * Canonical portfolio data contract.
 * Shared by: editor form, API validation, resume parser output, every template.
 * Bump `schemaVersion` + add a migration in `migrations.ts` when the shape changes.
 */

export const LINK_KINDS = [
  "linkedin",
  "github",
  "x",
  "youtube",
  "email",
  "website",
  "other",
] as const;
export type LinkKind = (typeof LINK_KINDS)[number];

export const SECTION_KEYS = [
  "about",
  "skills",
  "github",
  "work",
  "projects",
  "achievements",
  "certifications",
  "education",
  "contact",
] as const;
export type SectionKey = (typeof SECTION_KEYS)[number];

export const DEFAULT_SECTION_ORDER: SectionKey[] = [...SECTION_KEYS];

const SocialLink = z.object({
  kind: z.enum(LINK_KINDS),
  url: z.string(),
  label: z.string().optional(),
  showInNavbar: z.boolean().default(true),
});

const SimpleLink = z.object({
  label: z.string(),
  url: z.string(),
  kind: z.enum(LINK_KINDS).optional(), // picks the icon, if any
});

/** Optional overrides for section headings/intro text. Markdown allowed in `subtitle`. */
const SectionCopy = z.object({
  label: z.string().optional(),
  title: z.string().optional(),
  subtitle: z.string().optional(),
});

export const MagicSchema = z.object({
  schemaVersion: z.literal(1).default(1),

  basics: z.object({
    name: z.string().min(1),
    headline: z.string().default(""), // one-liner under the name
    summary: z.string().default(""), // markdown, "About" section
    location: z.string().optional(),
    avatarUrl: z.string().optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
    siteUrl: z.string().optional(), // canonical public URL, used for SEO
    links: z.array(SocialLink).default([]),
  }),

  skills: z.array(z.string()).default([]),

  work: z
    .array(
      z.object({
        org: z.string(),
        role: z.string(),
        url: z.string().optional(),
        location: z.string().optional(),
        logoUrl: z.string().optional(),
        start: z.string().default(""),
        end: z.string().optional(), // undefined → "Present"
        description: z.string().optional(),
      }),
    )
    .default([]),

  education: z
    .array(
      z.object({
        school: z.string(),
        degree: z.string(),
        url: z.string().optional(),
        logoUrl: z.string().optional(),
        start: z.string().optional(),
        end: z.string().optional(),
      }),
    )
    .default([]),

  projects: z
    .array(
      z.object({
        title: z.string(),
        description: z.string().default(""), // markdown
        dates: z.string().optional(),
        url: z.string().optional(),
        tags: z.array(z.string()).default([]),
        imageUrl: z.string().optional(),
        videoUrl: z.string().optional(),
        links: z.array(SimpleLink).default([]),
      }),
    )
    .default([]),

  /** Awards, competitions, hackathons, publications — anything timeline-shaped. */
  achievements: z
    .array(
      z.object({
        title: z.string(),
        date: z.string().optional(),
        location: z.string().optional(),
        description: z.string().optional(),
        imageUrl: z.string().optional(),
        links: z.array(SimpleLink).default([]),
      }),
    )
    .default([]),

  certifications: z
    .array(
      z.object({
        name: z.string(),
        issuer: z.string().optional(),
        date: z.string().optional(),
        url: z.string().optional(),
        logoUrl: z.string().optional(),
      }),
    )
    .default([]),

  extras: z
    .object({
      githubUsername: z.string().optional(), // shows contribution calendar when set
    })
    .default({}),

  copy: z
    .object({
      projects: SectionCopy.optional(),
      achievements: SectionCopy.optional(), // `{count}` in subtitle → number of achievements
      contact: SectionCopy.optional(),
    })
    .default({}),

  sectionOrder: z.array(z.enum(SECTION_KEYS)).default(DEFAULT_SECTION_ORDER),
  hiddenSections: z.array(z.enum(SECTION_KEYS)).default([]),
});

/** Fully-parsed data (defaults applied). What templates receive. */
export type MagicData = z.infer<typeof MagicSchema>;
/** What you can store / what the parser may emit (defaults optional). */
export type MagicInput = z.input<typeof MagicSchema>;

export function parseMagicData(input: unknown) {
  return MagicSchema.safeParse(input);
}

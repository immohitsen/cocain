import type {
  PortfolioData,
  SocialPlatform,
  Extra,
} from "@/lib/schema";
import type { LinkKind, MagicData, SectionKey } from "./schema";

/**
 * Adapter: canonical storage shape (lib/schema.ts) -> the magic template's
 * internal view model.
 *
 * lib/schema.ts stays the single source of truth. Nothing here is ever stored;
 * MagicData exists only for the duration of a render, so the template can keep
 * the shape its components were written against without a second storage
 * contract to migrate.
 */

/** No instagram / behance / dribbble kind exists in the template, so those fall back. */
const PLATFORM_TO_KIND: Record<SocialPlatform, LinkKind> = {
  linkedin: "linkedin",
  github: "github",
  twitter: "x",
  website: "website",
  instagram: "website",
  behance: "website",
  dribbble: "website",
  other: "website",
};

/** lib section keys -> the template's. "extras" splits in two. */
const SECTION_MAP: Record<string, SectionKey[]> = {
  experience: ["work"],
  projects: ["projects"],
  education: ["education"],
  skills: ["skills"],
  extras: ["achievements", "certifications"],
};

const CERTIFICATION_TYPES = new Set(["certification"]);

function githubUsernameFrom(url: string | undefined): string | undefined {
  if (!url) return undefined;
  const m = url.match(/github\.com\/([^/?#]+)/i);
  const user = m?.[1]?.trim();
  return user && user !== "orgs" ? user : undefined;
}

function toAchievement(x: Extra) {
  return {
    title: x.title,
    date: x.date || undefined,
    location: x.location || x.subtitle || undefined,
    description: x.description || undefined,
    imageUrl: x.imageUrl || undefined,
    links: x.link ? [{ label: "Source", url: x.link }] : [],
  };
}

function toCertification(x: Extra) {
  return {
    name: x.title,
    issuer: x.subtitle || undefined,
    date: x.date || undefined,
    url: x.link || undefined,
    logoUrl: x.imageUrl || undefined,
  };
}

export interface ToMagicOptions {
  /** Canonical public URL of this portfolio, used for SEO metadata. */
  siteUrl?: string;
}

export function toMagicData(p: PortfolioData, opts: ToMagicOptions = {}): MagicData {
  const { profile, experience, education, projects, skills, extras, settings } = p;

  const links = profile.socials
    .filter((s) => s.url)
    .map((s) => ({
      kind: PLATFORM_TO_KIND[s.platform] ?? "website",
      url: s.url,
      showInNavbar: true,
    }));

  const githubUsername = githubUsernameFrom(
    profile.socials.find((s) => s.platform === "github")?.url
  );

  const achievements = extras.filter((x) => !CERTIFICATION_TYPES.has(x.type)).map(toAchievement);
  const certifications = extras.filter((x) => CERTIFICATION_TYPES.has(x.type)).map(toCertification);

  // Section order: "about" opens, "contact" closes, the rest follow the stored
  // order. "github" only earns a slot when there is a username to render.
  const hidden = new Set(settings.hiddenSections || []);
  const storedOrder = settings.sectionOrder?.length
    ? settings.sectionOrder
    : ["experience", "projects", "education", "skills", "extras"];

  const mapped: SectionKey[] = [];
  for (const key of storedOrder) {
    for (const k of SECTION_MAP[key] ?? []) {
      if (!mapped.includes(k)) mapped.push(k);
    }
  }
  const sectionOrder: SectionKey[] = ["about", ...mapped, "contact"];
  if (githubUsername) {
    const at = sectionOrder.indexOf("skills");
    sectionOrder.splice(at === -1 ? 1 : at + 1, 0, "github");
  }

  const hiddenSections: SectionKey[] = [];
  for (const key of hidden) {
    for (const k of SECTION_MAP[key] ?? []) hiddenSections.push(k);
  }

  return {
    schemaVersion: 1,

    basics: {
      name: profile.fullName,
      headline: profile.headline || "",
      summary: profile.bio || "",
      location: profile.location || undefined,
      avatarUrl: profile.avatarUrl || undefined,
      email: profile.email || undefined,
      siteUrl: opts.siteUrl,
      links,
    },

    skills: skills.map((s) => s.name).filter(Boolean),

    work: experience.map((e) => ({
      org: e.company,
      role: e.role,
      logoUrl: e.logoUrl || undefined,
      start: e.start || "",
      end: e.end || undefined,
      description:
        [e.description, ...(e.highlights || [])].filter(Boolean).join(" ") || undefined,
    })),

    education: education.map((ed) => ({
      school: ed.school,
      degree: [ed.degree, ed.field].filter(Boolean).join(", "),
      logoUrl: ed.logoUrl || undefined,
      start: ed.start || undefined,
      end: ed.end || undefined,
    })),

    projects: projects.map((pr) => ({
      title: pr.title,
      description: pr.summary || "",
      dates: pr.dates || undefined,
      url: pr.link || undefined,
      tags: pr.tags || [],
      imageUrl: pr.imageUrl || undefined,
      videoUrl: pr.videoUrl || undefined,
      links: [],
    })),

    achievements,
    certifications,

    extras: githubUsername ? { githubUsername } : {},
    copy: {},

    sectionOrder,
    hiddenSections,
  };
}

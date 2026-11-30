import { z } from "zod";
import { isReservedSlug, SLUG_REGEX } from "./reserved-slugs";

/**
 * Social media platforms supported by Cocain
 */
export const SocialPlatformEnum = z.enum([
  "linkedin",
  "github",
  "twitter",
  "instagram",
  "behance",
  "dribbble",
  "website",
  "other",
]);
export type SocialPlatform = z.infer<typeof SocialPlatformEnum>;

export const SocialLinkSchema = z.object({
  platform: SocialPlatformEnum,
  url: z.string().url("Please enter a valid URL").or(z.literal("")),
});
export type SocialLink = z.infer<typeof SocialLinkSchema>;

/**
 * User personal profile details
 */
export const ProfileSchema = z.object({
  fullName: z.string().min(1, "Name is required"),
  headline: z.string().min(1, "Headline is required"),
  bio: z.string().min(1, "Bio is required"),
  location: z.string().optional().default(""),
  email: z.string().email("Please enter a valid email address").optional().or(z.literal("")),
  avatarUrl: z.string().url("Please enter a valid image URL").optional().or(z.literal("")),
  socials: z.array(SocialLinkSchema).default([]),
});
export type Profile = z.infer<typeof ProfileSchema>;

/**
 * Professional work experience entry
 */
export const ExperienceSchema = z.object({
  id: z.string(),
  role: z.string().min(1, "Role is required"),
  company: z.string().min(1, "Company is required"),
  start: z.string().min(1, "Start date is required"),
  end: z.string().nullable().optional(),
  description: z.string().default(""),
  highlights: z.array(z.string()).default([]),
});
export type Experience = z.infer<typeof ExperienceSchema>;

/**
 * Education history entry
 */
export const EducationSchema = z.object({
  id: z.string(),
  school: z.string().min(1, "School is required"),
  degree: z.string().min(1, "Degree is required"),
  field: z.string().optional().default(""),
  start: z.string().min(1, "Start date is required"),
  end: z.string().nullable().optional(),
  notes: z.string().optional().default(""),
});
export type Education = z.infer<typeof EducationSchema>;

/**
 * Project / Portfolio piece
 */
export const ProjectSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Project title is required"),
  summary: z.string().min(1, "Summary is required"),
  role: z.string().optional().default(""),
  link: z.string().url("Please enter a valid project link").optional().or(z.literal("")),
  imageUrl: z.string().url("Please enter a valid image URL").optional().or(z.literal("")),
  tags: z.array(z.string()).default([]),
});
export type Project = z.infer<typeof ProjectSchema>;

/**
 * Skills and areas of expertise
 */
export const SkillSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Skill name is required"),
  group: z.string().optional().default(""),
});
export type Skill = z.infer<typeof SkillSchema>;

/**
 * Extras / Accreditations / Awards
 */
export const ExtraTypeEnum = z.enum([
  "certification",
  "award",
  "volunteering",
  "publication",
]);
export type ExtraType = z.infer<typeof ExtraTypeEnum>;

export const ExtraSchema = z.object({
  id: z.string(),
  type: ExtraTypeEnum,
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().optional().default(""),
  date: z.string().optional().default(""),
  link: z.string().url("Please enter a valid link").optional().or(z.literal("")),
});
export type Extra = z.infer<typeof ExtraSchema>;

export const TemplateIdEnum = z.enum(["quiet", "bento", "timeline"]);
export type TemplateId = z.infer<typeof TemplateIdEnum>;

/**
 * Portfolio presentation settings
 */
export const SettingsSchema = z.object({
  template: TemplateIdEnum.default("quiet"),
  accentColor: z.string().default("#D97706"), // warm amber accent
  fontPair: z.enum(["editorial", "modern", "mono"]).default("editorial"),
  sectionOrder: z.array(z.string()).default([
    "experience",
    "projects",
    "education",
    "skills",
    "extras",
  ]),
  hiddenSections: z.array(z.string()).default([]),
});
export type Settings = z.infer<typeof SettingsSchema>;

/**
 * Canonical PortfolioData Schema
 */
export const PortfolioDataSchema = z.object({
  profile: ProfileSchema,
  experience: z.array(ExperienceSchema).default([]),
  education: z.array(EducationSchema).default([]),
  projects: z.array(ProjectSchema).default([]),
  skills: z.array(SkillSchema).default([]),
  extras: z.array(ExtraSchema).default([]),
  settings: SettingsSchema.default({
    template: "quiet",
    accentColor: "#D97706",
    fontPair: "editorial",
    sectionOrder: ["experience", "projects", "education", "skills", "extras"],
    hiddenSections: [],
  }),
});
export type PortfolioData = z.infer<typeof PortfolioDataSchema>;

/**
 * Schema for AI Resume parsing output (PortfolioData without settings)
 */
export const ResumeParsedDataSchema = PortfolioDataSchema.omit({ settings: true });
export type ResumeParsedData = z.infer<typeof ResumeParsedDataSchema>;

/**
 * Public portfolio slug validation schema
 */
export const SlugSchema = z
  .string()
  .min(3, "Slug must be at least 3 characters")
  .max(30, "Slug cannot exceed 30 characters")
  .regex(SLUG_REGEX, "Slug can only contain lowercase letters, numbers, and single hyphens")
  .refine(
    (val) => !isReservedSlug(val),
    { message: "This URL handle is reserved by the system" }
  );

/**
 * Default starter portfolio data for previews, templates, and onboarding
 */
export const defaultPortfolioData: PortfolioData = {
  profile: {
    fullName: "Elena Rostova",
    headline: "Product Marketing & Growth Strategist",
    bio: "Specializing in early-stage SaaS go-to-market and positioning. Passionate about turning complex technical capabilities into clear, compelling customer value stories.",
    location: "San Francisco, CA",
    email: "elena@example.com",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    socials: [
      { platform: "linkedin", url: "https://linkedin.com" },
      { platform: "twitter", url: "https://x.com" },
      { platform: "website", url: "https://example.com" },
    ],
  },
  experience: [
    {
      id: "exp-1",
      role: "Lead Product Marketer",
      company: "Aether Labs",
      start: "2023",
      end: null,
      description: "Spearheaded messaging, narrative architecture, and self-serve onboarding funnels for AI developer infrastructure.",
      highlights: [
        "Scaled organic self-serve signups by 180% within 6 months through high-intent landing pages.",
        "Launched 4 major flagship product updates covered in TechCrunch and Hacker News.",
      ],
    },
    {
      id: "exp-2",
      role: "Growth Marketing Manager",
      company: "Novus Commerce",
      start: "2021",
      end: "2023",
      description: "Owned customer lifecycle, product positioning, and paid acquisition across North America and Europe.",
      highlights: [
        "Reduced customer acquisition cost (CAC) by 32% through iterative value-prop testing.",
        "Collaborated with product design to streamline sign-up activation rate from 14% to 26%.",
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      school: "University of Michigan",
      degree: "B.S. in Communication & Business",
      field: "Marketing & Behavioral Economics",
      start: "2017",
      end: "2021",
      notes: "Summa Cum Laude, President of Student Media Association.",
    },
  ],
  projects: [
    {
      id: "proj-1",
      title: "GTM Playbook for Developer Tools",
      summary: "An interactive, open-source guide breaking down successful launches across 50 top developer tool startups.",
      role: "Author & Researcher",
      link: "https://example.com/playbook",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
      tags: ["Strategy", "Content", "Open Source"],
    },
    {
      id: "proj-2",
      title: "Self-Serve Funnel Redesign",
      summary: "Comprehensive teardown and rebuild of the onboarding funnel for Novus, increasing trial activations by 40%.",
      role: "PMM & CRO Lead",
      link: "",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
      tags: ["CRO", "Analytics", "UX"],
    },
  ],
  skills: [
    { id: "sk-1", name: "Product Positioning", group: "Strategy" },
    { id: "sk-2", name: "Customer Research", group: "Strategy" },
    { id: "sk-3", name: "Go-to-Market (GTM)", group: "Growth" },
    { id: "sk-4", name: "Lifecycle & Email Funnels", group: "Growth" },
    { id: "sk-5", name: "Copywriting & Storytelling", group: "Creative" },
    { id: "sk-6", name: "Data & Funnel Analytics", group: "Technical" },
  ],
  extras: [
    {
      id: "ext-1",
      type: "award",
      title: "Product Marketing Alliance Launch of the Year",
      subtitle: "Recognized for the Aether 2.0 multi-channel campaign",
      date: "2024",
      link: "https://example.com/award",
    },
    {
      id: "ext-2",
      type: "certification",
      title: "Reforge Growth Series",
      subtitle: "Advanced cohort certification in Product-Led Acquisition",
      date: "2022",
      link: "",
    },
  ],
  settings: {
    template: "quiet",
    accentColor: "#D97706",
    fontPair: "editorial",
    sectionOrder: ["experience", "projects", "education", "skills", "extras"],
    hiddenSections: [],
  },
};

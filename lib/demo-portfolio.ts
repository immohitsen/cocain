import type { PortfolioData } from "./schema";
import { DEFAULT_TEMPLATE_ID } from "@/components/templates/ids";

/**
 * The one sample used to render marketing previews.
 *
 * Scope is deliberate: this is imported by the landing showcase and the
 * /templates catalogue only, where a preview frame needs *something* to draw.
 * It must never reach a product surface — not the editor's starting state, not
 * a resume-parse fallback, and not /[slug]. Those previously served this kind
 * of content as if it were a real person's published page.
 *
 * Written to read as an obvious specimen: a placeholder name, a sample domain,
 * no photograph of a real human.
 */
export const demoPortfolio: PortfolioData = {
  profile: {
    fullName: "Sample Portfolio",
    headline: "This is how your page will look",
    bio: "Every section below is filled from your own resume. Upload a PDF and this becomes you — same layout, your words, your work.",
    location: "Your city",
    email: "you@example.com",
    avatarUrl: "",
    socials: [
      { platform: "linkedin", url: "https://linkedin.com/in/example" },
      { platform: "github", url: "https://github.com/example" },
    ],
  },

  experience: [
    {
      id: "demo-exp-1",
      role: "Your most recent role",
      company: "Where you worked",
      start: "2023",
      end: null,
      description: "A line about what the job actually involved.",
      highlights: ["Something you shipped, with the number that proves it."],
      logoUrl: "",
    },
    {
      id: "demo-exp-2",
      role: "The role before that",
      company: "An earlier employer",
      start: "2021",
      end: "2023",
      description: "Roles stack in order, newest first.",
      highlights: [],
      logoUrl: "",
    },
  ],

  education: [
    {
      id: "demo-edu-1",
      school: "Your university",
      degree: "Your degree",
      field: "Your field",
      start: "2018",
      end: "2022",
      notes: "",
      logoUrl: "",
    },
  ],

  projects: [
    {
      id: "demo-proj-1",
      title: "A project you are proud of",
      role: "",
      summary: "One or two sentences on what it does and why you built it.",
      link: "",
      imageUrl: "",
      dates: "2024",
      tags: ["Next.js", "TypeScript"],
    },
    {
      id: "demo-proj-2",
      title: "Another piece of work",
      role: "",
      summary: "Projects appear as cards, with a screenshot when you add one.",
      link: "",
      imageUrl: "",
      dates: "2023",
      tags: ["Python", "Postgres"],
    },
  ],

  skills: [
    { id: "demo-s1", name: "Your skills", group: "" },
    { id: "demo-s2", name: "Listed as tags", group: "" },
    { id: "demo-s3", name: "Pulled from your resume", group: "" },
  ],

  extras: [
    {
      id: "demo-x1",
      type: "award",
      title: "An award or competition",
      subtitle: "Where it happened",
      date: "2024",
      link: "",
      location: "",
      description: "",
      imageUrl: "",
    },
  ],

  settings: {
    template: DEFAULT_TEMPLATE_ID,
    theme: "system",
    accentColor: "#D97706",
    fontPair: "editorial",
    sectionOrder: ["experience", "projects", "education", "skills", "extras"],
    hiddenSections: [],
  },
};

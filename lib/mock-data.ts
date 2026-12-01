import { DEFAULT_TEMPLATE_ID } from "@/components/templates/ids";
import { PortfolioData, defaultPortfolioData } from "./schema";

export const elenaPortfolioData: PortfolioData = defaultPortfolioData;

export const marcusPortfolioData: PortfolioData = {
  profile: {
    fullName: "Marcus Chen",
    headline: "Product Designer & Design Systems Lead",
    bio: "Crafting intuitive, scalable digital interfaces for fintech and developer tools. Obsessed with micro-interactions, accessibility, and high-craft component systems.",
    location: "New York, NY",
    email: "marcus.chen@example.com",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    socials: [
      { platform: "dribbble", url: "https://dribbble.com" },
      { platform: "twitter", url: "https://x.com" },
      { platform: "github", url: "https://github.com" },
      { platform: "website", url: "https://example.com" },
    ],
  },
  experience: [
    {
      id: "exp-m1",
      role: "Staff Product Designer",
      company: "Prism Financial",
      start: "2022",
      end: null,
      description: "Spearheaded end-to-end design of the institutional trading terminal and the core web design system.",
      highlights: [
        "Architected Spectra, a multi-brand tokenized design system used across 14 product squads.",
        "Redesigned the portfolio rebalancing flow, cutting checkout latency by 45%.",
      ],
    },
  ],
  education: [
    {
      id: "edu-m1",
      school: "Rhode Island School of Design (RISD)",
      degree: "B.F.A. in Graphic Design",
      field: "Human-Computer Interaction",
      start: "2015",
      end: "2019",
      notes: "Honors Scholar",
    },
  ],
  projects: [
    {
      id: "proj-m1",
      title: "Spectra Design System",
      summary: "A production-grade, accessible design system containing 80+ components with automated Figma-to-code tokens.",
      role: "Lead Systems Architect",
      link: "https://example.com/spectra",
      imageUrl: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
      tags: ["Design Systems", "Figma", "Accessibility"],
    },
  ],
  skills: [
    { id: "sk-m1", name: "Figma & Auto Layout", group: "Design" },
    { id: "sk-m2", name: "Design Tokens & Systems", group: "Architecture" },
  ],
  extras: [
    {
      id: "ext-m1",
      type: "award",
      title: "Figma Community Creator Award",
      subtitle: "Spectra Kit with 40k+ duplications",
      date: "2023",
      link: "",
    },
  ],
  settings: {
    template: DEFAULT_TEMPLATE_ID,
    theme: "system",
    accentColor: "#2563EB",
    fontPair: "modern",
    sectionOrder: ["projects", "experience", "skills", "education", "extras"],
    hiddenSections: [],
  },
};

export const priyaPortfolioData: PortfolioData = {
  profile: {
    fullName: "Priya Sharma",
    headline: "VP of Strategic Finance & Business Operations",
    bio: "Scaling Series A through C technology companies. Expert in capital allocation, strategic planning, unit economics optimization, and board governance.",
    location: "London, UK",
    email: "priya.sharma@example.com",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    socials: [
      { platform: "linkedin", url: "https://linkedin.com" },
      { platform: "twitter", url: "https://x.com" },
    ],
  },
  experience: [
    {
      id: "exp-p1",
      role: "VP of Strategic Finance",
      company: "Kinetix Cloud",
      start: "2023",
      end: null,
      description: "Direct oversight of 12-person FP&A, Treasury, and Business Intelligence department.",
      highlights: [
        "Led $45M Series B fundraising round co-led by Index Ventures.",
        "Refactored pricing tiers, improving net revenue retention (NRR) from 108% to 124%.",
      ],
    },
  ],
  education: [
    {
      id: "edu-p1",
      school: "London School of Economics (LSE)",
      degree: "B.Sc. in Economics & Mathematics",
      field: "Applied Econometrics",
      start: "2015",
      end: "2018",
      notes: "First Class Honours",
    },
  ],
  projects: [
    {
      id: "proj-p1",
      title: "SaaS Valuation & CAC Matrix",
      summary: "Financial model benchmark template used by 400+ startup founders to model runway and burn multiples.",
      role: "Author",
      link: "https://example.com/model",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      tags: ["Financial Modeling", "FP&A"],
    },
  ],
  skills: [
    { id: "sk-p1", name: "Capital Allocation & Runway", group: "Finance" },
  ],
  extras: [
    {
      id: "ext-p1",
      type: "certification",
      title: "CFA Charterholder",
      subtitle: "CFA Institute",
      date: "2021",
      link: "",
    },
  ],
  settings: {
    template: DEFAULT_TEMPLATE_ID,
    theme: "system",
    accentColor: "#059669",
    fontPair: "editorial",
    sectionOrder: ["experience", "education", "projects", "skills", "extras"],
    hiddenSections: [],
  },
};

export interface SamplePortfolio {
  id: string;
  label: string;
  data: PortfolioData;
}

export const samplePortfolios: SamplePortfolio[] = [
  { id: "elena", label: "Elena Rostova (Marketing)", data: elenaPortfolioData },
  { id: "marcus", label: "Marcus Chen (Design)", data: marcusPortfolioData },
  { id: "priya", label: "Priya Sharma (Finance)", data: priyaPortfolioData },
];

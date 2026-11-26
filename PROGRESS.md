# Build Progress: Cocain Portfolio Builder

## Phase Status Summary

- [x] **Phase 1: Foundation**
  - Scaffold Next.js (App Router) + TypeScript (strict) + Tailwind CSS + shadcn tokens
  - Deep obsidian void `#050505` canvas, Electric Orange/Terracotta `#FF4500` accent, Fraunces serif & Inter sans typography, rounded-24px radii, micro-borders (`border-white/[0.08]`)
  - Canonical `PortfolioData` Zod schema and TS types (`lib/schema.ts`, `lib/reserved-slugs.ts`)
  - Supabase migrations, triggers, constraints, RLS policies, and storage setup in `/supabase`
  - Supabase browser, server, middleware, and admin client helpers (`lib/supabase/*`)
  - Environment variables template (`.env.example`)
  - Test suite passing (`pnpm test`, `pnpm typecheck`, `pnpm lint`)

- [x] **Phase 2: Landing Page (YC-Grade Redesign & Polish)**
  - **Centered Optical Hero**: Hero section centered in the viewport with glowing Fraunces typography (`Cocain. / The portfolio agent.`), time ticker, and glowing CTA button.
  - **Hero Differentiator**: Interactive & scroll-driven Resume Morph Demo in its own dedicated section, showing a raw resume morphing into a live portfolio.
  - **How It Works (3 Steps)**: Dark obsidian cards (`#0B0B0B`) with `#FF4500` numerals and subtle inset borders.
  - **Two-Column Parallax Cards**: Electric Orange `#FF4500` card (Emerging Talent) and Obsidian `#0D0D0D` card (Evolving Legacy) with opposite scroll parallax.
  - **Template Showcase**: Dark modular preview stage with tabs for Quiet, Bento, and Timeline layouts.
  - **Pricing (Free / Pro)**: Dark obsidian cards (`#0B0B0B` and `#0E0E0E` with `#FF4500` glow border). Strictly NO testimonials, NO logos, NO user counts.
  - **FAQ**: Dark glass accordion items with glowing toggle states.
  - **Dissolving Centered Footer Watermark**: Massive `COCAIN.` display text (`text-[20vw]`) centered and dissolving into the bottom edge of the page with vertical gradient masking.

- [x] **Phase 3: Templates (Quiet, Bento, Timeline)**
  - **Quiet Template** (`components/templates/QuietTemplate.tsx`): Minimal, editorial, big serif headings, lots of whitespace. Ideal for writers, consultants, marketers.
  - **Bento Template** (`components/templates/BentoTemplate.tsx`): Card grid layout, project-forward, visual highlights. Ideal for designers, PMs, and creative builders.
  - **Timeline Template** (`components/templates/TimelineTemplate.tsx`): Experience-forward, clean chronological career trajectory. Ideal for finance, ops, HR, and fresh grads.
  - **Unified Dispatcher** (`components/templates/TemplateRenderer.tsx`): Dispatches any of the 3 templates from the canonical `PortfolioData` shape.
  - **Preview Route** (`/preview` in `app/preview/page.tsx`): Interactive preview bar with template switcher, mock persona toggle (Marketing, Design, Finance), responsive device viewport toggles (Desktop, Tablet 768px, Mobile 375px), accent color picker, and dynamic section visibility testing.

- [x] **Phase 4: Editor & Live Preview**
  - **Split-Screen Editor** (`app/editor/page.tsx`): Form navigation on the left + instant live preview on the right.
  - **Components**:
    - `ProfileForm.tsx`: Personal details, social links, AI bio rewrites.
    - `ExperienceForm.tsx`: Roles, dates, bullet highlights.
    - `ProjectsForm.tsx`: Project cards, links, tags.
    - `EducationForm.tsx`: Degrees, schools, graduation years.
    - `SkillsForm.tsx`: Tag cloud, skill categorizing.
    - `ExtrasForm.tsx`: Certifications, awards, publications.
    - `SettingsForm.tsx`: Template selector, accent color palette, section ordering & visibility.
    - `EditorHeader.tsx`: Device viewport controls, auto-save status, publish trigger.
    - `PreviewPane.tsx`: Responsive device chrome with live template rendering.
  - **Onboarding Route** (`app/new/page.tsx`): Resume upload dropzone or 4-question guided stepper.
  - **Local Autosave**: Validated `localStorage` draft persistence (`lib/draft-storage.ts`).
  - **Publish Flow**: Modal with reserved-word check and instant live link copy.

- [x] **Phase 5 & 6: Public Dynamic Route & APIs**
  - **Public Portfolio Route** (`app/[slug]/page.tsx`): Serves published portfolios dynamically with SEO OpenGraph tags, reserved slug validation, and floating "Built with Cocain." badge.
  - **AI Text Improvement API** (`app/api/improve-text/route.ts`): Provides 3 professional rewrites with Claude API integration and smart contextual fallbacks.
  - **Resume Parsing API** (`app/api/parse-resume/route.ts`): Accepts PDF/DOCX files ≤ 5MB, extracts structured data into `PortfolioData` shape.
  - **Analytics API** (`app/api/views/route.ts`): Cookie-free, privacy-preserving page view counter.

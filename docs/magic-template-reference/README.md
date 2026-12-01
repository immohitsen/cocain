# Folio — "Magic" portfolio template (data-driven)

This is your original portfolio UI rebuilt as a template for many users. The look is the same; the content comes from a JSON object (`PortfolioData`) instead of the hardcoded `resume.tsx`.

The resume parser, the editor, your API and the public site all use the same schema.

**Tested on** Next.js 16.4, React 19.3, Tailwind v4.3, with Cache Components on (create-next-app defaults). It renders the same as your original site in light and dark mode: same page height, and under 0.2% of pixels differ, which is anti-aliasing.

---

## What's inside

```
src/templates/
  schema.ts                 ← Zod schema = the contract (PortfolioData)
  registry.ts               ← template registry: add new templates here
  magic/
    index.tsx               ← <MagicTemplate data mode /> + magicMetadata() for SEO
    sections.tsx            ← all sections; order and visibility come from data
    theme.css               ← design tokens scoped under .tpl-magic (no leak into your SaaS UI)
    tailwind.css            ← import once from your globals.css
    demo-data.ts            ← your original content, converted to the schema
    components/             ← dock, navbar, cards, blur-fade, markdown, icons…
    ui/                     ← shadcn primitives (local copies, so they never clash with yours)
    fonts/                  ← Inter, self-hosted (no build-time Google Fonts call)
    LICENSE                 ← original template's MIT license (keep it)
public/templates/magic/demo/          ← the 13 images the site uses (logos, avatar, project shots)
public/templates/magic/demo/unused/   ← the other 14 images from your /public (not referenced anywhere)
examples/
  app/[slug]/page.tsx       ← public site route (SEO, caching, 404)
  app/editor/page.tsx       ← minimal editor: form + live preview
  app/editor/preview-pane.tsx
  lib/portfolio-repo.ts     ← DB access stub (swap in Prisma/Drizzle/Supabase)
```

## Changes from your original repo

| Original | Now |
|---|---|
| `DATA` imported directly in page, layout, navbar | Passed in as `data` → one deployment serves every user |
| JSX and icon components stored in data (`<Icons.linkedin/>`) | Serializable `kind: "linkedin"`, turned into an icon at render time |
| Hardcoded `username="immohitsen"`, "I like building things", "ignore soliciting" | `extras.githubUsername`, `copy.*` overrides, neutral defaults |
| Empty sections still render headings; missing LinkedIn crashes Contact | Each section has `isVisible()`; Contact falls back to email or first link |
| Hackathons only | `achievements` (awards, competitions, hackathons) + new `certifications`, which matter more for non-tech students |
| Body styles and navbar in root layout | Moved inside the template; your SaaS keeps its own layout |
| Navbar `fixed` only | `mode="preview"` makes it sticky inside the editor pane |
| `initials: "Dev"` | Derived from the name |
| Dock icon "Home" → `/` (would open your SaaS homepage) | `#hero` |

I also fixed two small bugs: the GitHub calendar and theme toggle used `theme` instead of `resolvedTheme`, which broke them in "system" mode.

---

## Integrate into your SaaS

### 1. Install

```bash
npm i framer-motion next-themes lucide-react @radix-ui/react-avatar @radix-ui/react-separator \
  @radix-ui/react-slot @radix-ui/react-tooltip @radix-ui/react-icons class-variance-authority \
  clsx tailwind-merge react-markdown react-github-calendar zod
npm i -D @tailwindcss/typography tw-animate-css
```

### 2. Copy files

- `src/templates/` → `src/templates/` (uses the `@/*` → `src/*` alias only in `examples/`; the template itself uses relative imports)
- `public/templates/` → `public/templates/`
- `examples/*` → adapt into your `src/app` and `src/lib`

### 3. CSS

In `src/app/globals.css`:

```css
@import "tailwindcss";
@import "../templates/magic/tailwind.css";
```

If you already use shadcn/ui, `tailwind.css` will mostly duplicate what you have. Keep only what's missing (usually the typography plugin).

### 4. Theme provider

Your root layout needs next-themes with class-based dark mode:

```tsx
<html lang="en" suppressHydrationWarning>
  <body>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>{children}</ThemeProvider>
  </body>
</html>
```

### 5. Images from user uploads

Store uploads in R2 or S3 and allow that domain in `next.config.ts`. Project images use `next/image`:

```ts
images: { remotePatterns: [{ protocol: "https", hostname: "assets.yourdomain.com" }] }
```

### 6. Routes

- **Public site:** `app/[slug]/page.tsx` (see example). Data is cached per slug with `"use cache"` + `cacheTag`. When a user publishes, call `updateTag(portfolioTag(slug))` from the server action.
- **Subdomains** (`mohit.folio.app`): rewrite the host to `/[slug]` in `proxy.ts` (formerly middleware).
- **Editor:** render `<PreviewPane draft={formValue} />` next to your form.

---

## Resume → site pipeline

```
upload PDF/DOCX → R2 → job queue → extract text (unpdf / mammoth)
  → LLM with structured output → PortfolioSchema.safeParse() → save as draft
  → user reviews in editor → Publish (snapshot into portfolio_versions, purge cache)
```

Give the LLM the schema directly (Zod v4):

```ts
import { z } from "zod";
import { PortfolioSchema } from "@/templates/schema";
const jsonSchema = z.toJSONSchema(PortfolioSchema, { io: "input" }); // pass as response_format / tool schema
```

Notes for non-tech resumes:
- **No logos or images:** cards fall back to initials automatically. Upload is optional.
- **Weak summaries:** generate `headline` and `summary` in a second LLM step, then let the user edit them.
- **Awards, competitions, NSS/NCC, publications** → `achievements`. **Courses** → `certifications`.
- **No GitHub:** leave `extras.githubUsername` empty and the calendar is hidden.

## Data rules

- **Validate on write** (API) **and on read** (`getPublishedPortfolio`). Old rows or bad parser output can't crash a page.
- **Markdown is safe:** `summary`, project descriptions and section subtitles are rendered as markdown without raw HTML, so users can't inject scripts. Don't add `rehype-raw`.
- **Schema changes:** bump `schemaVersion` and write a `v1 → v2` migration function. Never break stored data.

## Adding another template

1. Create `src/templates/<name>/index.tsx` exporting `({ data, mode }) => JSX`.
2. Add one entry to `registry.ts`.

The schema and the stored data don't change.

## Tailwind v3 (only if your SaaS is on v3)

The template is tested on v4. For v3:
- In `theme.css`, change values like `hsl(0 0% 100%)` to bare triplets `0 0% 100%`, and drop the `--color-*` block.
- In `tailwind.config.ts`, add `./src/templates/**/*.{ts,tsx}` to `content` and add the `tailwindcss-animate` and `@tailwindcss/typography` plugins. Your original repo's config already has the color mapping.

## License

The UI is based on Dillion Verma's portfolio template (MIT). Keep `src/templates/magic/LICENSE` in your repo; it allows commercial use. Inter font: SIL OFL (`fonts/LICENSE-Inter-OFL.txt`).

# Magic template — integration reference

Kept from the original `folio-magic-template/` archive (since deleted) because the
remaining integration phases are based on these files:

- `lib/portfolio-repo.ts`   → basis for the real `lib/portfolio-repo.ts`
- `app/[slug]/page.tsx`     → basis for the public route
- `app/editor/*`            → basis for the editor's live preview pane
- `README.md`               → the template author's integration notes

These are reference copies, not wired into the build. They target Next 16 +
Tailwind v4 + Cache Components; this project is Next 15 + Tailwind v3 with no
cacheComponents, so they need adapting rather than copying verbatim.

The template itself lives in `components/templates/magic/`.

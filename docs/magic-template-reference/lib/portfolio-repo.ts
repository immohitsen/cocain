// Data access stub — replace the bodies with your DB calls (Postgres/Supabase/Prisma/Drizzle).
import { cacheLife, cacheTag } from "next/cache";
import { parsePortfolio, type PortfolioData } from "@/templates/schema";
import { demoData } from "@/templates/magic/demo-data";

export type PublishedPortfolio = { slug: string; templateId: string; data: PortfolioData };

export const portfolioTag = (slug: string) => `portfolio:${slug}`;

/**
 * Cached per slug (Next 16 Cache Components). On publish, in a server action / route handler:
 *   updateTag(portfolioTag(slug))            // server action: read-your-own-writes
 *   revalidateTag(portfolioTag(slug), "max") // route handler / webhook
 * Next 14/15 without cacheComponents: drop the three cache lines below and
 * add `export const revalidate = 3600` to the page instead.
 */
export async function getPublishedPortfolio(slug: string): Promise<PublishedPortfolio | null> {
  "use cache";
  cacheTag(portfolioTag(slug));
  cacheLife("hours");

  // const row = await db.query.portfolios.findFirst({ where: eq(portfolios.slug, slug), with: { publishedVersion: true } })
  const row = slug === "mohit" ? { templateId: "magic", data: demoData as unknown } : null;
  if (!row) return null;

  // Always re-validate on read: old rows / parser output can't crash the page.
  const parsed = parsePortfolio(row.data);
  if (!parsed.success) {
    console.error("Invalid portfolio data", slug, parsed.error.issues);
    return null;
  }
  return { slug, templateId: row.templateId, data: parsed.data };
}

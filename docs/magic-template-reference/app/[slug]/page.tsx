// Public portfolio route: yoursite.com/<slug>  (or <slug>.yoursite.com via middleware/proxy rewrite)
//
// Next 16 + cacheComponents + partialPrefetching (the create-next-app default):
//  - The page does NOT await params at the top; it passes the promise into a <Suspense> child.
//  - Unknown slugs get the app shell instantly, then the rendered portfolio is stored in the ISR cache.
//  - Data is cached per slug in getPublishedPortfolio ("use cache" + cacheTag) → purge on publish.
//
// Next 14/15 (no cacheComponents): you can simply `await params` at the top and
// add `export const revalidate = 3600`.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getPublishedPortfolio } from "@/lib/portfolio-repo";
import { getTemplate } from "@/templates/registry";
import { magicMetadata } from "@/templates/magic";

type Props = { params: Promise<{ slug: string }> };

// Optional: prerender your most-visited portfolios at build time.
export async function generateStaticParams() {
  return [{ slug: "mohit" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const site = await getPublishedPortfolio(slug);
  return site ? magicMetadata(site.data) : {};
}

async function Portfolio({ params }: Props) {
  const { slug } = await params;
  const site = await getPublishedPortfolio(slug);
  if (!site) notFound();

  const { Component } = getTemplate(site.templateId);
  return <Component data={site.data} />;
}

export default function PortfolioPage({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <Portfolio params={params} />
    </Suspense>
  );
}

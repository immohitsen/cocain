import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PortfolioData } from "@/lib/schema";
import { isReservedSlug } from "@/lib/reserved-slugs";
import { samplePortfolios } from "@/lib/mock-data";
import { TemplateRenderer } from "@/components/templates/TemplateRenderer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getPortfolio(slug: string): Promise<PortfolioData | null> {
  const cleanSlug = slug.toLowerCase().trim();

  // 1. Guard against reserved words
  if (isReservedSlug(cleanSlug)) {
    return null;
  }

  // 2. Check mock / sample portfolios first (elena, marcus, priya)
  const sample = samplePortfolios.find((s) => s.id === cleanSlug);
  if (sample) {
    return sample.data;
  }

  // 3. In live environment with Supabase credentials:
  // Query Supabase published portfolios table
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (supabaseUrl && supabaseAnonKey) {
      const { createClient } = await import("@supabase/supabase-js");
      const supabase = createClient(supabaseUrl, supabaseAnonKey);
      const { data, error } = await supabase
        .from("portfolios")
        .select("data")
        .eq("slug", cleanSlug)
        .eq("published", true)
        .maybeSingle();

      if (!error && data?.data) {
        return data.data as PortfolioData;
      }
    }
  } catch {
    // Graceful fallback if database is not reachable
  }

  // Fallback demo for any other valid slug
  return null;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const portfolio = await getPortfolio(slug);

  if (!portfolio) {
    return {
      title: "Portfolio Not Found — Cocain",
      description: "The requested portfolio does not exist or has been unpublished.",
    };
  }

  const { profile } = portfolio;
  const title = `${profile.fullName} — ${profile.headline}`;
  const description = profile.bio || `Personal portfolio of ${profile.fullName}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: profile.avatarUrl ? [{ url: profile.avatarUrl }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: profile.avatarUrl ? [profile.avatarUrl] : [],
    },
  };
}

export default async function PublicPortfolioPage({ params }: PageProps) {
  const { slug } = await params;
  const portfolio = await getPortfolio(slug);

  if (!portfolio) {
    notFound();
  }

  return (
    <div className="min-h-screen relative bg-background text-foreground">
      {/* Template View */}
      <TemplateRenderer data={portfolio} />

      {/* Modern Badge Floating at Bottom */}
      <div className="fixed bottom-4 right-4 z-40">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#080808]/85 backdrop-blur-md border border-white/10 text-[11px] font-mono text-neutral-300 hover:text-white hover:border-white/20 transition-all shadow-lg hover:scale-105"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
          <span>Built with</span>
          <span className="font-serif font-bold text-white">Cocain.</span>
        </Link>
      </div>
    </div>
  );
}

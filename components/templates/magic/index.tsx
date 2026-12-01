import type { Metadata } from "next";
import localFont from "next/font/local";
import type { MagicData } from "./schema";
import { toMagicData } from "./adapter";
import type { TemplateProps } from "../registry";
import type { PortfolioData } from "@/lib/schema";
import { Navbar } from "./components/navbar";
import { cn } from "./lib/utils";
import { Hero, SECTIONS } from "./sections";
import { TooltipProvider } from "./ui/tooltip";

// Self-hosted Inter (variable) — no build-time call to Google Fonts.
const inter = localFont({ src: "./fonts/InterVariable-latin.woff2", weight: "100 900", display: "swap" });

export function MagicTemplate({ data, mode = "public" }: TemplateProps) {
  return <MagicView data={toMagicData(data)} mode={mode} />;
}

/** The template proper, against its own view model. */
function MagicView({ data, mode }: { data: MagicData; mode: "public" | "preview" }) {
  const order = data.sectionOrder.filter((key) => !data.hiddenSections.includes(key));

  return (
    <div
      className={cn(
        "tpl-magic tpl-magic-bg bg-background text-foreground antialiased",
        mode === "public" && "min-h-screen",
        inter.className,
      )}
    >
      <TooltipProvider delayDuration={0}>
        <div className="max-w-5xl mx-auto py-12 sm:py-24 px-6">
          <main className="flex flex-col min-h-[100dvh] space-y-10">
            <Hero data={data} />
            {order.map((key) => {
              const section = SECTIONS[key];
              return section.isVisible(data) ? <section.Component key={key} data={data} /> : null;
            })}
          </main>
          <Navbar links={data.basics.links} email={data.basics.email} mode={mode} />
        </div>
      </TooltipProvider>
    </div>
  );
}

/** Per-user SEO. Use from `generateMetadata` in the public route. */
export function magicMetadata(portfolio: PortfolioData, url?: string): Metadata {
  const data = toMagicData(portfolio, { siteUrl: url });
  const name = data.basics.name;
  const description = data.basics.headline || data.basics.summary.slice(0, 160);
  const siteUrl = url ?? data.basics.siteUrl;
  return {
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
    title: { default: name, template: `%s | ${name}` },
    description,
    openGraph: { title: name, description, url: siteUrl, siteName: name, locale: "en_US", type: "website" },
    twitter: { title: name, card: "summary_large_image" },
    robots: { index: true, follow: true },
  };
}

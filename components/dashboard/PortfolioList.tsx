import Link from "next/link";
import { ExternalLink, PencilLine, Globe, FileText, Plus, ArrowUpRight } from "lucide-react";
import { PortfolioActions } from "./PortfolioActions";
import { Avatar } from "./Avatar";
import { TemplateRenderer } from "@/components/templates/TemplateRenderer";
import type { PortfolioData } from "@/lib/schema";

export interface PortfolioRow {
  id: string;
  slug: string;
  published: boolean;
  updatedAt: string;
  fullName: string;
  headline: string;
  avatarUrl?: string;
  /** Used to render the card's live thumbnail. */
  data?: PortfolioData;
}

function when(iso: string) {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const mins = Math.round((Date.now() - then) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

/**
 * A scaled-down render of the real template, not a screenshot.
 *
 * It can never go stale against what the page actually looks like, and it costs
 * no storage or background job. `tpl-force-light` keeps it light even when the
 * dashboard is in dark mode — the thumbnail shows the published page, not the
 * chrome around it. The template's dock is hidden: it is sticky, so inside a
 * short clipped box it parks itself across the middle of the image.
 */
function Thumbnail({ data }: { data?: PortfolioData }) {
  if (!data) {
    return <div className="h-full w-full bg-muted" />;
  }
  return (
    <div className="tpl-force-light pointer-events-none h-full w-full select-none overflow-hidden bg-white [&_nav]:hidden">
      {/* Scaled so the 1280px design width fills the card: ~0.39 in the
          two-column layout, more when the grid collapses to one. */}
      <div
        aria-hidden="true"
        className="w-[1280px] origin-top-left scale-[0.30] sm:scale-[0.52] lg:scale-[0.395]"
      >
        <TemplateRenderer data={data} mode="preview" />
      </div>
    </div>
  );
}

export function PortfolioList({ rows }: { rows: PortfolioRow[] }) {
  if (rows.length === 0) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-dashed border-border bg-muted/30 px-6 py-16 text-center">
        <div className="pointer-events-none absolute left-1/2 top-0 h-32 w-72 -translate-x-1/2 rounded-full bg-[#FF4500]/10 blur-3xl" />
        <div className="relative">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <FileText className="h-5 w-5" />
          </div>
          <h2 className="font-ui text-lg font-semibold tracking-tight text-foreground">
            No portfolios yet
          </h2>
          <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">
            Upload a resume and we will turn it into a live site you can share.
          </p>
          <Link
            href="/new"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF4500] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF5514]"
          >
            <Plus className="h-4 w-4" />
            Create your first portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {rows.map((p) => (
        <li
          key={p.id}
          className="group relative overflow-hidden rounded-2xl border border-border bg-muted/20 transition-all hover:border-foreground/25 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
        >
          {/* Live thumbnail */}
          <div className="relative h-[168px] overflow-hidden border-b border-border bg-white">
            <Thumbnail data={p.data} />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/10 to-transparent" />

            <span
              className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-ui-mono uppercase tracking-wider backdrop-blur ${
                p.published
                  ? "bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/30"
                  : "bg-black/10 text-neutral-700 ring-1 ring-black/10"
              }`}
            >
              {p.published && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
              {p.published ? "Live" : "Draft"}
            </span>

            {p.published && (
              <Link
                href={`/${p.slug}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open /${p.slug}`}
                className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/35 group-hover:opacity-100"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-black shadow-lg">
                  Open page
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            )}
          </div>

          {/* Meta */}
          <div className="flex items-start gap-3 p-4">
            <Avatar src={p.avatarUrl} name={p.fullName || p.slug} size={38} className="mt-0.5" />

            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="truncate font-ui text-sm font-semibold text-foreground">
                {p.fullName || "Untitled"}
              </p>
              {p.headline && (
                <p className="truncate text-xs text-muted-foreground">{p.headline}</p>
              )}
              <p className="truncate font-ui-mono text-[11px] text-muted-foreground">
                /{p.slug} · updated {when(p.updatedAt)}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <Link
                href={`/editor?slug=${encodeURIComponent(p.slug)}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
              >
                <PencilLine className="h-3.5 w-3.5" />
                Edit
              </Link>
              <PortfolioActions id={p.id} slug={p.slug} published={p.published} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

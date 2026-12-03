import Link from "next/link";
import { PortfolioActions } from "./PortfolioActions";
import { Avatar } from "./Avatar";
import { ExternalLink, PencilLine, Globe, FileText, Plus } from "lucide-react";

export interface PortfolioRow {
  id: string;
  slug: string;
  published: boolean;
  updatedAt: string;
  fullName: string;
  headline: string;
  avatarUrl?: string;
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

export function PortfolioList({ rows }: { rows: PortfolioRow[] }) {
  if (rows.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-muted/30 px-6 py-14 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <FileText className="h-5 w-5" />
        </div>
        <h2 className="font-ui text-lg font-semibold tracking-tight text-foreground">No portfolios yet</h2>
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
    );
  }

  return (
    <ul className="space-y-2.5">
      {rows.map((p) => (
        <li
          key={p.id}
          className="group rounded-2xl border border-border bg-muted/30 p-5 transition-colors hover:border-foreground/25 hover:bg-muted/60"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3.5">
              <Avatar src={p.avatarUrl} name={p.fullName || p.slug} size={44} className="mt-0.5" />
              <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-ui-mono text-sm font-medium text-foreground">/{p.slug}</span>
                {p.published ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-ui-mono uppercase tracking-wider text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live
                  </span>
                ) : (
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-ui-mono uppercase tracking-wider text-muted-foreground">
                    Draft
                  </span>
                )}
              </div>
              <p className="truncate text-sm text-foreground/80">
                {p.fullName || "Untitled"}
                {p.headline && <span className="text-muted-foreground"> — {p.headline}</span>}
              </p>
              <p className="font-ui-mono text-[11px] tabular-nums text-muted-foreground">
                Updated {when(p.updatedAt)}
              </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {/* The slug is what tells the editor which portfolio to open.
                  Without it every row opened whatever happened to be in this
                  browser's local draft. */}
              <Link
                href={`/editor?slug=${encodeURIComponent(p.slug)}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-4 py-2 text-xs font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
              >
                <PencilLine className="h-3.5 w-3.5" />
                Edit
              </Link>
              {p.published && (
                <Link
                  href={`/${p.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-4 py-2 text-xs font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
                >
                  <Globe className="h-3.5 w-3.5" />
                  View
                  <ExternalLink className="h-3 w-3 text-muted-foreground" />
                </Link>
              )}
              <PortfolioActions id={p.id} slug={p.slug} published={p.published} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

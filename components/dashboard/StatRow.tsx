import { FileText, Globe2, Eye, TrendingUp } from "lucide-react";

/**
 * Three figures the owner actually acts on. Every one is counted from their own
 * rows — nothing is estimated, and nothing is shown that we cannot source.
 */
export function StatRow({
  total,
  live,
  views,
  views30d,
}: {
  total: number;
  live: number;
  views: number;
  views30d: number;
}) {
  const stats = [
    {
      label: "Portfolios",
      value: total,
      Icon: FileText,
      note: total === 0 ? "none yet" : `${total - live} in draft`,
    },
    {
      label: "Live",
      value: live,
      Icon: Globe2,
      note: live === 0 ? "nothing published" : live === 1 ? "1 public page" : `${live} public pages`,
      accent: live > 0,
    },
    {
      label: "Views",
      value: views,
      Icon: Eye,
      note: views30d > 0 ? `${views30d.toLocaleString()} in 30 days` : "all time",
    },
  ];

  return (
    <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {stats.map(({ label, value, Icon, note, accent }) => (
        <div
          key={label}
          className="relative overflow-hidden rounded-2xl border border-border bg-muted/30 p-4 transition-colors hover:border-foreground/20"
        >
          {accent && (
            <span className="absolute right-4 top-4 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
          )}

          <div className="flex items-center gap-2 text-muted-foreground">
            <Icon className="h-3.5 w-3.5" />
            <dt className="text-[11px] font-medium uppercase tracking-wider">{label}</dt>
          </div>

          <dd className="mt-2 font-ui text-3xl font-semibold tabular-nums tracking-tight">
            {value.toLocaleString()}
          </dd>
          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
            {label === "Views" && views30d > 0 && <TrendingUp className="h-3 w-3" />}
            {note}
          </p>
        </div>
      ))}
    </dl>
  );
}

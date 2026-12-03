import type { Metadata } from "next";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { resolveAvatarUrl, resolveDisplayName } from "@/lib/user-profile";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { StatRow } from "@/components/dashboard/StatRow";
import { PortfolioList, type PortfolioRow } from "@/components/dashboard/PortfolioList";
import type { PortfolioData } from "@/lib/schema";

export const metadata: Metadata = { title: "Dashboard — Cocain" };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await requireUser("/dashboard");
  const supabase = await createClient();

  // RLS scopes both of these to the signed-in owner; no service-role client here.
  const [{ data: portfolios, error }, { data: profile }] = await Promise.all([
    supabase
      .from("portfolios")
      .select("id, slug, published, created_at, updated_at, data")
      .order("updated_at", { ascending: false }),
    supabase.from("profiles").select("avatar_url, full_name").eq("id", user.id).maybeSingle(),
  ]);

  const rows: PortfolioRow[] = (portfolios ?? []).map((r) => {
    const data = r.data as PortfolioData;
    const p = data?.profile;
    return {
      id: r.id as string,
      slug: r.slug as string,
      published: Boolean(r.published),
      updatedAt: r.updated_at as string,
      fullName: p?.fullName || "",
      headline: p?.headline || "",
      avatarUrl: p?.avatarUrl || "",
      data,
    };
  });

  // Views are counted per portfolio; one query covers the lot.
  const ids = rows.map((r) => r.id);
  let views = 0;
  let views30d = 0;
  if (ids.length) {
    const since = new Date(Date.now() - 30 * 864e5).toISOString();
    const [{ count: total }, { count: recent }] = await Promise.all([
      supabase.from("page_views").select("id", { count: "exact", head: true }).in("portfolio_id", ids),
      supabase
        .from("page_views")
        .select("id", { count: "exact", head: true })
        .in("portfolio_id", ids)
        .gte("created_at", since),
    ]);
    views = total ?? 0;
    views30d = recent ?? 0;
  }

  return (
    <DashboardShell
      email={user.email ?? ""}
      avatarUrl={resolveAvatarUrl(user, profile?.avatar_url)}
      name={resolveDisplayName(user, profile?.full_name)}
    >
      <StatRow
        total={rows.length}
        live={rows.filter((r) => r.published).length}
        views={views}
        views30d={views30d}
      />

      {error ? (
        <div className="rounded-2xl border border-red-500/25 bg-red-500/10 p-4 text-sm text-red-400">
          Could not load your portfolios: {error.message}
        </div>
      ) : (
        <PortfolioList rows={rows} />
      )}
    </DashboardShell>
  );
}

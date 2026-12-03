import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PortfolioList, type PortfolioRow } from "@/components/dashboard/PortfolioList";

export const metadata: Metadata = { title: "Dashboard — Cocain" };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await requireUser("/dashboard");
  const supabase = await createClient();

  // RLS scopes this to the signed-in owner; no service-role client here.
  const { data, error } = await supabase
    .from("portfolios")
    .select("id, slug, published, created_at, updated_at, data")
    .order("updated_at", { ascending: false });

  const rows: PortfolioRow[] = (data ?? []).map((r) => ({
    id: r.id as string,
    slug: r.slug as string,
    published: Boolean(r.published),
    updatedAt: r.updated_at as string,
    fullName: ((r.data as Record<string, any>)?.profile?.fullName as string) || "",
    headline: ((r.data as Record<string, any>)?.profile?.headline as string) || "",
  }));

  return (
    <DashboardShell email={user.email ?? ""}>
      {error ? (
        <div className="rounded-2xl border border-red-500/25 bg-red-500/10 p-4 text-sm text-red-300">
          Could not load your portfolios: {error.message}
        </div>
      ) : (
        <PortfolioList rows={rows} />
      )}
    </DashboardShell>
  );
}

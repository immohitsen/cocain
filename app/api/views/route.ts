import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

/**
 * Public view counter.
 *
 * Stays unauthenticated on purpose: the people it counts are anonymous
 * visitors to a published page. That makes two things matter.
 *
 * 1. It uses the ANON key, not the service role. The RLS policy on page_views
 *    already rejects an insert unless the portfolio is published, so the
 *    database enforces the rule rather than this handler being trusted to.
 *    The previous version used the service role, which bypasses RLS entirely
 *    and would happily log views against anyone's unpublished draft.
 * 2. It is rate limited per IP + slug, so the numbers on someone's dashboard
 *    cannot be inflated by a loop.
 */

const RecordViewSchema = z.object({
  slug: z.string().min(1).max(30),
  referrer: z.string().max(500).optional().default(""),
});

/**
 * Best-effort in-process limiter: one count per IP + slug per window.
 *
 * Per-instance, so a serverless deployment running N instances allows up to N
 * times this. It raises the cost of inflating a counter without pretending to
 * be airtight; a shared store (Upstash, Supabase) is the real fix if the
 * numbers ever carry weight.
 */
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(key: string) {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || now > entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    if (hits.size > 10_000) {
      for (const [k, v] of hits) if (now > v.resetAt) hits.delete(k);
    }
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

function clientIp(request: NextRequest) {
  const fwd = request.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: NextRequest) {
  try {
    const parsed = RecordViewSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid view data" }, { status: 400 });
    }

    const slug = parsed.data.slug.toLowerCase().trim();
    const referrer = parsed.data.referrer;

    // Silently accepted, deliberately: a bot should not learn it was throttled.
    if (rateLimited(`${clientIp(request)}:${slug}`)) {
      return NextResponse.json({ success: true });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !anonKey) {
      return NextResponse.json({ success: true });
    }

    const supabase = createClient(url, anonKey);

    // RLS limits this select to published rows, so an unpublished slug simply
    // returns nothing and no view is recorded.
    const { data: portfolio } = await supabase
      .from("portfolios")
      .select("id")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();

    if (portfolio?.id) {
      await supabase.from("page_views").insert({
        portfolio_id: portfolio.id,
        referrer: referrer.slice(0, 255) || null,
      });
    }

    return NextResponse.json({ success: true });
  } catch {
    // Telemetry must never surface as an error on someone's portfolio page.
    return NextResponse.json({ success: true });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const RecordViewSchema = z.object({
  slug: z.string().min(1),
  referrer: z.string().optional().default(""),
});

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const parsed = RecordViewSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid view data" }, { status: 400 });
    }

    const { slug, referrer } = parsed.data;

    // Optional Supabase logging if configured
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

      if (supabaseUrl && supabaseKey) {
        const { createClient } = await import("@supabase/supabase-js");
        const supabase = createClient(supabaseUrl, supabaseKey);

        // Find portfolio by slug
        const { data: portfolio } = await supabase
          .from("portfolios")
          .select("id")
          .eq("slug", slug.toLowerCase().trim())
          .maybeSingle();

        if (portfolio?.id) {
          await supabase.from("page_views").insert({
            portfolio_id: portfolio.id,
            referrer: referrer.slice(0, 255) || null,
          });
        }
      }
    } catch {
      // Non-blocking telemetry
    }

    return NextResponse.json({ success: true, timestamp: Date.now() });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to record view" },
      { status: 500 }
    );
  }
}

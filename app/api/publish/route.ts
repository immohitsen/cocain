import { NextRequest, NextResponse } from "next/server";
import { PortfolioDataSchema } from "@/lib/schema";
import { isReservedSlug, isValidSlugFormat } from "@/lib/reserved-slugs";
import { createAdminClient } from "@/lib/supabase/admin";
import { getCurrentUser } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    // 0. Require a signed-in owner before doing any work.
    //    This endpoint was anonymous and upserted on slug alone, so any caller
    //    could overwrite any published portfolio.
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Sign in to publish your portfolio.", code: "UNAUTHENTICATED" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { slug, data } = body;

    if (!slug || typeof slug !== "string") {
      return NextResponse.json(
        { error: "A valid portfolio slug is required." },
        { status: 400 }
      );
    }

    const cleanSlug = slug.toLowerCase().trim();

    // 1. Format validation (3-30 chars, lowercase alphanumeric, single hyphens)
    if (!isValidSlugFormat(cleanSlug)) {
      return NextResponse.json(
        {
          error:
            "Invalid slug format. Slugs must be 3-30 characters long, containing only lowercase letters, numbers, and single hyphens.",
        },
        { status: 400 }
      );
    }

    // 2. Reserved slug check
    if (isReservedSlug(cleanSlug)) {
      return NextResponse.json(
        {
          error:
            "This slug is reserved for system use. Please select a different identifier.",
        },
        { status: 400 }
      );
    }

    // 3. Validate Portfolio Data schema
    const validation = PortfolioDataSchema.safeParse(data);
    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Invalid portfolio data structure.",
          details: validation.error.format(),
        },
        { status: 400 }
      );
    }

    // 4. The slug must be free, or already owned by this user.
    const supabase = createAdminClient();
    const { data: existing, error: lookupError } = await supabase
      .from("portfolios")
      .select("id, user_id")
      .eq("slug", cleanSlug)
      .maybeSingle();

    if (lookupError) {
      console.error("[publish] slug lookup failed:", lookupError);
      return NextResponse.json(
        { error: "Could not check that address. Please try again.", code: "LOOKUP_FAILED" },
        { status: 500 }
      );
    }

    if (existing && existing.user_id !== user.id) {
      return NextResponse.json(
        { error: "That address is already taken. Try another.", code: "SLUG_TAKEN" },
        { status: 409 }
      );
    }

    // 5. Upsert, always stamped with the owner.
    const { data: record, error } = await supabase
      .from("portfolios")
      .upsert(
        {
          ...(existing ? { id: existing.id } : {}),
          user_id: user.id,
          slug: cleanSlug,
          data: validation.data,
          published: true,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "slug" }
      )
      .select("id, slug, published, updated_at")
      .single();

    if (error) {
      console.error("Supabase publish error:", error);
      return NextResponse.json(
        { error: `Database error: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      slug: cleanSlug,
      url: `/${cleanSlug}`,
      record,
    });
  } catch (err: any) {
    console.error("Publish route unexpected error:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to publish portfolio." },
      { status: 500 }
    );
  }
}

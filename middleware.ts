import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

/**
 * Refreshes the Supabase auth session on every request.
 *
 * Without this, access tokens expire and are never rotated, so a signed-in
 * user silently becomes signed-out on the server while the browser still
 * thinks otherwise. lib/supabase/middleware.ts existed but was never wired to
 * anything — this is the missing half.
 */
export async function middleware(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Everything except static assets and image files. Published portfolios at
     * /[slug] are included on purpose: they read public data, but a signed-in
     * owner viewing their own page should still carry a fresh session.
     */
    "/((?!_next/static|_next/image|favicon.ico|templates/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff2?)$).*)",
  ],
};

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/**
 * Server-side session helpers.
 *
 * Always uses getUser(), never getSession(): getSession() reads the cookie
 * without verifying it, so it can be spoofed. getUser() revalidates the token
 * with Supabase, which is what an authorisation decision needs.
 */

export async function getCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

/** For pages: bounce to login, remembering where they were headed. */
export async function requireUser(nextPath?: string) {
  const user = await getCurrentUser();
  if (!user) {
    const next = nextPath ? `?next=${encodeURIComponent(nextPath)}` : "";
    redirect(`/login${next}`);
  }
  return user;
}

/** Safe redirect target: same-origin paths only, never an absolute URL. */
export function safeNext(value: string | null | undefined, fallback = "/dashboard") {
  if (!value) return fallback;
  // "//evil.com" and "https://evil.com" are both open redirects.
  if (!value.startsWith("/") || value.startsWith("//")) return fallback;
  return value;
}

import type { User } from "@supabase/supabase-js";

/**
 * Where a user's picture and name actually live.
 *
 * Google puts them on `user_metadata`, but only for a session created through
 * Google. If the same person signed up with email and password that object is
 * nearly empty, so we also check `identities` (populated per linked provider)
 * and finally the `profiles` row, which the signup trigger fills from
 * `raw_user_meta_data`.
 */

function fromIdentities(user: User, key: "avatar_url" | "picture" | "full_name" | "name") {
  for (const identity of user.identities ?? []) {
    const value = (identity.identity_data as Record<string, unknown> | undefined)?.[key];
    if (typeof value === "string" && value) return value;
  }
  return "";
}

export function resolveAvatarUrl(user: User, profileAvatar?: string | null): string {
  const meta = user.user_metadata ?? {};
  return (
    (meta.avatar_url as string) ||
    (meta.picture as string) ||
    fromIdentities(user, "avatar_url") ||
    fromIdentities(user, "picture") ||
    profileAvatar ||
    ""
  );
}

export function resolveDisplayName(user: User, profileName?: string | null): string {
  const meta = user.user_metadata ?? {};
  return (
    (meta.full_name as string) ||
    (meta.name as string) ||
    fromIdentities(user, "full_name") ||
    fromIdentities(user, "name") ||
    profileName ||
    ""
  );
}

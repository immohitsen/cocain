"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth";

/**
 * Dashboard mutations.
 *
 * Every one re-checks the session and scopes the write by user_id as well as
 * relying on RLS. The policies already restrict these rows to their owner, but
 * a server action is a public endpoint: anyone can post to it, so it does not
 * get to assume the caller is who the page said they were.
 */

export type ActionResult = { ok: true } | { ok: false; error: string };

/** Takes a published portfolio offline without deleting the content. */
export async function unpublishPortfolio(id: string): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "You are signed out. Sign in and try again." };

  const supabase = await createClient();
  const { error } = await supabase
    .from("portfolios")
    .update({ published: false })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return { ok: false, error: error.message };

  revalidatePath("/dashboard");
  return { ok: true };
}

/** Puts an existing portfolio back online. */
export async function republishPortfolio(id: string): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "You are signed out. Sign in and try again." };

  const supabase = await createClient();
  const { error } = await supabase
    .from("portfolios")
    .update({ published: true })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return { ok: false, error: error.message };

  revalidatePath("/dashboard");
  return { ok: true };
}

/** Permanent. The caller is expected to have confirmed with the user first. */
export async function deletePortfolio(id: string): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "You are signed out. Sign in and try again." };

  const supabase = await createClient();
  const { error } = await supabase
    .from("portfolios")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return { ok: false, error: error.message };

  revalidatePath("/dashboard");
  return { ok: true };
}

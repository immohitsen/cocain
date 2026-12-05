import { requireUser } from "@/lib/auth";

/**
 * Server guard for a client page.
 *
 * The page itself is a client component, which cannot check a session. This
 * layout runs on the server for every request to the segment and bounces a
 * signed-out visitor to /login, remembering where they were going.
 */
export default async function Layout({ children }: { children: React.ReactNode }) {
  await requireUser("/editor");
  return <>{children}</>;
}

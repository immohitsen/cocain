import Link from "next/link";
import { Plus } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Avatar } from "./Avatar";

/**
 * Dashboard chrome.
 *
 * Typeset in Geist (`font-ui`) rather than the marketing pages' Fraunces +
 * Plus Jakarta: this is a product surface, read quickly and often, and it needs
 * tabular figures for the timestamps. Colours come from tokens, so it follows
 * the theme switch.
 */
export function DashboardShell({
  email,
  avatarUrl,
  name,
  children,
}: {
  email: string;
  avatarUrl?: string;
  name?: string;
  children: React.ReactNode;
}) {
  const display = name?.trim() || email.split("@")[0] || "there";

  return (
    <div className="font-ui min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3.5">
          <Link
            href="/"
            className="font-serif text-lg tracking-tight transition-opacity hover:opacity-80"
          >
            Cocain<span className="text-[#FF4500]">.</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />

            <Link
              href="/new"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FF4500] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FF5514] sm:px-4"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">New portfolio</span>
              <span className="sm:hidden">New</span>
            </Link>

            <div className="flex items-center gap-2 border-l border-border pl-2 sm:pl-3">
              <Avatar src={avatarUrl} name={name || email} size={30} />
              {/* POST, so a prefetch or third-party image cannot sign people out */}
              <form action="/auth/signout" method="post">
                <button
                  type="submit"
                  className="rounded-full px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-ui text-2xl font-semibold tracking-tight">
              Welcome back, {display}
            </h1>
            <p className="text-sm text-muted-foreground">
              Signed in as <span className="text-foreground/80">{email}</span>
            </p>
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}

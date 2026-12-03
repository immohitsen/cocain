import Link from "next/link";
import { Plus } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export function DashboardShell({
  email,
  children,
}: {
  email: string;
  children: React.ReactNode;
}) {
  const initial = (email.trim()[0] ?? "?").toUpperCase();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="font-serif text-lg">
            Cocain<span className="text-[#FF4500]">.</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/new"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FF4500] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FF5514]"
            >
              <Plus className="h-3.5 w-3.5" />
              New portfolio
            </Link>

            <ThemeToggle />

            <div className="flex items-center gap-2">
              <span
                title={email}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-semibold"
              >
                {initial}
              </span>
              {/* POST, so a prefetch or third-party image cannot sign people out */}
              <form action="/auth/signout" method="post">
                <button
                  type="submit"
                  className="rounded-full px-3 py-1.5 text-xs font-mono text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10 space-y-8">
        <div className="space-y-1">
          <h1 className="font-serif text-3xl font-normal">Your portfolios</h1>
          <p className="text-sm text-muted-foreground">
            Signed in as <span className="text-foreground">{email}</span>
          </p>
        </div>
        {children}
      </main>
    </div>
  );
}

"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MoreHorizontal, Trash2, EyeOff, Globe2, Link2, Check, Loader2 } from "lucide-react";
import {
  deletePortfolio,
  unpublishPortfolio,
  republishPortfolio,
  type ActionResult,
} from "@/app/dashboard/actions";

/**
 * Per-row actions. Delete asks for the slug to be typed back, because it
 * removes a live page that people may already have the link to.
 */
export function PortfolioActions({
  id,
  slug,
  published,
}: {
  id: string;
  slug: string;
  published: boolean;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [typed, setTyped] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [pending, startTransition] = useTransition();

  const run = (fn: () => Promise<ActionResult>) => {
    setError(null);
    startTransition(async () => {
      const res = await fn();
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setOpen(false);
      setConfirming(false);
      setTyped("");
      router.refresh();
    });
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/${slug}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Could not copy to the clipboard.");
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={`Actions for ${slug}`}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-muted/40 text-foreground/70 transition-colors hover:bg-muted hover:text-foreground"
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>

      {open && (
        <>
          {/* click-away */}
          <div className="fixed inset-0 z-10" onClick={() => { setOpen(false); setConfirming(false); }} />

          <div className="absolute right-0 z-20 mt-2 w-64 overflow-hidden rounded-xl border border-border bg-popover p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
            {!confirming ? (
              <>
                {published && (
                  <button
                    type="button"
                    onClick={copyLink}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-foreground/85 transition-colors hover:bg-muted"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Link2 className="h-4 w-4 text-muted-foreground" />
                    )}
                    {copied ? "Link copied" : "Copy public link"}
                  </button>
                )}

                <button
                  type="button"
                  disabled={pending}
                  onClick={() =>
                    run(() => (published ? unpublishPortfolio(id) : republishPortfolio(id)))
                  }
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-foreground/85 transition-colors hover:bg-muted disabled:opacity-50"
                >
                  {pending ? (
                    <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                  ) : published ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Globe2 className="h-4 w-4 text-muted-foreground" />
                  )}
                  {published ? "Take offline" : "Put back online"}
                </button>

                <div className="my-1 h-px bg-border" />

                <button
                  type="button"
                  onClick={() => setConfirming(true)}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-red-400 transition-colors hover:bg-red-500/10"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete portfolio
                </button>
              </>
            ) : (
              <div className="space-y-2.5 p-2">
                <p className="text-xs leading-relaxed text-foreground/80">
                  This deletes <span className="font-mono text-foreground">/{slug}</span> for good.
                  {published && " Anyone with the link will get a 404."}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Type <span className="font-mono text-foreground/80">{slug}</span> to confirm.
                </p>
                <input
                  autoFocus
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder={slug}
                  className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-red-500/60 focus:outline-none"
                />
                <div className="flex items-center justify-end gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => { setConfirming(false); setTyped(""); }}
                    className="rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={typed !== slug || pending}
                    onClick={() => run(() => deletePortfolio(id))}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-red-500/90 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {pending && <Loader2 className="h-3 w-3 animate-spin" />}
                    Delete
                  </button>
                </div>
              </div>
            )}

            {error && (
              <p className="mt-1 rounded-lg bg-red-500/10 px-3 py-2 text-[11px] text-red-300">{error}</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

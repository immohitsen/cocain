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
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-neutral-300 transition-colors hover:bg-white/[0.1] hover:text-white"
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>

      {open && (
        <>
          {/* click-away */}
          <div className="fixed inset-0 z-10" onClick={() => { setOpen(false); setConfirming(false); }} />

          <div className="absolute right-0 z-20 mt-2 w-64 overflow-hidden rounded-xl border border-white/12 bg-[#101010] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
            {!confirming ? (
              <>
                {published && (
                  <button
                    type="button"
                    onClick={copyLink}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-neutral-200 transition-colors hover:bg-white/[0.07]"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Link2 className="h-4 w-4 text-neutral-400" />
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
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-neutral-200 transition-colors hover:bg-white/[0.07] disabled:opacity-50"
                >
                  {pending ? (
                    <Loader2 className="h-4 w-4 animate-spin text-neutral-400" />
                  ) : published ? (
                    <EyeOff className="h-4 w-4 text-neutral-400" />
                  ) : (
                    <Globe2 className="h-4 w-4 text-neutral-400" />
                  )}
                  {published ? "Take offline" : "Put back online"}
                </button>

                <div className="my-1 h-px bg-white/[0.07]" />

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
                <p className="text-xs leading-relaxed text-neutral-300">
                  This deletes <span className="font-mono text-white">/{slug}</span> for good.
                  {published && " Anyone with the link will get a 404."}
                </p>
                <p className="text-[11px] text-[#8A8A8A]">
                  Type <span className="font-mono text-neutral-300">{slug}</span> to confirm.
                </p>
                <input
                  autoFocus
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder={slug}
                  className="w-full rounded-lg border border-white/12 bg-black/40 px-2.5 py-1.5 font-mono text-xs text-white placeholder:text-neutral-600 focus:border-red-500/60 focus:outline-none"
                />
                <div className="flex items-center justify-end gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => { setConfirming(false); setTyped(""); }}
                    className="rounded-lg px-2.5 py-1.5 text-xs text-neutral-400 hover:text-white"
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

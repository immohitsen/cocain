"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TemplateRenderer } from "@/components/templates/TemplateRenderer";
import { elenaPortfolioData } from "@/lib/mock-data";
import { TemplateId } from "@/lib/schema";
import { AVAILABLE_TEMPLATES, getTemplate } from "@/components/templates/registry";
import { DEFAULT_TEMPLATE_ID } from "@/components/templates/ids";

/**
 * app-frame: the product big — the list of templates beside the open one,
 * in a single app window across the wrap. The stage renders the real
 * TemplateRenderer on real PortfolioData, so it can never drift from
 * what the editor actually ships.
 */
/** Spelled-out count so the headline follows the registry instead of a hardcoded word. */
const COUNT_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const countWord = (n: number) => COUNT_WORDS[n] ?? String(n);

export function TemplateShowcase() {
  const [active, setActive] = useState<TemplateId>(DEFAULT_TEMPLATE_ID);
  const current = getTemplate(active);
  const count = AVAILABLE_TEMPLATES.length;

  const data = {
    ...elenaPortfolioData,
    settings: { ...elenaPortfolioData.settings, template: active },
  };

  return (
    <section id="templates" className="py-24 sm:py-32 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[760px] h-[320px] bg-[#FF4500]/[0.04] blur-[170px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
        {/* One idea, one h2, one lead */}
        <div className="max-w-2xl space-y-4 mb-12 sm:mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-[1.08]">
            Your work, in{" "}
            <span className="whitespace-nowrap">
              <span className="italic font-light text-[#FF4500]">
                {countWord(count)} layout{count === 1 ? "" : "s"}
              </span>.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 font-light leading-relaxed">
            {count > 1
              ? "Switch whenever you like. Your facts stay exactly as you wrote them; only the reading changes."
              : "Built to be read in seconds, on a phone, by someone who opened twenty other links today."}
          </p>
        </div>

        {/* ============================================================== */}
        {/* THE APP WINDOW: list beside the open item                      */}
        {/* ============================================================== */}
        <div className="rounded-2xl border border-white/[0.1] bg-[#0A0A0D] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.7)]">
          {/* Window chrome */}
          <div className="flex items-center gap-4 px-4 sm:px-5 h-12 border-b border-white/[0.07] bg-white/[0.02]">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/70" />
            </div>
            <div className="flex-1 flex justify-center">
              <span className="px-3 py-1 rounded-md bg-black/40 border border-white/[0.06] font-mono text-[11px] text-neutral-400 truncate">
                cocain.in/elena
              </span>
            </div>
            <span className="hidden sm:flex items-center gap-1.5 shrink-0 font-mono text-[10px] uppercase tracking-wider text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live
            </span>
          </div>

          <div className="flex flex-col lg:flex-row">
            {/* The list */}
            <div
              role="tablist"
              aria-label="Portfolio templates"
              className="lg:w-[260px] shrink-0 flex lg:flex-col border-b lg:border-b-0 lg:border-r border-white/[0.07] overflow-x-auto"
            >
              {AVAILABLE_TEMPLATES.map((t) => {
                const on = t.id === active;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    type="button"
                    aria-selected={on}
                    onClick={() => setActive(t.id)}
                    className={`group relative flex-1 text-left flex flex-col justify-center px-4 sm:px-5 py-4 min-w-[150px] border-b border-white/[0.05] last:border-b-0 transition-colors duration-150 active:translate-y-px ${
                      on ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                    }`}
                  >
                    <span
                      className={`absolute left-0 top-0 bottom-0 w-[2px] transition-colors ${
                        on ? "bg-[#FF4500]" : "bg-transparent"
                      }`}
                    />
                    <span
                      className={`block text-sm font-medium transition-colors ${
                        on ? "text-white" : "text-neutral-400 group-hover:text-neutral-200"
                      }`}
                    >
                      {t.name}
                    </span>
                    <span className="hidden lg:block text-[11px] leading-snug text-neutral-500 mt-1">
                      {t.audience}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* The open item, big */}
            <div
              className="relative flex-1 h-[380px] sm:h-[460px] lg:h-[560px] overflow-hidden transition-colors duration-300"
              style={{ backgroundColor: current.ground }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 w-[1280px] origin-top-left scale-[0.29] sm:scale-[0.45] lg:scale-[0.62]"
              >
                <TemplateRenderer data={data} />
              </div>
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
                style={{
                  backgroundImage: `linear-gradient(to top, ${current.ground}, transparent)`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Actions on the wrap lines, equal edges with the window above */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
          <Link href="/new">
            <Button className="w-full sm:w-auto rounded-full bg-white hover:bg-neutral-200 text-black text-sm font-semibold px-7 h-12 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0">
              <span>Build your portfolio</span>
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>

          <Link href="/preview">
            <Button
              variant="outline"
              className="w-full sm:w-auto rounded-full border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-white text-sm font-mono px-6 h-12 gap-2 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Open the live preview</span>
              <ExternalLink className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

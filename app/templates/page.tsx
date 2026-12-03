"use client";

import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink, ArrowLeft } from "lucide-react";
import { TemplateRenderer } from "@/components/templates/TemplateRenderer";
import { elenaPortfolioData } from "@/lib/mock-data";
import { AVAILABLE_TEMPLATES } from "@/components/templates/registry";
import { DEFAULT_TEMPLATE_ID } from "@/components/templates/ids";

export default function TemplatesPage() {
  return (
    <div className="dark min-h-screen bg-[#050505] text-white selection:bg-[#FF4500] selection:text-white relative overflow-x-hidden font-sans">
      {/* Global Grain/Noise Overlay */}
      <div className="noise-overlay" />

      {/* Unified Floating Navbar */}
      <Navbar />

      <main className="pt-32 pb-24 px-4 sm:px-6 relative z-10">
        <div className="container mx-auto max-w-5xl">
          {/* Back link */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to home</span>
            </Link>
          </div>

          {/* Minimal Page Header */}
          <div className="max-w-2xl space-y-4 mb-16 sm:mb-20">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-neutral-400 font-mono text-xs uppercase tracking-widest">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
              Catalog
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white leading-[1.08]">
              Your facts, <br />
              <span className="italic font-light text-[#FF4500]">laid out properly</span>.
            </h1>
            <p className="text-base sm:text-lg text-neutral-400 font-light leading-relaxed">
              {AVAILABLE_TEMPLATES.length > 1
                ? "Pick the one that suits how your work reads. Changing layout never changes what you wrote."
                : "Built to be read in seconds, on a phone, by someone who opened twenty other links today."}
            </p>
          </div>

          {/* ================================================================ */}
          {/* ONE CARD PER REGISTERED TEMPLATE                                 */}
          {/* ================================================================ */}
          <div className="space-y-8">
            {AVAILABLE_TEMPLATES.map((tmpl) => (
              <article
                key={tmpl.id}
                className="rounded-[30px] border border-white/[0.1] bg-[#0A0A0D] p-7 sm:p-10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.6)] relative overflow-hidden"
              >
                <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2.5">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono text-emerald-400 uppercase tracking-wider font-semibold flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Available now
                    </span>
                    <span className="text-xs font-mono text-neutral-400">{tmpl.name}</span>
                  </div>
                  {tmpl.id === DEFAULT_TEMPLATE_ID && (
                    <span className="text-xs font-mono text-neutral-500 hidden sm:inline">
                      Default layout
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  <div className="lg:col-span-6 space-y-6">
                    <div className="space-y-3">
                      <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal">
                        {tmpl.name}
                      </h2>
                      <p className="text-sm text-neutral-300 font-light leading-relaxed">
                        {tmpl.description}
                      </p>
                      <p className="text-xs font-mono text-neutral-500 pt-1">
                        {tmpl.audience}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                      <Link href="/new">
                        <Button className="w-full sm:w-auto rounded-full bg-white hover:bg-neutral-200 text-black text-sm font-semibold px-6 h-11 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0">
                          <span>Build your portfolio</span>
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </Link>
                      <Link href="/preview">
                        <Button
                          variant="outline"
                          className="w-full sm:w-auto rounded-full border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-white text-sm font-mono px-5 h-11 gap-2 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
                        >
                          <span>Open the live preview</span>
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>

                  {/* The real template, rendered small */}
                  <div className="lg:col-span-6">
                    <div
                      className="relative h-[300px] sm:h-[380px] overflow-hidden rounded-2xl border border-white/[0.08]"
                      style={{ backgroundColor: tmpl.ground }}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 top-0 w-[1280px] origin-top-left scale-[0.24] sm:scale-[0.36] lg:scale-[0.44]"
                      >
                        <TemplateRenderer
                          data={{
                            ...elenaPortfolioData,
                            settings: { ...elenaPortfolioData.settings, template: tmpl.id },
                          }}
                        />
                      </div>
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
                        style={{ backgroundImage: `linear-gradient(to top, ${tmpl.ground}, transparent)` }}
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Status note */}
          <div className="mt-16 text-center">
            <p className="text-xs font-mono text-neutral-500 tracking-wide">
              New layouts appear here and in your editor as they ship.
            </p>
          </div>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-white/[0.06] py-10 px-6 text-center text-xs font-mono text-neutral-500">
        <div>Cocain. The portfolio agent.</div>
      </footer>
    </div>
  );
}

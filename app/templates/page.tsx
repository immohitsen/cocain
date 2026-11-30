"use client";

import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink, ArrowLeft } from "lucide-react";

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#FF4500] selection:text-white relative overflow-x-hidden font-sans">
      {/* Global Grain/Noise Overlay */}
      <div className="noise-overlay" />

      {/* Unified Floating Navbar */}
      <Navbar />

      {/* ------------------------------------------------------------------ */}
      {/* SUBTLE KINETIC MOTION GRAPHIC 1: Top-Right Kinetic Orbital Ring    */}
      {/* ------------------------------------------------------------------ */}
      <div className="absolute top-20 right-[-5%] sm:right-6 w-48 h-48 sm:w-64 sm:h-64 pointer-events-none select-none opacity-50">
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-dashed border-white/10 animate-[spin_50s_linear_infinite]" />
          <div className="absolute inset-4 rounded-full border border-[#FF4500]/25 animate-[spin_28s_linear_infinite_reverse]">
            <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#FF4500] shadow-[0_0_8px_#FF4500]" />
          </div>
          <div className="absolute inset-10 rounded-full border border-white/[0.06] bg-black/40 backdrop-blur-sm flex items-center justify-center">
            <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400 font-semibold">
              SPEC 01
            </span>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* SUBTLE KINETIC MOTION GRAPHIC 2: Bottom-Left Kinetic Coordinate    */}
      {/* ------------------------------------------------------------------ */}
      <div className="absolute bottom-12 -left-6 sm:left-8 w-40 h-40 pointer-events-none select-none opacity-45">
        <div className="relative w-full h-full flex items-center justify-center animate-float-left will-change-transform">
          <div className="absolute inset-3 rounded-3xl border border-white/[0.08] rotate-6" />
          <div className="absolute inset-3 rounded-3xl border border-[#FF4500]/20 -rotate-3 bg-black/30 backdrop-blur-sm" />
          <div className="flex flex-col items-center gap-1 z-10">
            <span className="font-mono text-[8px] tracking-widest text-neutral-500 uppercase">
              [ EDITION // 01 ]
            </span>
            <span className="flex items-center gap-1 text-[8px] font-mono text-[#FF4500]">
              <span className="h-1 w-1 rounded-full bg-[#FF4500] animate-ping" />
              CURATED
            </span>
          </div>
        </div>
      </div>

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
              Catalog 01
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white leading-[1.08]">
              One standard. <br />
              <span className="italic font-light text-[#FF4500]">Built for taste</span>.
            </h1>
            <p className="text-base sm:text-lg text-neutral-400 font-light leading-relaxed">
              We refuse to ship templates that dilute your credibility. Cocain launches with our single flagship editorial design. More layouts will be released when perfected.
            </p>
          </div>

          {/* ================================================================ */}
          {/* THE 1 TEMPLATE SPECIMEN CARD                                     */}
          {/* ================================================================ */}
          <div className="rounded-[30px] border border-white/[0.1] bg-[#0A0A0D] p-7 sm:p-10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.6)] relative overflow-hidden group">
            <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/[0.06]">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono text-emerald-400 uppercase tracking-wider font-semibold flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available Now
                </span>
                <span className="text-xs font-mono text-neutral-400">
                  Quiet Editorial
                </span>
              </div>
              <span className="text-xs font-mono text-neutral-500 hidden sm:inline">
                Default Layout
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: Specs & Purpose */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal">
                    Quiet Editorial
                  </h2>
                  <p className="text-sm text-neutral-300 font-light leading-relaxed">
                    Designed for hiring managers scanning between meetings. High-contrast Fraunces serif headlines, generous whitespace, and a calm narrative hierarchy that spotlights your verified outcomes first.
                  </p>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/[0.08] text-xs font-mono">
                  <div>
                    <span className="text-neutral-500 block text-[10px] uppercase">Typography</span>
                    <span className="text-neutral-200">Fraunces &amp; Plus Jakarta</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-[10px] uppercase">Best For</span>
                    <span className="text-neutral-200">Writers, Devs, PMs, Ops</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-[10px] uppercase">Structure</span>
                    <span className="text-neutral-200">Single-column narrative flow</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-[10px] uppercase">Pacing</span>
                    <span className="text-emerald-400">7-second recruiter scan</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link href="/new">
                    <Button className="w-full sm:w-auto rounded-full bg-white hover:bg-neutral-200 text-black text-xs font-semibold px-6 py-2.5 shadow-sm transition-all">
                      <span>Use This Template</span>
                      <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                    </Button>
                  </Link>

                  <Link href="/preview">
                    <Button
                      variant="outline"
                      className="w-full sm:w-auto rounded-full border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-white text-xs font-mono px-5 py-2.5 gap-1.5"
                    >
                      <span>Interactive Preview</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right Column: Viewport Specimen */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-[#060608] border border-white/[0.08] p-5 shadow-2xl relative select-none">
                  {/* Browser Chrome */}
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/[0.06]">
                    <div className="flex items-center gap-1.5">
                      <div className="h-2 w-2 rounded-full bg-[#FF5F56]/60" />
                      <div className="h-2 w-2 rounded-full bg-[#FFBD2E]/60" />
                      <div className="h-2 w-2 rounded-full bg-[#27C93F]/60" />
                    </div>
                    <span className="text-[10px] font-mono text-neutral-500">
                      cocain.in/preview/quiet
                    </span>
                  </div>

                  {/* Specimen Content */}
                  <div className="space-y-4 p-2">
                    <div className="space-y-1.5">
                      <div className="font-serif text-2xl text-white font-normal leading-tight">
                        Elena Rostova
                      </div>
                      <div className="text-[11px] font-mono text-[#FF4500]">
                        Product Marketing &amp; Strategy
                      </div>
                      <p className="text-xs text-neutral-400 font-serif italic line-clamp-2 leading-relaxed pt-0.5">
                        &ldquo;Crafting narrative positioning and self-serve onboarding for developer platforms.&rdquo;
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-white font-medium">Head of Growth • Aether</span>
                        <span className="text-[10px] font-mono text-neutral-400">2023 – Present</span>
                      </div>
                      <div className="text-[11px] text-neutral-300 font-light">
                        Scaled organic ARR by $1.4M in 8 months through high-intent landing pages.
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {["Positioning", "DevRel", "GTM Strategy", "Next.js"].map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] text-[10px] font-mono text-neutral-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Understated Quiet Status Note */}
          <div className="mt-16 text-center">
            <p className="text-xs font-mono text-neutral-500 tracking-wide">
              Additional templates are added straight to your editor when they are ready.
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

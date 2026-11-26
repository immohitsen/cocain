"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto max-w-6xl px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] font-mono text-xs uppercase tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
            Transparent Pricing
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-tight">
            Simple plans for your <span className="italic font-light text-[#FF4500]">career goals</span>.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed font-light">
            Start completely free. Upgrade only when you want a custom domain or multiple portfolios.
          </p>

          {/* Billing Interval Toggle */}
          <div className="pt-4 flex items-center justify-center">
            <div className="inline-flex items-center gap-3 bg-[#0D0D0D] border border-white/[0.08] px-4 py-2 rounded-full shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
              <span
                className={`text-xs font-mono uppercase tracking-wider cursor-pointer ${
                  !annual ? "text-white font-semibold" : "text-neutral-500"
                }`}
                onClick={() => setAnnual(false)}
              >
                Monthly
              </span>
              <button
                onClick={() => setAnnual(!annual)}
                className="relative inline-flex h-6 w-11 items-center rounded-full bg-[#1A1A1A] border border-white/10 p-0.5 transition-colors focus:outline-none"
                aria-label="Toggle annual or monthly pricing"
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-[#FF4500] shadow-[0_0_10px_#FF4500] transition-transform ${
                    annual ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
              <span
                className={`text-xs font-mono uppercase tracking-wider flex items-center gap-2 cursor-pointer ${
                  annual ? "text-white font-semibold" : "text-neutral-500"
                }`}
                onClick={() => setAnnual(true)}
              >
                Yearly
                <span className="text-[10px] font-mono text-[#FF4500] bg-[#FF4500]/15 px-2 py-0.5 rounded-full border border-[#FF4500]/30 font-semibold">
                  Save 20%
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Tier */}
          <div className="rounded-[28px] border border-white/[0.08] bg-[#0B0B0B] p-8 sm:p-10 flex flex-col justify-between shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_12px_40px_rgba(0,0,0,0.6)] hover:border-white/20 transition-all duration-300">
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-3xl font-normal text-white">
                  Free
                </h3>
                <p className="text-xs text-neutral-400 mt-1 font-light">
                  Everything you need to launch a standout personal website.
                </p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="font-serif text-5xl font-normal text-white">$0</span>
                <span className="text-xs text-neutral-500 font-mono">/ forever</span>
              </div>

              <ul className="space-y-3.5 text-sm text-neutral-300 pt-4 border-t border-white/[0.06]">
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-[#FF4500] shrink-0" />
                  <span>1 published live portfolio</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-[#FF4500] shrink-0" />
                  <span>
                    Permanent <code className="text-xs font-mono text-white bg-white/[0.05] px-1.5 py-0.5 rounded">folio.app/yourname</code> link
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-[#FF4500] shrink-0" />
                  <span>All 3 core templates (Quiet, Bento, Timeline)</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-[#FF4500] shrink-0" />
                  <span>Basic privacy-friendly page view stats</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-[#FF4500] shrink-0" />
                  <span>Unlimited drafts &amp; edits</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <Link href="/new" className="block w-full">
                <Button className="w-full rounded-full border border-white/15 bg-white/[0.04] text-white hover:bg-white/10 hover:border-white/30 text-xs font-mono uppercase tracking-wider py-3 gap-2 transition-all">
                  Start Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Pro Tier */}
          <div className="rounded-[28px] border-2 border-[#FF4500]/50 bg-[#0E0E0E] p-8 sm:p-10 flex flex-col justify-between shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_0_50px_rgba(255,69,0,0.15)] relative overflow-hidden group">
            <div className="absolute top-6 right-6">
              <span className="bg-[#FF4500] text-white text-[10px] font-mono uppercase tracking-widest font-bold py-1 px-3.5 rounded-full shadow-[0_0_15px_#FF4500]">
                Popular
              </span>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-3xl font-normal text-white">
                  Pro
                </h3>
                <p className="text-xs text-neutral-400 mt-1 font-light">
                  For active job seekers, freelancers, and independent consultants.
                </p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="font-serif text-5xl font-normal text-white">
                  {annual ? "$6" : "$8"}
                </span>
                <span className="text-xs text-neutral-400 font-mono">
                  {annual ? "/ month ($72 billed annually)" : "/ month billed monthly"}
                </span>
              </div>

              <ul className="space-y-3.5 text-sm text-neutral-200 pt-4 border-t border-white/[0.08]">
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-[#FF4500] shrink-0" />
                  <span className="font-medium text-white">Everything in Free, plus:</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-[#FF4500] shrink-0" />
                  <span>
                    Custom domain support (<code className="text-xs font-mono text-white bg-white/[0.06] px-1.5 py-0.5 rounded">yourname.com</code>)
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-[#FF4500] shrink-0" />
                  <span>Remove Folio footer badge</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-[#FF4500] shrink-0" />
                  <span>Unlimited AI &ldquo;✨ Improve&rdquo; bio &amp; highlight rewrites</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-[#FF4500] shrink-0" />
                  <span>Up to 5 published portfolios (for distinct roles)</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <Link href="/new" className="block w-full">
                <Button className="w-full rounded-full bg-[#FF4500] hover:bg-[#E03E00] text-white text-xs font-mono uppercase tracking-wider py-3 font-semibold shadow-[0_0_30px_rgba(255,69,0,0.4)] gap-2 transition-all hover:scale-[1.02]">
                  Get Pro
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Reassurance Microcopy */}
        <p className="text-center text-xs font-mono text-neutral-500 mt-12 tracking-wide">
          No credit card required to start • Sign up only when you publish • Instant cancel anytime
        </p>
      </div>
    </section>
  );
}

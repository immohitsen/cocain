"use client";

import React from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const SHARED_FEATURES = [
  "Live portfolio link (cocain.in/yourname)",
  "Access to crafted portfolio templates",
  "AI resume parser (instant PDF & DOCX extraction)",
  "AI credits for bio & bullet improvements",
  "Recruiter scan view analytics",
  "Unlimited drafts & live updates",
  "Fast global CDN & mobile responsive",
];

const PLANS = [
  {
    id: "free",
    name: "1 Month Free",
    tagline: "Full access to start, publish, and test",
    price: "₹0",
    period: "/ 30 days",
    subtext: "No credit card required upfront",
    badge: "Free Trial",
    badgeColor: "bg-white/[0.06] text-neutral-300 border-white/10",
    isPopular: false,
    ctaText: "Start Free Trial",
    ctaVariant: "secondary",
  },
  {
    id: "monthly",
    name: "Monthly",
    tagline: "Pay as you go after your free month",
    price: "₹125",
    period: "/ month",
    subtext: "Billed monthly • Cancel anytime",
    badge: "Flexible",
    badgeColor: "bg-white/[0.06] text-neutral-300 border-white/10",
    isPopular: false,
    ctaText: "Get Monthly",
    ctaVariant: "secondary",
  },
  {
    id: "six_months",
    name: "6 Months",
    tagline: "Semi-annual one-time pass",
    price: "₹599",
    period: "one-time",
    subtext: "One-time payment (~₹99/mo) • Save 20%",
    badge: "Save 20%",
    badgeColor: "bg-[#FF4500]/15 text-[#FF4500] border-[#FF4500]/30",
    isPopular: false,
    ctaText: "Get 6 Months",
    ctaVariant: "secondary",
  },
  {
    id: "twelve_months",
    name: "12 Months",
    tagline: "Annual one-time career pass",
    price: "₹999",
    period: "one-time",
    subtext: "One-time payment (~₹83/mo) • Save 33%",
    badge: "Best Value",
    badgeColor: "bg-[#FF4500] text-white border-transparent",
    isPopular: true,
    ctaText: "Get 12 Months",
    ctaVariant: "primary",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] font-mono text-xs uppercase tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
            Transparent Pricing
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-tight">
            One month free. <br className="hidden sm:inline" />
            <span className="italic font-light text-[#FF4500]">Simple pricing</span> after.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed font-light">
            Every account starts with 1 month completely free. All features are identical across plans—choose the duration that fits your career goals.
          </p>
        </div>

        {/* 4 Cards Side-by-Side Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-[26px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative ${
                plan.isPopular
                  ? "border-2 border-[#FF4500]/70 bg-[#0E0E0E] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_0_40px_rgba(255,69,0,0.18)] hover:shadow-[0_0_55px_rgba(255,69,0,0.28)]"
                  : "border border-white/[0.08] bg-[#0A0A0C] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05),0_12px_36px_rgba(0,0,0,0.5)] hover:border-white/20"
              }`}
            >
              {/* Card Top */}
              <div>
                {/* Badge Row */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold border ${plan.badgeColor}`}
                  >
                    {plan.badge}
                  </span>
                  {plan.id !== "free" && (
                    <span className="text-[10px] font-mono text-neutral-500">
                      1st Mo. Free
                    </span>
                  )}
                </div>

                {/* Plan Title & Tagline */}
                <div className="mb-5">
                  <h3 className="font-serif text-2xl font-normal text-white">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1 font-light leading-relaxed">
                    {plan.tagline}
                  </p>
                </div>

                {/* Price Display */}
                <div className="pb-5 mb-5 border-b border-white/[0.06] space-y-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-serif text-4xl sm:text-5xl font-normal text-white">
                      {plan.price}
                    </span>
                    <span className="text-xs text-neutral-400 font-mono">
                      {plan.period}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-neutral-500">
                    {plan.subtext}
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-3 text-xs sm:text-[13px] text-neutral-300">
                  {SHARED_FEATURES.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="h-3.5 w-3.5 text-[#FF4500] shrink-0 mt-0.5" />
                      <span className="leading-tight">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Action */}
              <div className="pt-6 mt-6 border-t border-white/[0.04]">
                <Link href="/new" className="block w-full">
                  {plan.isPopular ? (
                    <Button className="w-full rounded-full bg-[#FF4500] hover:bg-[#E03E00] text-white text-xs font-mono uppercase tracking-wider py-2.5 sm:py-3 font-semibold shadow-[0_0_25px_rgba(255,69,0,0.4)] gap-1.5 transition-all hover:scale-[1.02]">
                      <span>{plan.ctaText}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  ) : (
                    <Button className="w-full rounded-full border border-white/15 bg-white/[0.04] text-white hover:bg-white/10 hover:border-white/30 text-xs font-mono uppercase tracking-wider py-2.5 sm:py-3 gap-1.5 transition-all">
                      <span>{plan.ctaText}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Reassurance Microcopy */}
        <p className="text-center text-xs font-mono text-neutral-500 mt-14 tracking-wide">
          1 month 100% free for all creators • No credit card required to begin • One-time payments never auto-renew unexpectedly
        </p>
      </div>
    </section>
  );
}

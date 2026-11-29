"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ExternalLink,
  Sparkles,
  Layout,
  Grid,
  Clock,
  Palette,
  Compass,
  Star,
  Check,
  Search,
} from "lucide-react";

type Category = "all" | "editorial" | "bento" | "executive" | "creative";

interface MarketplaceTemplate {
  id: string;
  name: string;
  category: Category;
  badge?: string;
  creator: string;
  creatorRole: string;
  idealFor: string;
  usersCount: string;
  rating: string;
  description: string;
  accent: string;
  previewType: "editorial" | "bento" | "timeline" | "mono" | "venture" | "creative";
  thumbnailUrl?: string;
}

const TEMPLATES: MarketplaceTemplate[] = [
  {
    id: "quiet",
    name: "Quiet Editorial",
    category: "editorial",
    badge: "Staff Pick",
    creator: "Cocain Studio",
    creatorRole: "Official",
    idealFor: "Writers, Strategists & Researchers",
    usersCount: "2.4k",
    rating: "4.9",
    description: "Generous whitespace, oversized Fraunces serif headlines, and calm narrative pacing. Puts long-form impact front and center.",
    accent: "#FF4500",
    previewType: "editorial",
  },
  {
    id: "bento",
    name: "Obsidian Bento",
    category: "bento",
    badge: "Trending",
    creator: "Aether Design",
    creatorRole: "Verified Creator",
    idealFor: "Product Managers, Builders & Designers",
    usersCount: "3.8k",
    rating: "5.0",
    description: "Asymmetric card-grid showcasing live project links, tools used, and high-impact metrics in modular blocks.",
    accent: "#FF5514",
    previewType: "bento",
  },
  {
    id: "timeline",
    name: "Chronicle Timeline",
    category: "executive",
    badge: "Most Popular",
    creator: "Cocain Studio",
    creatorRole: "Official",
    idealFor: "Finance, Operations & Leadership",
    usersCount: "1.9k",
    rating: "4.9",
    description: "Progressive career milestones with chronological trajectories, promotion badges, and quantified business ROI.",
    accent: "#FF4500",
    previewType: "timeline",
  },
  {
    id: "atelier",
    name: "Atelier Mono",
    category: "creative",
    badge: "New Release",
    creator: "Studio Kō",
    creatorRole: "Community Partner",
    idealFor: "Architects, Engineers & Minimalists",
    usersCount: "940",
    rating: "4.8",
    description: "Monospace structural precision, stark geometric hierarchy, and hairline borders engineered for technical credibility.",
    accent: "#FF6B35",
    previewType: "mono",
  },
  {
    id: "venture",
    name: "Venture Noir",
    category: "executive",
    creator: "Founders Funders",
    creatorRole: "Verified Creator",
    idealFor: "Founders, Operators & Angel Investors",
    usersCount: "1.2k",
    rating: "4.9",
    description: "Board-ready memo styling with portfolio investment highlights, revenue exits, and executive advisory roles.",
    accent: "#FF4500",
    previewType: "venture",
  },
  {
    id: "canvas",
    name: "Exhibition Canvas",
    category: "creative",
    creator: "Curate Labs",
    creatorRole: "Design Partner",
    idealFor: "Creative Directors & Visual Storytellers",
    usersCount: "1.5k",
    rating: "4.8",
    description: "Gallery-first full-bleed imagery layout with micro-captions and high-contrast editorial case studies.",
    accent: "#FF5514",
    previewType: "creative",
  },
];

const CATEGORIES: { id: Category; label: string; icon: any }[] = [
  { id: "all", label: "All Aesthetics", icon: Compass },
  { id: "editorial", label: "Editorial & Writing", icon: Layout },
  { id: "bento", label: "Modular Bento", icon: Grid },
  { id: "executive", label: "Executive Timeline", icon: Clock },
  { id: "creative", label: "Creative & Mono", icon: Palette },
];

function TemplatePlaceholder({ item }: { item: MarketplaceTemplate }) {
  if (item.thumbnailUrl) {
    return (
      <div className="relative w-full h-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.thumbnailUrl}
          alt={item.name}
          className="w-full h-full object-cover rounded-xl"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex flex-col justify-between select-none">
      {/* Blueprint Dot Grid Background */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />

      {/* Wireframe Archetype Skeleton */}
      <div className="relative z-10 space-y-2.5">
        {item.previewType === "editorial" && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-3 w-28 rounded bg-white/20 animate-pulse" />
              <div className="h-3 w-12 rounded bg-[#FF4500]/30" />
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="h-2 w-full rounded bg-white/10" />
              <div className="h-2 w-5/6 rounded bg-white/10" />
              <div className="h-2 w-3/4 rounded bg-white/10" />
            </div>
            <div className="p-2 rounded bg-white/[0.03] border-l-2 border-[#FF4500]/60 mt-2">
              <div className="h-2 w-4/5 rounded bg-white/15" />
            </div>
          </div>
        )}

        {item.previewType === "bento" && (
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2 p-2 rounded-lg bg-white/[0.04] border border-white/[0.06] space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-md bg-[#FF4500]/25" />
                <div className="h-2.5 w-16 rounded bg-white/20" />
              </div>
              <div className="h-2 w-full rounded bg-white/10" />
            </div>
            <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.06] flex flex-col justify-between">
              <div className="h-2 w-8 rounded bg-neutral-600" />
              <div className="h-4 w-10 rounded bg-[#FF4500]/30" />
            </div>
            <div className="col-span-3 h-6 rounded-lg bg-white/[0.03] border border-white/[0.05] flex items-center px-2 gap-2">
              <div className="h-2 w-12 rounded bg-white/10" />
              <div className="h-2 w-20 rounded bg-white/10" />
            </div>
          </div>
        )}

        {item.previewType === "timeline" && (
          <div className="space-y-2.5 pl-2">
            <div className="relative pl-4 border-l border-[#FF4500]/40 space-y-1">
              <div className="absolute -left-[4.5px] top-0.5 h-2 w-2 rounded-full bg-[#FF4500]" />
              <div className="h-2.5 w-24 rounded bg-white/25" />
              <div className="h-2 w-36 rounded bg-white/10" />
            </div>
            <div className="relative pl-4 border-l border-white/20 space-y-1">
              <div className="absolute -left-[4.5px] top-0.5 h-2 w-2 rounded-full bg-neutral-600" />
              <div className="h-2.5 w-20 rounded bg-white/15" />
              <div className="h-2 w-28 rounded bg-white/10" />
            </div>
          </div>
        )}

        {item.previewType === "mono" && (
          <div className="space-y-2 font-mono text-[9px] text-neutral-500">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-1">
              <span className="text-neutral-400">{"// SPEC_LAYOUT"}</span>
              <span className="text-[#FF4500]">SYSTEM_READY</span>
            </div>
            <div className="space-y-1 pt-0.5">
              <div className="flex justify-between">
                <div className="h-2 w-14 rounded bg-white/15" />
                <div className="h-2 w-16 rounded bg-white/10" />
              </div>
              <div className="flex justify-between">
                <div className="h-2 w-20 rounded bg-white/15" />
                <div className="h-2 w-12 rounded bg-[#FF4500]/25" />
              </div>
            </div>
          </div>
        )}

        {item.previewType === "venture" && (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <div className="h-2.5 w-24 rounded bg-white/25" />
              <div className="h-2 w-14 rounded bg-[#FF4500]/40" />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="p-2 rounded bg-white/[0.03] border border-white/[0.06] space-y-1">
                <div className="h-2 w-10 rounded bg-neutral-600" />
                <div className="h-3 w-14 rounded bg-white/20" />
              </div>
              <div className="p-2 rounded bg-white/[0.03] border border-white/[0.06] space-y-1">
                <div className="h-2 w-8 rounded bg-neutral-600" />
                <div className="h-3 w-12 rounded bg-[#FF4500]/30" />
              </div>
            </div>
          </div>
        )}

        {item.previewType === "creative" && (
          <div className="space-y-2">
            <div className="h-2.5 w-20 rounded bg-white/20" />
            <div className="flex gap-2 pt-1">
              <div className="h-14 flex-1 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                <div className="h-4 w-4 rounded-full border border-dashed border-white/20" />
              </div>
              <div className="h-14 flex-1 rounded-lg bg-[#FF4500]/10 border border-[#FF4500]/20 flex items-center justify-center">
                <div className="h-4 w-4 rounded-full border border-dashed border-[#FF4500]/40" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modern Wireframe Slot Badge */}
      <div className="relative z-10 pt-2 flex items-center justify-between text-[10px] font-mono border-t border-white/[0.04]">
        <span className="text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]/70" />
          Template Slot
        </span>
        <span className="text-neutral-600 tracking-widest text-[9px]">16:10 • READY</span>
      </div>
    </div>
  );
}

export function TemplateShowcase() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered =
    activeCategory === "all"
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.category === activeCategory);

  return (
    <section id="templates" className="py-24 sm:py-32 bg-[#050505] relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#FF4500]/[0.03] blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-6xl px-6 relative z-10">
        {/* Marketplace Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] font-mono text-xs uppercase tracking-widest">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500] animate-pulse" />
              Template Marketplace
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-[1.12]">
              An expanding universe of <br className="hidden sm:inline" />
              <span className="italic font-light text-[#FF4500]">crafted aesthetics</span>.
            </h2>
            <p className="text-base sm:text-lg text-neutral-400 font-light leading-relaxed">
              Explore community and studio-crafted layouts for writers, operators, designers, and founders. Switch aesthetics anytime with one click—your portfolio data adapts seamlessly.
            </p>
          </div>

          {/* Quick Counter & External Link */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-neutral-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>24+ Active Templates</span>
            </div>
            <Link
              href="/preview"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#FF4500] hover:text-[#FF6520] transition-colors"
            >
              <span>Explore full library</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar select-none">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-200 shrink-0 ${isActive
                  ? "bg-white text-black font-semibold shadow-[0_0_20px_rgba(255,255,255,0.2)] scale-[1.02]"
                  : "bg-[#0C0C0E] border border-white/[0.08] text-neutral-400 hover:text-white hover:border-white/20"
                  }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-[#FF4500]" : "text-neutral-500"}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Marketplace Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="group rounded-[24px] border border-white/[0.08] bg-[#0A0A0D] p-5 sm:p-6 flex flex-col justify-between hover:border-[#FF4500]/40 transition-all duration-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05),0_12px_32px_rgba(0,0,0,0.5)] hover:shadow-[0_16px_40px_rgba(255,69,0,0.12)] relative"
              >
                <div>
                  {/* Top Header inside Card */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {item.badge ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FF4500]/15 border border-[#FF4500]/30 text-[10px] font-mono text-[#FF4500] uppercase tracking-wider font-semibold">
                          {item.badge}
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                          Community
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs font-mono text-neutral-400">
                      <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                      <span>{item.rating}</span>
                      <span className="text-neutral-600">({item.usersCount})</span>
                    </div>
                  </div>

                  {/* Viewport Thumbnail / Placeholder */}
                  <div className="relative rounded-2xl bg-[#060608] border border-white/[0.08] p-4 h-44 overflow-hidden mb-5 group-hover:border-white/20 transition-all">
                    {/* Glass header row inside card mockup */}
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/[0.06] relative z-10">
                      <div className="flex items-center gap-1.5">
                        <div className="h-2 w-2 rounded-full bg-[#FF5F56]/60" />
                        <div className="h-2 w-2 rounded-full bg-[#FFBD2E]/60" />
                        <div className="h-2 w-2 rounded-full bg-[#27C93F]/60" />
                      </div>
                      <span className="text-[9px] font-mono text-neutral-500">
                        template/{item.id}
                      </span>
                    </div>

                    {/* Clean Drop-In Wireframe Placeholder */}
                    <div className="h-[calc(100%-24px)]">
                      <TemplatePlaceholder item={item} />
                    </div>

                    {/* Hover Overlay with Action Button */}
                    <div className="absolute inset-0 bg-[#0A0A0D]/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 p-4 z-20">
                      <Link
                        href="/preview"
                        className="px-4 py-2 rounded-full bg-[#FF4500] text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-[#E03E00] transition-colors shadow-lg"
                      >
                        <span>Live Preview</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Metadata below Viewport */}
                  <div className="space-y-1.5 mb-4">
                    <h3 className="font-serif text-xl sm:text-2xl text-white font-normal group-hover:text-[#FF4500] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-neutral-400 font-light line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Footer with Ideal For & Creator */}
                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                  <div className="truncate mr-2">
                    <span className="text-neutral-500 block text-[10px] uppercase">Best for</span>
                    <span className="text-neutral-300 text-[11px] truncate block">{item.idealFor}</span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-neutral-500 block text-[10px] uppercase">By</span>
                    <span className="text-[#FF4500] text-[11px] block">{item.creator}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Marketplace Bottom Banner */}
        <div className="mt-14 sm:mt-18 rounded-[28px] border border-white/[0.08] bg-[#0C0C0E] p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_20px_60px_rgba(0,0,0,0.6)]">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#FF4500]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Design Once, Switch Aesthetics Anytime</span>
            </div>
            <h4 className="font-serif text-2xl sm:text-3xl text-white font-normal">
              Never lose your content when changing templates.
            </h4>
            <p className="text-xs sm:text-sm text-neutral-400 font-light max-w-xl">
              Unlike traditional site builders that break your layout when you change themes, Cocain preserves your parsed resume data natively across all current and future marketplace templates.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              href="/preview"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-black hover:bg-neutral-200 text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:scale-[1.02]"
            >
              <span>Explore Marketplace</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

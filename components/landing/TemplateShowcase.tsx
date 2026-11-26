"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Sparkles, Layout, Clock, Grid } from "lucide-react";

export function TemplateShowcase() {
  const [activeTab, setActiveTab] = useState<"quiet" | "bento" | "timeline">("quiet");

  const templates = [
    {
      id: "quiet" as const,
      name: "Quiet",
      subtitle: "Editorial & Typography-led",
      idealFor: "Writers, consultants, marketers, researchers",
      icon: Layout,
      description: "Generous whitespace, oversized serif headlines, and calm narrative pacing. Lets your writing and case studies breathe without visual clutter.",
      tag: "Best for storytellers",
    },
    {
      id: "bento" as const,
      name: "Bento",
      subtitle: "Modular Card-Grid Showcase",
      idealFor: "Designers, product managers, creative builders",
      icon: Grid,
      description: "Project-first asymmetric bento blocks. Perfect for highlighting product screenshots, interactive links, tools used, and tangible outcomes.",
      tag: "Best for portfolio visuals",
    },
    {
      id: "timeline" as const,
      name: "Timeline",
      subtitle: "Experience & Trajectory-led",
      idealFor: "Finance, operations, HR, fresh grads",
      icon: Clock,
      description: "Clean chronological milestones with progressive date badges. Accentuates career growth, rapid promotions, and quantifiable business impact.",
      tag: "Best for career growth",
    },
  ];

  const current = templates.find((t) => t.id === activeTab)!;

  return (
    <section id="templates" className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto max-w-6xl px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] font-mono text-xs uppercase tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
            Opinionated & Refined
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-tight">
            Three crafted templates. <br className="hidden sm:block" />
            <span className="italic font-light text-[#FF4500]">Zero decision fatigue</span>.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed font-light">
            Rather than 200 messy templates, Folio ships 3 thoughtfully engineered layouts that pass accessibility standards and look stunning on any phone or screen.
          </p>
        </div>

        {/* Template Switcher Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-full bg-[#0D0D0D] border border-white/[0.08] gap-1 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
            {templates.map((t) => {
              const Icon = t.icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                    isActive
                      ? "bg-white text-black font-semibold shadow-[0_0_20px_rgba(255,255,255,0.2)] scale-[1.02]"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? "text-[#FF4500]" : "text-neutral-500"}`} />
                  <span>{t.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Template Showcase Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[28px] border border-white/[0.08] bg-[#0B0B0B] p-6 sm:p-12 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_20px_60px_rgba(0,0,0,0.8)]">
          {/* Left Column: Template Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] font-mono text-xs uppercase tracking-wider">
                {current.tag}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white">
                {current.name} Layout
              </h3>
              <p className="text-sm font-medium text-[#FF4500]">
                {current.subtitle}
              </p>
            </div>

            <p className="text-sm text-neutral-400 leading-relaxed font-light">
              {current.description}
            </p>

            <div className="space-y-2 pt-4 border-t border-white/[0.06]">
              <p className="text-xs font-mono uppercase tracking-widest text-neutral-500">
                Tailored for:
              </p>
              <p className="text-sm font-medium text-neutral-200">
                {current.idealFor}
              </p>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Link href="/preview">
                <Button className="rounded-full bg-[#FF4500] hover:bg-[#E03E00] text-white px-6 py-2.5 text-xs font-semibold uppercase tracking-wider gap-2 shadow-[0_0_25px_rgba(255,69,0,0.35)] transition-all hover:scale-[1.02]">
                  Interactive Preview
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Live Interactive Mockup Render of Selected Template */}
          <div className="lg:col-span-7 bg-[#060606] rounded-[20px] border border-white/[0.08] p-6 sm:p-8 overflow-hidden shadow-inner relative">
            {/* Template Preview Renderings */}
            {activeTab === "quiet" && (
              <div className="space-y-6 text-white animate-in fade-in duration-300">
                <div className="border-b border-white/[0.08] pb-5">
                  <h4 className="font-serif text-2xl sm:text-3xl font-normal leading-tight text-white">
                    Elena Rostova
                  </h4>
                  <p className="text-xs text-[#FF4500] font-mono mt-1">
                    Product Marketing &amp; Growth Strategist
                  </p>
                  <p className="text-xs text-neutral-400 mt-2.5 font-serif italic leading-relaxed">
                    &ldquo;Crafting compelling product narratives and self-serve onboarding funnels for technical platforms.&rdquo;
                  </p>
                </div>
                <div className="space-y-3">
                  <h5 className="font-serif text-lg font-normal text-white">Selected Writing &amp; GTM</h5>
                  <div className="p-4 rounded-xl bg-[#111111] border border-white/[0.06] space-y-1.5 hover:border-white/20 transition-colors">
                    <div className="flex justify-between items-center text-xs font-medium">
                      <span className="text-white">Scaling DevTools: The 0-to-1 Playbook</span>
                      <span className="text-[#FF4500] font-mono">Article ↗</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">A benchmark analysis on viral product loops and documentation-driven conversion.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "bento" && (
              <div className="grid grid-cols-2 gap-3.5 text-white animate-in fade-in duration-300">
                <div className="col-span-2 p-4 rounded-2xl bg-[#111111] border border-white/[0.08] flex items-center gap-3.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80"
                    alt="Elena"
                    className="h-12 w-12 rounded-xl object-cover border border-white/20"
                  />
                  <div>
                    <h4 className="font-serif text-xl font-normal text-white">Elena Rostova</h4>
                    <p className="text-xs text-[#FF4500] font-mono">Head of Growth • Aether Labs</p>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#111111] border border-white/[0.08] space-y-1">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">ACHIEVEMENT</span>
                  <p className="font-serif text-3xl font-normal text-[#FF4500]">+180%</p>
                  <p className="text-[11px] text-neutral-400">Organic funnel growth</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#111111] border border-white/[0.08] space-y-1.5">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">TOOLKIT</span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-neutral-300">Figma</span>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-neutral-300">PostHog</span>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-neutral-300">Notion</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "timeline" && (
              <div className="space-y-4 text-white animate-in fade-in duration-300">
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <h4 className="font-serif text-xl font-normal text-white">Career Trajectory</h4>
                  <span className="text-[10px] font-mono text-neutral-400 px-2 py-0.5 rounded-full border border-white/10 bg-white/[0.04]">
                    Chronological
                  </span>
                </div>
                <div className="space-y-3 relative pl-6 border-l border-[#FF4500]/30 ml-2">
                  <div className="relative">
                    <div className="absolute -left-[30px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#FF4500] shadow-[0_0_8px_#FF4500]" />
                    <span className="text-[10px] font-mono text-[#FF4500]">2023 – PRESENT</span>
                    <h5 className="text-sm font-semibold text-white">Lead Product Marketer • Aether Labs</h5>
                    <p className="text-xs text-neutral-400 mt-0.5 font-light">Direct oversight of developer onboarding funnels &amp; messaging architecture.</p>
                  </div>
                  <div className="relative pt-3">
                    <div className="absolute -left-[30px] top-4.5 h-2.5 w-2.5 rounded-full bg-neutral-600" />
                    <span className="text-[10px] font-mono text-neutral-500">2021 – 2023</span>
                    <h5 className="text-sm font-semibold text-white">Growth Manager • Novus Commerce</h5>
                    <p className="text-xs text-neutral-400 mt-0.5 font-light">Reduced customer acquisition cost by 32% via value-prop experimentation.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

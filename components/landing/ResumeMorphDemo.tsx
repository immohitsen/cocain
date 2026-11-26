"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Globe, FileText, ExternalLink, MapPin, Mail, CheckCircle2, Sparkles } from "lucide-react";

export function ResumeMorphDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [sliderVal, setSliderVal] = useState<number>(0.85); // 0 = standard resume, 1 = live portfolio
  const [isInteracting, setIsInteracting] = useState(false);

  // Scroll-reactive morph
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const scrollMorphVal = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);

  useEffect(() => {
    if (shouldReduceMotion || isInteracting) return;
    const unsubscribe = scrollMorphVal.on("change", (latest) => {
      setSliderVal(Math.max(0, Math.min(1, latest)));
    });
    return () => unsubscribe();
  }, [scrollMorphVal, isInteracting, shouldReduceMotion]);

  // Morph weights
  const resumeOpacity = 1 - Math.min(1, sliderVal * 1.5);
  const portfolioOpacity = Math.min(1, sliderVal * 1.4);

  return (
    <div ref={containerRef} className="relative w-full max-w-5xl mx-auto pt-4 pb-12">
      {/* Morph Mode Controls Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-5 px-2">
        <div className="flex items-center gap-2.5">
          <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
            Transformation Preview
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#FF4500] bg-[#FF4500]/10 px-2.5 py-0.5 rounded-full border border-[#FF4500]/25">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500] animate-pulse" />
            Sample resume
          </span>
        </div>

        {/* Interactive Scrub Slider */}
        <div className="flex items-center gap-3 bg-[#0E0E0E] px-4 py-2 rounded-full border border-white/[0.08] text-xs text-neutral-400">
          <button
            onClick={() => {
              setIsInteracting(true);
              setSliderVal(0);
            }}
            className={`transition-colors font-mono text-[11px] ${
              sliderVal < 0.3 ? "text-white font-semibold" : "hover:text-white"
            }`}
          >
            Raw Resume (0%)
          </button>

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={sliderVal}
            onChange={(e) => {
              setIsInteracting(true);
              setSliderVal(parseFloat(e.target.value));
            }}
            className="w-28 sm:w-40 accent-[#FF4500] cursor-pointer h-1 bg-white/10 rounded-lg"
            aria-label="Morph progress between resume and live portfolio"
          />

          <button
            onClick={() => {
              setIsInteracting(true);
              setSliderVal(1);
            }}
            className={`transition-colors font-mono text-[11px] ${
              sliderVal > 0.7 ? "text-[#FF4500] font-semibold" : "hover:text-white"
            }`}
          >
            Live Site (100%)
          </button>
        </div>
      </div>

      {/* Main Visual Stage */}
      <div className="relative rounded-[28px] border border-white/[0.08] bg-[#0A0A0A] shadow-[0_25px_60px_rgba(0,0,0,0.85)] overflow-hidden transition-all duration-300">
        {/* Browser Chrome Header */}
        <div
          className="border-b border-white/[0.06] bg-[#070707] px-5 py-3.5 flex items-center justify-between"
          style={{ opacity: 0.4 + sliderVal * 0.6 }}
        >
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <div className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <div className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </div>
            <div className="hidden sm:flex items-center gap-2 ml-3 px-3 py-1 bg-white/[0.04] rounded-full border border-white/[0.06] text-xs text-neutral-400">
              <Globe className="h-3 w-3 text-[#FF4500]" />
              <span className="font-mono text-[11px] text-neutral-200">elena.folio.app</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Online
            </span>
          </div>
        </div>

        {/* Viewport Content Canvas */}
        <div className="relative min-h-[500px] p-6 sm:p-10 transition-colors duration-500 bg-[#090909]">
          {/* STATE A: Raw Resume Sheet Representation */}
          <div
            className="absolute inset-0 p-6 sm:p-10 overflow-hidden transition-opacity duration-300 pointer-events-none"
            style={{
              opacity: resumeOpacity,
              display: resumeOpacity < 0.05 ? "none" : "block",
            }}
          >
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl border border-neutral-300 shadow-xl font-sans text-neutral-900 space-y-6">
              <div className="border-b border-neutral-300 pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
                      ELENA ROSTOVA
                    </h2>
                    <p className="text-xs text-neutral-600 mt-0.5">
                      elena@example.com • (555) 019-2834 • San Francisco, CA
                    </p>
                  </div>
                  <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded border border-neutral-300 text-neutral-500 bg-neutral-50">
                    Sample resume.pdf
                  </span>
                </div>
                <p className="text-xs text-neutral-700 mt-2 leading-relaxed">
                  Product marketing manager with 4+ years scaling tech startups and developer infrastructure.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold tracking-wider uppercase text-neutral-500 mb-2 border-b border-neutral-200 pb-1 font-mono">
                  WORK EXPERIENCE
                </h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-neutral-900">
                      <span>Lead Product Marketer — Aether Labs</span>
                      <span className="text-neutral-500">2023 – Present</span>
                    </div>
                    <ul className="list-disc list-inside text-[11px] text-neutral-600 space-y-1 mt-1">
                      <li>Led go-to-market messaging and self-serve onboarding funnels.</li>
                      <li>Increased organic signups by 180% in 6 months with high-intent landing pages.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-neutral-900">
                      <span>Growth Marketing Manager — Novus Commerce</span>
                      <span className="text-neutral-500">2021 – 2023</span>
                    </div>
                    <ul className="list-disc list-inside text-[11px] text-neutral-600 space-y-1 mt-1">
                      <li>Managed customer lifecycle and multi-channel acquisition across NA and EU.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold tracking-wider uppercase text-neutral-500 mb-2 border-b border-neutral-200 pb-1 font-mono">
                  SKILLS &amp; TOOLS
                </h3>
                <p className="text-[11px] text-neutral-600">
                  Product Positioning, Customer Research, GTM Strategy, Lifecycle Funnels, Web Analytics, Copywriting
                </p>
              </div>
            </div>
          </div>

          {/* STATE B: Live Published Portfolio (Dark Obsidian Elegance) */}
          <div
            className="relative z-10 transition-opacity duration-300"
            style={{
              opacity: portfolioOpacity,
              display: portfolioOpacity < 0.05 ? "none" : "block",
            }}
          >
            {/* Portfolio Profile Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-white/[0.08]">
              <div className="flex items-center gap-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=180&h=180&q=80"
                  alt="Elena Rostova"
                  className="h-20 w-20 rounded-2xl object-cover border border-white/20 shadow-xl"
                />
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white">
                      Elena Rostova
                    </h2>
                    <span className="text-[10px] font-mono text-[#FF4500] bg-[#FF4500]/10 px-2 py-0.5 rounded-full border border-[#FF4500]/30 font-semibold uppercase">
                      Available
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#FF4500] mt-1">
                    Product Marketing &amp; Growth Strategist
                  </p>
                  <p className="text-xs text-neutral-400 flex items-center gap-3 mt-1.5 font-mono">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-neutral-500" /> San Francisco, CA
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail className="h-3 w-3 text-neutral-500" /> elena@example.com
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.1] text-white hover:bg-white/[0.1] transition-colors cursor-pointer">
                  LinkedIn ↗
                </span>
                <span className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-white text-black font-semibold hover:bg-neutral-200 transition-colors cursor-pointer">
                  Contact
                </span>
              </div>
            </div>

            {/* Bio Narrative */}
            <div className="py-6 border-b border-white/[0.08]">
              <p className="text-base sm:text-lg text-neutral-200 font-serif italic leading-relaxed">
                &ldquo;Specializing in early-stage SaaS go-to-market and positioning. Passionate about turning complex technical capabilities into clear, compelling customer value stories.&rdquo;
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-6">
              {/* Experience Card */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#0E0E0E] p-5 space-y-3 shadow-md hover:border-white/20 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-lg font-normal text-white">
                      Lead Product Marketer
                    </h4>
                    <p className="text-xs font-medium text-[#FF4500]">Aether Labs • 2023 – Present</p>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.06] text-neutral-400">
                    Full-time
                  </span>
                </div>
                <ul className="text-xs text-neutral-400 space-y-1.5">
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#FF4500] mt-0.5">•</span>
                    Scaled self-serve signups by +180% with high-intent landing pages.
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#FF4500] mt-0.5">•</span>
                    Spearheaded 4 major launches featured on TechCrunch &amp; Hacker News.
                  </li>
                </ul>
              </div>

              {/* Featured Project Card */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#0E0E0E] p-5 space-y-3 shadow-md hover:border-white/20 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-lg font-normal text-white">
                      GTM Playbook for DevTools
                    </h4>
                    <p className="text-xs font-medium text-[#FF4500]">Research &amp; Interactive Guide</p>
                  </div>
                  <span className="text-xs text-neutral-400 flex items-center gap-0.5 hover:text-white cursor-pointer font-mono">
                    Live Demo <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Interactive teardown and benchmark of launch funnels across 50 developer platforms.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.05] text-neutral-300 border border-white/[0.06]">
                    Positioning
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.05] text-neutral-300 border border-white/[0.06]">
                    CRO
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#FF4500]/10 text-[#FF4500] border border-[#FF4500]/25">
                    Analytics
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Ribbon on Canvas */}
        <div className="px-6 py-3.5 bg-[#070707] border-t border-white/[0.06] flex items-center justify-between text-xs text-neutral-400 font-mono">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#FF4500]" />
            <span>Structured automatically from uploaded PDF</span>
          </div>
          <span className="text-[11px] text-neutral-500">
            {sliderVal > 0.5 ? "Quiet Template • Obsidian & Terracotta" : "Raw PDF Input"}
          </span>
        </div>
      </div>
    </div>
  );
}

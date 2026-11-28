"use client";

import React from "react";
import { Compare } from "@/components/ui/compare";
import { Globe, FileText, Sparkles, ExternalLink, ArrowRight, ChevronsLeftRight } from "lucide-react";

export function ResumeMorphDemo() {
  return (
    <div className="relative w-full max-w-5xl mx-auto pt-2 pb-10">
      {/* Ambient Backdrop Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[340px] bg-[#FF4500]/10 blur-[130px] rounded-full pointer-events-none" />

      {/* Main Container Card */}
      <div className="relative p-2.5 sm:p-4 rounded-[32px] bg-[#0c0c0e]/95 border border-white/[0.1] shadow-[0_30px_90px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] overflow-hidden backdrop-blur-2xl">
        {/* Browser Chrome Header */}
        <div className="border-b border-white/[0.07] bg-[#08080a] px-4 sm:px-6 py-3.5 rounded-t-[24px] flex items-center justify-between gap-4">
          {/* macOS Window Controls */}
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[#FF5F56]/80 border border-[#E0443E]/50" />
            <div className="h-3 w-3 rounded-full bg-[#FFBD2E]/80 border border-[#DEA123]/50" />
            <div className="h-3 w-3 rounded-full bg-[#27C93F]/80 border border-[#1AAB29]/50" />
          </div>

          {/* Interactive Hint Pill */}
          <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-neutral-300 font-sans">
            <ChevronsLeftRight className="h-3.5 w-3.5 text-[#FF4500] animate-pulse" />
            <span>Hover or drag slider to compare</span>
          </div>

          {/* Right Live URL Badge */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-white/[0.04] rounded-full border border-white/[0.08] text-xs font-mono text-neutral-300">
              <Globe className="h-3 w-3 text-[#FF4500]" />
              <span className="text-[11px] text-neutral-200">cocain.in/elena</span>
            </div>
            <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          </div>
        </div>

        {/* Aceternity Compare Canvas */}
        <div className="relative rounded-[20px] overflow-hidden bg-[#070709] border border-white/[0.04] mt-2">
          <Compare
            className="w-full h-[520px] sm:h-[580px] md:h-[620px]"
            slideMode="hover"
            initialSliderPercentage={50}
            autoplay={true}
            autoplayDuration={2800}
            accentColor="#FF4500"
            firstContent={<RawResumeView />}
            secondContent={<LivePortfolioView />}
          />
        </div>

        {/* Bottom Context Bar */}
        <div className="mt-3.5 px-3 py-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400 font-sans">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] font-mono text-[11px] text-neutral-300">
              LEFT: RAW RESUME
            </span>
            <span className="text-neutral-400">Flat text file, lost in applicant tracking systems</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-[#FF4500]/15 border border-[#FF4500]/30 font-mono text-[11px] text-[#FF4500]">
              RIGHT: LIVE PORTFOLIO
            </span>
            <span className="text-neutral-200 font-medium">Interactive website, published in &lt; 5 mins</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Left Side: Realistic Plain Paper Resume Sheet
 */
function RawResumeView() {
  return (
    <div className="w-full h-full bg-[#FAF8F5] text-neutral-900 p-6 sm:p-10 font-sans flex flex-col justify-start overflow-hidden select-none border-r border-neutral-300/40">
      {/* Document Watermark / Stamp */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-300 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 font-serif">
            ELENA ROSTOVA
          </h2>
          <p className="text-xs text-neutral-600 mt-1 font-mono">
            elena.rostova@gmail.com • (415) 890-2341 • San Francisco, CA
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="px-2.5 py-1 rounded bg-neutral-200/80 border border-neutral-300 text-[11px] font-mono font-medium text-neutral-700">
            Sample resume.pdf
          </span>
          <span className="text-[10px] text-neutral-500 font-mono">Standard ATS format</span>
        </div>
      </div>

      {/* Profile Bio */}
      <div className="mb-6">
        <h3 className="text-xs font-bold font-mono tracking-wider text-neutral-500 uppercase mb-1">
          SUMMARY
        </h3>
        <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
          Product marketing specialist with 4+ years scaling high-velocity SaaS and developer platforms. Passionate about turning complex technical architectures into compelling customer narratives.
        </p>
      </div>

      {/* Work Experience */}
      <div className="mb-6 space-y-4">
        <h3 className="text-xs font-bold font-mono tracking-wider text-neutral-500 uppercase border-b border-neutral-200 pb-1">
          WORK EXPERIENCE
        </h3>

        <div>
          <div className="flex justify-between items-baseline">
            <h4 className="text-xs sm:text-sm font-semibold text-neutral-900">
              Senior Product Marketer — Veloce Infrastructure
            </h4>
            <span className="text-[11px] font-mono text-neutral-500">2022 — Present</span>
          </div>
          <ul className="list-disc list-inside text-xs text-neutral-700 mt-1.5 space-y-1 leading-relaxed">
            <li>Led core developer GTM motions increasing active developer accounts by 38% in Q3.</li>
            <li>Authored 14 in-depth technical case studies and developer teardowns with 50k+ reads.</li>
            <li>Collaborated with product teams to revamp CLI onboarding workflows.</li>
          </ul>
        </div>

        <div>
          <div className="flex justify-between items-baseline">
            <h4 className="text-xs sm:text-sm font-semibold text-neutral-900">
              Product Marketing Specialist — CloudFlow
            </h4>
            <span className="text-[11px] font-mono text-neutral-500">2020 — 2022</span>
          </div>
          <ul className="list-disc list-inside text-xs text-neutral-700 mt-1.5 space-y-1 leading-relaxed">
            <li>Produced sales enablement decks and competitor matrix for enterprise reps.</li>
            <li>Conducted 40+ user interviews to identify pricing barriers.</li>
          </ul>
        </div>
      </div>

      {/* Education & Skills */}
      <div className="mt-auto pt-4 border-t border-neutral-300/60 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <h3 className="text-xs font-bold font-mono tracking-wider text-neutral-500 uppercase mb-1">
            EDUCATION
          </h3>
          <p className="text-xs text-neutral-800 font-medium">B.S. Cognitive Science & Design</p>
          <p className="text-[11px] text-neutral-500 font-mono">UC Berkeley • 2016 – 2020</p>
        </div>
        <div>
          <h3 className="text-xs font-bold font-mono tracking-wider text-neutral-500 uppercase mb-1">
            SKILLS
          </h3>
          <p className="text-xs text-neutral-700 leading-snug">
            Positioning, GTM Strategy, User Research, Technical Writing, SQL, Figma
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Right Side: High-End Live Interactive Portfolio Website
 */
function LivePortfolioView() {
  return (
    <div className="w-full h-full bg-[#08080a] text-white p-6 sm:p-10 font-sans flex flex-col justify-between overflow-hidden select-none relative">
      {/* Subtle Ambient Mesh Glow */}
      <div className="absolute -top-12 -right-12 w-80 h-80 bg-[#FF4500]/15 blur-[90px] rounded-full pointer-events-none" />

      {/* Live Site Header Bar */}
      <div className="relative z-10 flex items-center justify-between pb-5 border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-[#FF4500] to-[#FFA07A] p-0.5 shadow-[0_0_15px_rgba(255,69,0,0.4)]">
            <div className="h-full w-full rounded-full bg-[#08080a] flex items-center justify-center font-serif font-bold text-sm text-[#FF4500]">
              ER
            </div>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold font-serif tracking-tight text-white flex items-center gap-1.5">
              Elena Rostova
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
            </h2>
            <p className="text-xs text-neutral-400 font-sans">Product Marketing & Developer GTM</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FF4500]/15 border border-[#FF4500]/30 text-xs text-[#FF4500] font-medium">
            <Sparkles className="h-3 w-3" />
            Live Website
          </span>
          <div className="px-3.5 py-1.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-neutral-200 transition-colors flex items-center gap-1.5 shadow-sm">
            <span>Get in touch</span>
            <ArrowRight className="h-3 w-3" />
          </div>
        </div>
      </div>

      {/* Hero Statement */}
      <div className="relative z-10 my-5">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-normal text-white leading-snug">
          I shape narratives for <span className="italic font-light text-[#FF4500]">developer platforms</span> and high-velocity cloud products.
        </h3>
        <p className="text-xs sm:text-sm text-neutral-400 mt-2 max-w-xl leading-relaxed">
          Based in San Francisco. 4+ years turning complex technical infrastructure into clear messaging that converts engineers and executive buyers.
        </p>
      </div>

      {/* Bento Showcase Cards */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-auto">
        {/* Project Card 1 */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-colors backdrop-blur-md">
          <div className="flex items-center justify-between mb-2">
            <span className="px-2 py-0.5 rounded-md bg-[#FF4500]/10 text-[#FF4500] text-[10px] font-mono uppercase tracking-wider border border-[#FF4500]/20">
              GTM Case Study
            </span>
            <ExternalLink className="h-3.5 w-3.5 text-neutral-500" />
          </div>
          <h4 className="text-sm font-semibold text-white">Veloce CLI & Cloud Platform</h4>
          <p className="text-xs text-neutral-400 mt-1 line-clamp-2">
            Orchestrated product launch driving +38% active dev adoption in 90 days.
          </p>
        </div>

        {/* Project Card 2 */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-colors backdrop-blur-md">
          <div className="flex items-center justify-between mb-2">
            <span className="px-2 py-0.5 rounded-md bg-white/[0.06] text-neutral-300 text-[10px] font-mono uppercase tracking-wider border border-white/10">
              Publication
            </span>
            <ExternalLink className="h-3.5 w-3.5 text-neutral-500" />
          </div>
          <h4 className="text-sm font-semibold text-white">DevTools Positioning Report</h4>
          <p className="text-xs text-neutral-400 mt-1 line-clamp-2">
            Comprehensive teardown of 40 developer tools read by 50,000+ founders.
          </p>
        </div>
      </div>

      {/* Skills & Experience Tags Footer */}
      <div className="relative z-10 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {["GTM Strategy", "Positioning", "Developer Relations", "User Research", "Figma"].map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-neutral-300"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="text-[11px] font-mono text-neutral-500">
          Built with <span className="text-[#FF4500]">Cocain</span>
        </div>
      </div>
    </div>
  );
}

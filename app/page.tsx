"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Navbar } from "@/components/landing/Navbar";
import { ResumeMorphDemo } from "@/components/landing/ResumeMorphDemo";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { TemplateShowcase } from "@/components/landing/TemplateShowcase";
import { Pricing } from "@/components/landing/Pricing";
import { Faq } from "@/components/landing/Faq";
import { Button } from "@/components/ui/button";
import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";

import {
  Sparkles,
  ArrowRight,
  UploadCloud,
  Star,
  ExternalLink,
  ChevronDown,
  Check,
  Shield,
  Zap,
} from "lucide-react";

export default function IntegratedLandingPage() {
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Hero parallax & fade (desktop only to prevent mobile touch-scroll jitter and continuous layer re-rasterization)
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.2]);
  const heroY = useTransform(scrollY, [0, 500], [0, 80]);
  const activeHeroY = isDesktop && !shouldReduceMotion ? heroY : 0;
  const activeHeroOpacity = isDesktop && !shouldReduceMotion ? heroOpacity : 1;

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#FF4500] selection:text-white relative overflow-x-hidden font-sans">
      {/* Global Grain/Noise Overlay */}
      <div className="noise-overlay" />

      {/* ====================================================================== */}
      {/* UNIFIED YC-GRADE FLOATING NAVBAR                                       */}
      {/* ====================================================================== */}
      <Navbar />

      {/* ====================================================================== */}
      {/* HERO SECTION: Atmospheric Void with Interactive 3D Cubes Grid          */}
      {/* ====================================================================== */}
      <section className="relative min-h-[100svh] sm:min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden px-6 bg-[#050505]">
        {/* Living Interactive 3D Cubes Grid Background - Strictly beneath everything */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <BackgroundCubesGrid
            className="w-full h-full"
            topColor="#060608"
            leftColor="#131318"
            rightColor="#0a0a0d"
            glowColor="#FF4500"
            glow={0.85}
            amplitude={0.5}
            speed={7}
            cellSize={120}
            gap={0.03}
            idleRipples={true}
            idleDelay={1.5}
          />
          {/* Subtle radial & linear fade overlays */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#050505_85%)] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505] pointer-events-none" />
        </div>

        {/* Floating Surrealist Hand Left (Prominently visible framing mobile & desktop) */}
        {!shouldReduceMotion && (
          <div className="absolute left-[-14%] top-[-5%] sm:left-[-5%] sm:top-[-10%] md:top-[-15%] w-[62vw] sm:w-[48vw] md:w-[40vw] max-w-[800px] z-10 pointer-events-none opacity-85 sm:opacity-90 drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)] animate-float-left will-change-transform transform-gpu">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://framerusercontent.com/images/KNhiA5A2ykNYqNkj04Hk6BVg5A.png?width=1540&height=1320"
              alt="Hand Reaching"
              className="w-full h-auto object-contain"
              loading="eager"
              decoding="async"
            />
          </div>
        )}

        {/* Floating Surrealist Hand Right (Prominently visible framing mobile & desktop) */}
        {!shouldReduceMotion && (
          <div className="absolute right-[-14%] bottom-[-5%] sm:right-[-5%] sm:bottom-[-6%] md:bottom-[-5%] w-[58vw] sm:w-[44vw] md:w-[35vw] max-w-[700px] z-10 pointer-events-none opacity-85 sm:opacity-90 drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)] animate-float-right will-change-transform transform-gpu">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://framerusercontent.com/images/X89VFCABCEjjZ4oLGa3PjbOmsA.png?width=1542&height=1002"
              alt="Hand Receiving"
              className="w-full h-auto object-contain"
              loading="eager"
              decoding="async"
            />
          </div>
        )}

        {/* Hero Content with Scroll Fade & Translation (Desktop only for scroll transforms) */}
        <motion.div
          style={{
            opacity: activeHeroOpacity,
            y: activeHeroY,
          }}
          className="container mx-auto px-4 sm:px-6 relative z-30 text-center flex flex-col items-center justify-center max-w-4xl pt-20 pb-16 sm:pt-24 sm:pb-12 will-change-transform transform-gpu"
        >
          {/* Glowing Display Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1.12] sm:leading-[1.08] tracking-tight mb-3 sm:mb-6 text-white hero-glow-text">
              Cocain<span className="text-[#FF4500]">.</span> <br />
              <span className="text-3xl sm:text-5xl md:text-7xl italic font-light text-neutral-200">
                The portfolio agent.
              </span>
            </h1>
          </motion.div>

          {/* Subtext */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <p className="text-sm sm:text-lg md:text-xl text-neutral-300 max-w-xl mx-auto mb-6 sm:mb-10 font-normal leading-relaxed tracking-[-0.015em]">
              Turns a resume <span className="text-neutral-400 font-light">(or short form)</span> into a live portfolio website in{" "}
              <span className="text-white font-medium border-b border-[#FF4500]/60 pb-0.5">under 5 minutes</span>.
            </p>
          </motion.div>

          {/* CTA Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
            className="flex flex-col items-center gap-4 sm:gap-6"
          >
            <div className="flex flex-row items-center justify-center gap-2.5 sm:gap-4 w-full max-w-sm sm:max-w-none">
              {/* Primary Button */}
              <Link href="/new" className="group relative inline-flex items-center justify-center shrink-0">
                {/* Ambient dynamic glow */}
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#FF4500] via-[#FF6B35] to-[#FF4500] opacity-40 blur-lg transition duration-500 group-hover:opacity-80 group-hover:blur-xl" />

                {/* Tactile button surface */}
                <div className="relative flex items-center gap-1.5 sm:gap-3 rounded-full bg-gradient-to-b from-[#FF5514] via-[#FF4500] to-[#DF3B00] px-4 py-3 sm:px-8 sm:py-4 text-xs sm:text-base font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-all duration-200 group-hover:scale-[1.02] group-hover:shadow-[0_12px_35px_rgba(255,69,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.55)] active:scale-[0.98] whitespace-nowrap">
                  <span>Build your portfolio</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>

              {/* Secondary Button */}
              <Link
                href="/preview"
                className="group relative flex items-center gap-1.5 sm:gap-2.5 rounded-full border border-white/[0.12] bg-[#0c0c0e]/80 px-3.5 py-3 sm:px-7 sm:py-4 text-xs sm:text-base font-medium text-neutral-300 backdrop-blur-xl transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:text-white active:scale-[0.98] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] shrink-0 whitespace-nowrap"
              >
                <span>Explore templates</span>
                <span className="text-neutral-500 transition-colors duration-200 group-hover:text-neutral-200">↗</span>
              </Link>
            </div>

            {/* Value / Trust Micro-Strip (Option A: Single unified glassmorphic micro-strip) */}
            <div className="inline-flex items-center justify-center gap-2 sm:gap-3 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md shadow-sm text-[11px] sm:text-xs text-neutral-300 font-sans tracking-normal mt-1 sm:mt-1.5">
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-white/20 select-none">•</span>
                PDF &amp; DOCX
              </span>
              <span className="text-white/20 select-none">•</span>
              <span className="whitespace-nowrap text-neutral-300">No credit card needed</span>
              <span className="text-white/20 select-none">•</span>
              <span className="whitespace-nowrap text-neutral-300">Live in 5m</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ====================================================================== */}
      {/* HERO DIFFERENTIATOR: Interactive Resume Morph Demo                     */}
      {/* ====================================================================== */}
      <section className="relative py-24 bg-[#050505] border-t border-white/[0.06] overflow-hidden smooth-section">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-12 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] font-mono text-xs uppercase tracking-widest">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500] animate-pulse" />
              Live Interactive Transformation
            </div>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-normal">
              Watch your resume <span className="italic font-light text-[#FF4500]">come alive</span>.
            </h2>
            <p className="text-sm md:text-base text-neutral-400 font-light max-w-lg mx-auto">
              Scroll or drag the scrubber to preview how raw bullet points transform into an elegant, published portfolio.
            </p>
          </div>
          <ResumeMorphDemo />
        </div>
      </section>

      {/* ====================================================================== */}
      {/* MISSION / PHILOSOPHY SECTION: Real USPs                                 */}
      {/* ====================================================================== */}
      <section id="works" className="py-24 sm:py-32 relative bg-[#050505] border-t border-white/[0.06] smooth-section overflow-hidden">
        {/* Subtle ambient light aura */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#FF4500]/[0.035] blur-[140px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-3xl mx-auto space-y-4 mb-16 sm:mb-20"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-neutral-400 font-mono text-xs uppercase tracking-widest">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
              Why Cocain
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-white font-normal leading-[1.12] tracking-tight">
              Built for your career, <br className="hidden sm:inline" />
              not your <span className="italic font-light text-[#FF4500]">Saturday afternoon</span>.
            </h2>
            <p className="text-base sm:text-lg text-neutral-400 font-light leading-relaxed max-w-2xl mx-auto">
              Most website builders make you drag boxes for hours, format templates from scratch, and debug mobile screens. We turn your existing resume into a recruiter-ready personal site in under 5 minutes.
            </p>
          </motion.div>

          {/* 3-Pillar USP Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Pillar 01: No Blank Canvas Panic */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="group relative rounded-[28px] border border-white/[0.08] bg-[#0A0A0D] p-8 flex flex-col justify-between hover:border-[#FF4500]/40 transition-all duration-500 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_16px_40px_rgba(0,0,0,0.6)]"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-[#FF4500] uppercase tracking-wider">
                    01 • Instant Start
                  </span>
                  <span className="text-neutral-500 font-mono text-xs">&lt; 60 seconds</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif text-white font-normal mb-3 group-hover:text-neutral-100 transition-colors">
                  No blank canvas panic.
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed font-light mb-8">
                  Never face an empty site editor wondering where to start. Drop your PDF or Word resume and our AI extracts your career history, projects, and bio into a finished layout immediately.
                </p>
              </div>

              {/* Micro-Specimen Preview */}
              <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between text-[11px] text-neutral-400">
                  <span>Input: resume.pdf</span>
                  <span className="text-emerald-400 font-medium">Parsed in 4s</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#FF4500] h-full w-full rounded-full" />
                </div>
                <div className="text-[10px] text-neutral-500">
                  Experience, projects &amp; skills structured automatically
                </div>
              </div>
            </motion.div>

            {/* Pillar 02: Tuned for Hiring Managers */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="group relative rounded-[28px] border border-white/[0.08] bg-[#0A0A0D] p-8 flex flex-col justify-between hover:border-[#FF4500]/40 transition-all duration-500 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_16px_40px_rgba(0,0,0,0.6)]"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-[#FF4500] uppercase tracking-wider">
                    02 • Recruiter Pacing
                  </span>
                  <span className="text-neutral-500 font-mono text-xs">High Impact</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif text-white font-normal mb-3 group-hover:text-neutral-100 transition-colors">
                  Tuned for 7-second scans.
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed font-light mb-8">
                  Hiring teams scan fast. Instead of awkward skill rating bars or giant walls of text, your page features high-contrast editorial hierarchy that spotlights your tangible outcomes first.
                </p>
              </div>

              {/* Micro-Specimen Preview */}
              <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] space-y-2 text-xs font-mono">
                <div className="flex items-center gap-2 text-neutral-500 line-through decoration-red-500/70 text-[11px]">
                  <span className="text-red-400/80">✕</span> 85% Leadership &amp; Strategy
                </div>
                <div className="flex items-center gap-2 text-neutral-200 text-[11px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500] shrink-0" />
                  Scaled organic ARR by $1.4M in 8 mos
                </div>
              </div>
            </motion.div>

            {/* Pillar 03: One Link, Always Ready */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              className="group relative rounded-[28px] border border-white/[0.08] bg-[#0A0A0D] p-8 flex flex-col justify-between hover:border-[#FF4500]/40 transition-all duration-500 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_16px_40px_rgba(0,0,0,0.6)]"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-[#FF4500] uppercase tracking-wider">
                    03 • Zero Hassle
                  </span>
                  <span className="text-neutral-500 font-mono text-xs">Live Link</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif text-white font-normal mb-3 group-hover:text-neutral-100 transition-colors">
                  One link. Always current.
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed font-light mb-8">
                  No web hosts to manage, no domains to connect, and no broken mobile views. Put your link in your LinkedIn bio and job applications, and update any role or project in seconds from your phone.
                </p>
              </div>

              {/* Micro-Specimen Preview */}
              <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] flex items-center justify-between text-xs font-mono">
                <span className="text-neutral-200 text-[11px] truncate">cocain.in/elena</span>
                <span className="flex items-center gap-1.5 text-emerald-400 text-[11px] shrink-0 ml-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live &amp; Mobile-Ready
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================== */}
      {/* EDITORIAL GALLERY: The New Generation (Less Text, Corner Motion Art)   */}
      {/* ====================================================================== */}
      <section id="colophon" data-theme="light" className="py-24 sm:py-32 relative bg-[#FAF9F6] text-[#121214] border-y border-[#121214]/10 smooth-section overflow-hidden selection:bg-[#FF4500] selection:text-white">
        {/* Subtle architectural background grid */}
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #121214 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* ------------------------------------------------------------------ */}
        {/* CORNER MOTION ARTWORK 1: Top-Right Kinetic Orbital Wireframe Rings  */}
        {/* ------------------------------------------------------------------ */}
        <div className="absolute -top-12 -right-12 sm:-top-8 sm:-right-8 w-48 h-48 sm:w-64 sm:h-64 pointer-events-none select-none">
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Outer rotating dashed ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-[#121214]/20 animate-[spin_40s_linear_infinite]" />
            {/* Middle counter-rotating ring with terracotta ember */}
            <div className="absolute inset-5 rounded-full border border-[#FF4500]/30 animate-[spin_24s_linear_infinite_reverse]">
              <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-[#FF4500] shadow-[0_0_8px_#FF4500]" />
            </div>
            {/* Inner kinetic core */}
            <div className="absolute inset-12 rounded-full border border-[#121214]/15 bg-white/40 backdrop-blur-sm flex items-center justify-center shadow-sm">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#121214]/70 font-semibold">
                NEW GEN
              </span>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* CORNER MOTION ARTWORK 2: Bottom-Left Kinetic Coordinate Badge       */}
        {/* ------------------------------------------------------------------ */}
        <div className="absolute -bottom-8 -left-8 sm:-bottom-4 sm:-left-4 w-40 h-40 sm:w-52 sm:h-52 pointer-events-none select-none opacity-85">
          <div className="relative w-full h-full flex items-center justify-center animate-float-left will-change-transform">
            <div className="absolute inset-4 rounded-3xl border border-[#121214]/15 rotate-6" />
            <div className="absolute inset-4 rounded-3xl border border-[#FF4500]/30 -rotate-3 bg-white/30 backdrop-blur-sm" />
            <div className="flex flex-col items-center gap-1 z-10">
              <span className="font-mono text-[9px] tracking-widest text-[#121214]/60 uppercase">
                [ 2026 // LIVE ]
              </span>
              <span className="flex items-center gap-1 text-[9px] font-mono text-[#FF4500]">
                <span className="h-1 w-1 rounded-full bg-[#FF4500] animate-ping" />
                VERIFIED
              </span>
            </div>
          </div>
        </div>

        {/* Framing Architectural Crosshairs */}
        <div className="absolute top-6 left-6 font-mono text-[10px] text-[#121214]/30 pointer-events-none select-none hidden sm:block">
          + 01 // ORIGIN
        </div>
        <div className="absolute bottom-6 right-6 font-mono text-[10px] text-[#121214]/30 pointer-events-none select-none hidden sm:block">
          + 02 // CRAFT
        </div>

        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          {/* Badge & Top Meta */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex items-center justify-between gap-4 pb-6 mb-10 sm:mb-14 border-b border-[#121214]/10"
          >
            {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121214]/[0.05] border border-[#121214]/10 text-[#121214] font-mono text-xs uppercase tracking-widest">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
              The New Generation
            </div> */}
            <span className="font-mono text-xs text-[#5A5854] tracking-wider uppercase hidden sm:inline">
              Built by operators who just lived the grind
            </span>
          </motion.div>

          {/* Main Punchy Display Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-12 sm:mb-16 max-w-3xl"
          >
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#121214] font-normal leading-[1.12] tracking-tight mb-4">
              Built by people who just entered the industry and <span className="italic font-light text-[#FF4500]">know the game</span>.
            </h2>
            <p className="text-base sm:text-lg text-[#5A5854] font-normal leading-relaxed">
              We just lived through the modern hiring grind. Traditional 2-page Word documents and bloated website builders failed us. Here is what modern recruiters actually decide on.
            </p>
          </motion.div>

          {/* Side-by-Side Visual Artifacts: Legacy Resume vs Modern Cocain Folio */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12 sm:mb-16">
            {/* Visual Artifact 1: The 2010 ATS Trap */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="rounded-3xl border border-[#121214]/10 bg-white/60 p-7 sm:p-9 flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.03)] relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 font-mono text-[11px] uppercase tracking-wider font-semibold">
                    ✕ The 2010 Legacy Way
                  </span>
                  <span className="font-mono text-xs text-[#5A5854]">Lost in ATS</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#121214] font-normal mb-3">
                  A flat 2-page PDF nobody reads.
                </h3>
                <p className="text-sm text-[#5A5854] leading-relaxed mb-6">
                  Dense bullet walls, awkward progress bars, and zero proof of work. Sent as an attachment into automated applicant tracking black holes.
                </p>

                {/* Micro Mockup: Outdated resume fragment */}
                <div className="p-4 rounded-2xl bg-neutral-100/80 border border-neutral-200/80 space-y-2.5 font-mono text-xs text-neutral-500">
                  <div className="flex items-center justify-between text-[11px] text-neutral-400">
                    <span>resume_final_v4.pdf</span>
                    <span className="text-red-500 font-medium">0 responses</span>
                  </div>
                  <div className="h-2 bg-neutral-200 rounded-full w-3/4" />
                  <div className="h-2 bg-neutral-200 rounded-full w-5/6" />
                  <div className="text-[10px] text-neutral-400 pt-1">
                    Fake skill ratings &bull; Unverified buzzwords &bull; 0 mobile optimization
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Visual Artifact 2: The Modern Cocain Folio */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="rounded-3xl border border-[#FF4500]/30 bg-white p-7 sm:p-9 flex flex-col justify-between shadow-[0_12px_36px_rgba(255,69,0,0.08),0_2px_10px_rgba(0,0,0,0.04)] relative overflow-hidden"
            >
              {/* Subtle accent highlight */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#FF4500]/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] font-mono text-[11px] uppercase tracking-wider font-semibold">
                    ✓ The 2026 Cocain Link
                  </span>
                  <span className="font-mono text-xs text-emerald-600 font-medium flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Decided in 5s
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#121214] font-normal mb-3">
                  One live link. Instant credibility.
                </h3>
                <p className="text-sm text-[#5A5854] leading-relaxed mb-6">
                  High-contrast typography, interactive project links, and quantifiable outcomes. Paced for hiring managers opening links on their iPhone between meetings.
                </p>

                {/* Micro Mockup: Modern live viewport */}
                <div className="p-4 rounded-2xl bg-[#0C0C0E] text-white space-y-2.5 font-sans text-xs border border-neutral-800 shadow-md">
                  <div className="flex items-center justify-between font-mono text-[11px] text-neutral-400">
                    <span className="text-neutral-200">cocain.in/elena</span>
                    <span className="text-emerald-400">● Live on iPhone</span>
                  </div>
                  <div className="font-serif text-white text-base">
                    Elena Rostova <span className="text-xs font-sans text-neutral-400 font-normal">/ Lead Product</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-[#FF4500]">
                    <span>✓ $1.4M ARR Launch</span>
                    <span className="text-neutral-600">•</span>
                    <span>✓ 100 Mobile Lighthouse</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 3 Kinetic Proof Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#121214]/10">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/50 border border-[#121214]/5">
              <span className="font-serif text-3xl font-bold text-[#FF4500]">78%</span>
              <span className="text-xs text-[#5A5854] leading-tight">
                of hiring managers open portfolio links on mobile devices.
              </span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/50 border border-[#121214]/5">
              <span className="font-serif text-3xl font-bold text-[#121214]">&lt; 5m</span>
              <span className="text-xs text-[#5A5854] leading-tight">
                from raw resume upload to an edge-hosted published link.
              </span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/50 border border-[#121214]/5">
              <span className="font-serif text-3xl font-bold text-[#121214]">0</span>
              <span className="text-xs text-[#5A5854] leading-tight">
                web hosting fees, DNS headaches, or broken mobile screens.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================== */}
      {/* 3 STEPS / HOW IT WORKS                                                 */}
      {/* ====================================================================== */}
      <div className="border-t border-white/[0.06] smooth-section">
        <HowItWorks />
      </div>

      {/* ====================================================================== */}
      {/* TEMPLATE MARKETPLACE SHOWCASE                                          */}
      {/* ====================================================================== */}
      <div className="border-t border-white/[0.06] smooth-section">
        <TemplateShowcase />
      </div>

      {/* ====================================================================== */}
      {/* PRICING (FREE / PRO)                                                   */}
      {/* ====================================================================== */}
      <div className="border-t border-white/[0.06] smooth-section">
        <Pricing />
      </div>

      {/* ====================================================================== */}
      {/* FAQ SECTION                                                            */}
      {/* ====================================================================== */}
      <div className="border-t border-white/[0.06] smooth-section">
        <Faq />
      </div>

      {/* ====================================================================== */}
      {/* FINAL CALL TO ACTION                                                   */}
      {/* ====================================================================== */}
      <section className="py-32 relative bg-[#050505] border-t border-white/[0.06] overflow-hidden smooth-section">
        {/* Glow backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#FF4500]/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10 space-y-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] font-mono text-xs uppercase tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
            Launch in minutes
          </div>

          <h2 className="text-4xl md:text-6xl font-serif text-white font-normal tracking-tight leading-tight">
            Your career deserves more than <br />
            <span className="italic font-light text-neutral-300">a flat PDF attachment</span>.
          </h2>

          <p className="text-base md:text-lg text-neutral-400 max-w-xl mx-auto font-light leading-relaxed">
            Generate your personal website today. Edit any section in real time, pick your template, and publish your permanent live link.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/new" className="group relative inline-flex items-center justify-center">
              <div className="absolute -inset-1 rounded-full bg-[#FF4500] opacity-40 blur-lg transition duration-500 group-hover:opacity-80 group-hover:blur-xl" />
              <div className="relative flex items-center gap-3 rounded-full bg-gradient-to-b from-[#FF5514] via-[#FF4500] to-[#DF3B00] px-8 py-4 text-sm md:text-base font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-all duration-200 group-hover:scale-[1.02] group-hover:shadow-[0_12px_35px_rgba(255,69,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.55)] active:scale-[0.98]">
                <span>Build your portfolio</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              href="/preview"
              className="group relative flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-[#0c0c0e]/80 px-7 py-4 text-sm md:text-base font-medium text-neutral-300 backdrop-blur-xl transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:text-white active:scale-[0.98] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
            >
              <span>Explore templates</span>
              <span className="text-neutral-500 transition-colors duration-200 group-hover:text-neutral-200">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================================== */}
      {/* FOOTER: Dissolving Centered Watermark & Minimal Navigation            */}
      {/* ====================================================================== */}
      <footer className="pt-24 pb-0 border-t border-white/[0.06] bg-[#050505] relative overflow-hidden flex flex-col items-center smooth-section">
        {/* Navigation & Copyright Header */}
        <div className="container mx-auto px-6 relative z-10 max-w-6xl mb-16 sm:mb-24">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-8 text-center sm:text-left">
            <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-white hover:text-neutral-200 transition-colors">
              Cocain<span className="text-[#FF4500]">.</span>
            </Link>

            <div className="flex flex-wrap justify-center gap-6 text-neutral-400 text-xs font-mono uppercase tracking-wider">
              <a href="#how-it-works" className="hover:text-white transition-colors">
                Process
              </a>
              <a href="#works" className="hover:text-white transition-colors">
                Philosophy
              </a>
              <a href="#templates" className="hover:text-white transition-colors">
                Templates
              </a>
              <a href="#pricing" className="hover:text-white transition-colors">
                Pricing
              </a>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQ
              </a>
              <Link href="/preview" className="text-[#FF4500] hover:text-[#FF6520] transition-colors">
                Preview ↗
              </Link>
            </div>

            <p className="text-xs text-neutral-500 font-mono">
              © {new Date().getFullYear()} Cocain Inc.
            </p>
          </div>
        </div>

        {/* Centered Dissolving Massive COCAIN Watermark */}
        <div className="w-full relative flex justify-center items-end select-none pointer-events-none overflow-hidden mt-auto">
          <h2
            className="text-[20vw] font-serif font-black tracking-tighter leading-[0.72] text-center bg-gradient-to-b from-white/30 via-white/[0.08] to-transparent bg-clip-text text-transparent translate-y-[10%]"
            style={{
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0) 90%)",
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0) 90%)",
            }}
          >
            COCAIN.
          </h2>

          {/* Bottom Atmosphere Gradient Veil */}
          <div className="absolute inset-x-0 bottom-0 h-24 sm:h-40 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent pointer-events-none" />
        </div>
      </footer>
    </div>
  );
}

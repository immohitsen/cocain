"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Navbar } from "@/components/landing/Navbar";
import { ResumeMorphDemo } from "@/components/landing/ResumeMorphDemo";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { TemplateShowcase } from "@/components/landing/TemplateShowcase";
import { Pricing } from "@/components/landing/Pricing";
import { Faq } from "@/components/landing/Faq";
import { Button } from "@/components/ui/button";
import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";

import { Sparkles, ArrowRight, UploadCloud, Star, ExternalLink, ChevronDown, Check, Shield, Zap } from "lucide-react";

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
            <Image
              src="/hand-reaching.png"
              alt=""
              aria-hidden="true"
              width={1540}
              height={1320}
              priority
              sizes="(max-width: 640px) 62vw, (max-width: 768px) 48vw, 40vw"
              className="w-full h-auto object-contain"
            />
          </div>
        )}

        {/* Floating Surrealist Hand Right (Prominently visible framing mobile & desktop) */}
        {!shouldReduceMotion && (
          <div className="absolute right-[-14%] bottom-[-5%] sm:right-[-5%] sm:bottom-[-6%] md:bottom-[-5%] w-[58vw] sm:w-[44vw] md:w-[35vw] max-w-[700px] z-10 pointer-events-none opacity-85 sm:opacity-90 drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)] animate-float-right will-change-transform transform-gpu">
            <Image
              src="/hand-receiving.png"
              alt=""
              aria-hidden="true"
              width={1542}
              height={1002}
              priority
              sizes="(max-width: 640px) 58vw, (max-width: 768px) 44vw, 35vw"
              className="w-full h-auto object-contain"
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
      {/* EDITORIAL GALLERY: The New Generation (Philosophy & Origins)          */}
      {/* ====================================================================== */}
      <section id="works" data-theme="light" className="py-24 sm:py-32 relative bg-[#FAF9F6] text-[#121214] border-y border-[#121214]/10 smooth-section overflow-hidden selection:bg-[#FF4500] selection:text-white">
        {/* Subtle architectural background grid */}
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #121214 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          {/* Badge & Top Meta */}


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
              We just lived through the modern hiring grind. Traditional 2-page Word documents and bloated website builders failed us. Here is what modern recruiters decide on.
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
                  One live link recruiters can open anywhere.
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
      {/* <div className="border-t border-white/[0.06] smooth-section">
        <TemplateShowcase />
      </div> */}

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
      {/* FINAL CALL TO ACTION: Soft-Focus Background + Minimal Glass Bar         */}
      {/* ====================================================================== */}
      <section className="relative isolate w-full overflow-hidden border-t border-white/[0.06] bg-[#050505] smooth-section">
        <div className="relative min-h-[34rem] w-full overflow-hidden bg-[#050505] sm:min-h-[38rem]">
          {/* Layer 1: Base image — soft-focus, desaturated toward the page black */}
          <Image
            src="/bg-img.jpg"
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="100vw"
            className="scale-[1] object-cover object-center blur-[0px] brightness-[1] contrast-[0.92] saturate-[1.15]"
          />

          {/* Layer 2: Bloom — blurred, brightened copy screened back over the base.
              This is the diffusion/Pro-Mist look: highlights bleed, shadows stay put. */}
          <div className="pointer-events-none absolute inset-0 mix-blend-screen animate-dreamy-bloom select-none">
            <Image
              src="/bg-img.jpg"
              alt=""
              aria-hidden="true"
              fill
              sizes="100vw"
              className="scale-[1] object-cover object-center blur-[10px] brightness-[1.25] saturate-[1.2]"
            />
          </div>

          {/* Layer 4: Vignette — pulls the corners into the page black */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(5,5,5,0.8)_100%)]" />

          {/* Layer 5: Ambient brand glow, centred behind the headline */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[250px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF4500]/15 blur-[130px]" />

          {/* Layer 6: Radial light-trap — darkens only where the copy sits, so the
              image stays bright everywhere else (instead of a flat full-frame scrim) */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[860px] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.72)_0%,rgba(5,5,5,0.45)_45%,transparent_72%)]" />

          {/* Layer 7: Film grain — texture, and it dithers the banding that the
              blur + dark gradients produce on 8-bit displays */}
          <div className="grain-layer pointer-events-none absolute inset-0 select-none" />

          {/* Content: Clean Centered Typography + Single Sleek Glass Bar */}
          <div className="relative z-10 flex min-h-[34rem] items-center justify-center px-4 py-28 sm:min-h-[38rem] sm:py-36">
            <div className="mx-auto max-w-2xl space-y-7 text-center">
              <div className="space-y-3">
                <h2 className="font-serif text-3xl font-normal leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl">
                  Your career deserves more than{" "}
                  <span className="italic font-light text-white/95">
                    a flat PDF.
                  </span>
                </h2>

                <p className="mx-auto max-w-md text-sm font-light leading-relaxed text-neutral-300 sm:text-base">
                  Generate and publish your personal website in under 5 minutes.
                </p>
              </div>

              <div className="inline-flex flex-col items-center gap-3 rounded-full border border-white/[0.16] border-t-white/[0.30] bg-white/[0.06] p-2 shadow-[0_16px_40px_rgba(0,0,0,0.55),inset_0_1px_0_0_rgba(255,255,255,0.22)] backdrop-blur-xl backdrop-saturate-150 sm:flex-row sm:p-2.5">
                <Link href="/new">
                  <Button className="h-12 rounded-full bg-[#FF4500] px-7 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(255,69,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.35)] transition-all duration-200 hover:scale-[1.02] hover:bg-[#FF5514] active:scale-[0.98]">
                    <span>Build your portfolio</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>

                <Link href="/templates">
                  <Button
                    variant="ghost"
                    className="h-12 rounded-full border border-white/10 bg-white/[0.04] px-6 text-sm font-medium text-neutral-200 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                  >
                    <span>Explore templates</span>
                    <span className="ml-1.5 text-neutral-400">↗</span>
                  </Button>
                </Link>
              </div>
            </div>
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

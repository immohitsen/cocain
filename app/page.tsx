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

  // Two-column opposite parallax cards (desktop only to prevent mobile scroll hitching)
  const cardsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: cardsProgress } = useScroll({
    target: cardsRef,
    offset: ["start end", "end start"],
  });
  const parallaxDown = useTransform(
    cardsProgress,
    [0, 1],
    shouldReduceMotion || !isDesktop ? [0, 0] : [-30, 30]
  );
  const parallaxUp = useTransform(
    cardsProgress,
    [0, 1],
    shouldReduceMotion || !isDesktop ? [0, 0] : [30, -30]
  );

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
      {/* MISSION / PHILOSOPHY SECTION                                           */}
      {/* ====================================================================== */}
      <section id="works" className="py-32 relative bg-[#050505] border-t border-white/[0.06] smooth-section">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-neutral-400 font-mono text-xs uppercase tracking-widest">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
              Design Philosophy
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl leading-tight text-white font-serif">
              We design the negative space where your career truly lives.
            </h2>
            <p className="text-lg md:text-xl text-neutral-400 leading-relaxed font-light max-w-2xl mx-auto">
              Elegance is refusal. We remove the noise so your message resonates with absolute clarity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================== */}
      {/* TWO-COLUMN CARDS WITH PARALLAX                                         */}
      {/* ====================================================================== */}
      <section ref={cardsRef} className="py-32 relative overflow-hidden bg-[#050505] smooth-section">
        <div className="container mx-auto px-6 relative z-10 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-20 text-center"
          >
            <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
              Define your <br />
              <span className="italic font-light text-neutral-300">digital presence</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1 - Electric Terracotta / Orange (#FF4500) */}
            <motion.div style={{ y: parallaxDown }}>
              <div className="bg-[#FF4500] rounded-[28px] p-8 md:p-12 aspect-[4/5] flex flex-col justify-between shadow-[0_20px_50px_rgba(255,69,0,0.3)] hover:shadow-[0_25px_60px_rgba(255,69,0,0.45)] transition-all duration-500 group cursor-pointer text-black">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-full bg-black/10 flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                    <Star className="text-black text-2xl h-6 w-6" />
                  </div>
                  <span className="text-black font-semibold text-xs border border-black/20 px-3 py-1 rounded-full font-mono">
                    01
                  </span>
                </div>

                <div>
                  <h3 className="text-4xl md:text-5xl text-black mb-4 leading-none tracking-tight font-serif">
                    Emerging <br />Talent
                  </h3>
                  <p className="text-black/80 text-base md:text-lg leading-relaxed font-normal">
                    You have the spark. We provide the atmosphere for it to ignite into a blazing reality.
                  </p>
                </div>

                <div className="w-full h-px bg-black/15 mt-8" />
              </div>
            </motion.div>

            {/* Card 2 - Obsidian Dark (#111111) */}
            <motion.div style={{ y: parallaxUp }} className="md:mt-24">
              <div className="bg-[#0D0D0D] border border-white/[0.08] rounded-[28px] p-8 md:p-12 aspect-[4/5] flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.8)] group cursor-pointer hover:border-[#FF4500]/50 hover:shadow-[0_0_40px_rgba(255,69,0,0.15)] transition-all duration-500 text-white">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-white/10">
                    <ArrowRight className="text-white text-2xl h-6 w-6 -rotate-45" />
                  </div>
                  <span className="text-neutral-400 font-medium text-xs border border-white/10 px-3 py-1 rounded-full font-mono">
                    02
                  </span>
                </div>

                <div>
                  <h3 className="text-4xl md:text-5xl text-white mb-4 leading-none tracking-tight font-serif">
                    Evolving <br />Legacy
                  </h3>
                  <p className="text-neutral-400 text-base md:text-lg leading-relaxed font-light">
                    You&apos;ve arrived. Now let&apos;s make sure you never leave their minds. Permanence is our craft.
                  </p>
                </div>

                <div className="w-full h-px bg-white/[0.08] mt-8" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Background Dot Grid */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] opacity-5 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #888 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </section>

      {/* ====================================================================== */}
      {/* 3 STEPS / HOW IT WORKS                                                 */}
      {/* ====================================================================== */}
      <div className="border-t border-white/[0.06] smooth-section">
        <HowItWorks />
      </div>

      {/* ====================================================================== */}
      {/* TEMPLATES SHOWCASE                                                     */}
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

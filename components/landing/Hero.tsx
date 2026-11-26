"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ResumeMorphDemo } from "./ResumeMorphDemo";
import { UploadCloud, Sparkles, ArrowRight, Clock, ShieldCheck, Check, FileCheck, Layers } from "lucide-react";

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Hero content fades and translates subtly as user scrolls down
  const { scrollY } = useScroll();
  const heroContentOpacity = useTransform(
    scrollY,
    [0, 450],
    shouldReduceMotion ? [1, 1] : [1, 0.15]
  );
  const heroContentY = useTransform(
    scrollY,
    [0, 450],
    shouldReduceMotion ? [0, 0] : [0, 60]
  );

  return (
    <section ref={heroRef} className="relative px-6 pb-16 overflow-hidden">
      {/* Subtle warm mesh glow behind hero */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-gradient-to-b from-terracotta-200/25 via-sand-300/15 to-transparent blur-3xl"
        aria-hidden="true"
      />

      {/* Slow Floating Hero Elements */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, -16, 0],
                rotate: [0, 1.5, 0],
              }
        }
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="hidden lg:flex items-center gap-2 absolute top-20 left-8 xl:left-24 z-20 px-3.5 py-2 rounded-full bg-card/90 border border-border shadow-soft backdrop-blur-sm pointer-events-none text-xs text-ink-muted"
      >
        <span className="h-2 w-2 rounded-full bg-terracotta-500 animate-pulse" />
        <span className="font-mono text-[11px] text-foreground">5-minute setup</span>
        <span className="text-ink-faint">•</span>
        <span>Zero code</span>
      </motion.div>

      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, 16, 0],
                rotate: [0, -1.5, 0],
              }
        }
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="hidden lg:flex items-center gap-2 absolute top-36 right-8 xl:right-24 z-20 px-3.5 py-2 rounded-full bg-card/90 border border-border shadow-soft backdrop-blur-sm pointer-events-none text-xs text-ink-muted"
      >
        <FileCheck className="h-3.5 w-3.5 text-terracotta-600" />
        <span className="font-mono text-[11px] text-foreground">PDF / DOCX parsed</span>
        <span className="text-ink-faint">•</span>
        <span>Honest facts only</span>
      </motion.div>

      {/* Main Hero Content with Scroll Fade & Parallax */}
      <motion.div
        style={{
          opacity: heroContentOpacity,
          y: heroContentY,
        }}
        className="container mx-auto max-w-5xl text-center space-y-6 pt-6"
      >
        {/* Tagline Badge with Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2"
        >
          <Badge variant="terracotta" className="gap-1.5 py-1 px-3.5 text-xs font-medium shadow-subtle">
            <Sparkles className="h-3.5 w-3.5 text-terracotta-600" />
            Portfolio builder for non-tech professionals
          </Badge>
        </motion.div>

        {/* Main Headline with Reveal */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal tracking-tight text-foreground leading-[1.05]"
        >
          Your resume, but <span className="italic font-serif text-terracotta-600">alive</span>.
        </motion.h1>

        {/* Subheading with Reveal */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-lg sm:text-xl text-ink-muted leading-relaxed font-sans"
        >
          Turns a resume (or a short form) into a live, beautifully designed personal portfolio website in under 5 minutes. For students, marketers, and non-tech operators.
        </motion.p>

        {/* Dual CTAs with Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <Link href="/new?mode=upload" className="w-full sm:w-auto">
            <Button
              variant="terracotta"
              size="lg"
              className="w-full sm:w-auto gap-2.5 px-8 shadow-terracotta text-base font-medium"
            >
              <UploadCloud className="h-4 w-4" />
              Upload your resume
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>

          <Link href="/new?mode=manual" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto px-7 text-base font-medium bg-card/70 hover:bg-card"
            >
              Start with guided form
            </Button>
          </Link>
        </motion.div>

        {/* Guarantees with Reveal */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-6 pt-2 text-xs text-ink-muted"
        >
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-terracotta-500" />
            First preview in &lt;60s
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-terracotta-500" />
            No code or design skills needed
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-terracotta-500" />
            Free forever plan
          </span>
        </motion.div>
      </motion.div>

      {/* Differentiator Hero Demo: Resume Sheet Morph into Finished Portfolio */}
      <div className="pt-10">
        <ResumeMorphDemo />
      </div>
    </section>
  );
}

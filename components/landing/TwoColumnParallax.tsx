"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Eye, Share2, ShieldCheck, Zap, Sliders, Check, ArrowRight, FileText } from "lucide-react";

export function TwoColumnParallax() {
  const targetRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  // Opposite parallax offsets for the two columns
  const yColumnLeft = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-35, 35]
  );
  const yColumnRight = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [35, -35]
  );

  return (
    <section ref={targetRef} className="py-28 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl px-6 relative z-10">
        {/* Section Header with Staggered Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-20"
        >
          <Badge variant="terracotta" className="text-xs font-medium py-1 px-3">
            Two Principles, Zero Bloat
          </Badge>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-foreground">
            Crafted for how recruiters <br className="hidden sm:block" />
            <span className="italic text-terracotta-600">actually read</span>.
          </h2>
          <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
            Recruiters spend an average of 7 seconds scanning a resume. Folio gives them an instant, mobile-first experience they remember.
          </p>
        </motion.div>

        {/* Two-Column Cards with Opposite Parallax */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
          {/* Column 1: Moves gently downward on scroll */}
          <motion.div
            style={{ y: yColumnLeft }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="rounded-[24px] border border-border bg-card p-8 sm:p-12 shadow-soft hover:shadow-elevated transition-shadow duration-300 flex flex-col justify-between aspect-[4/5]"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="h-12 w-12 rounded-[18px] bg-terracotta-50 text-terracotta-600 flex items-center justify-center border border-terracotta-200">
                  <FileText className="h-6 w-6" />
                </div>
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-sand-200 border border-border text-ink-muted">
                  01 • Clarity
                </span>
              </div>

              <div>
                <h3 className="font-serif text-3xl sm:text-4xl font-normal text-foreground leading-tight tracking-tight mb-4">
                  Honest Story, <br />
                  <span className="italic text-terracotta-600">Structured Depth</span>
                </h3>
                <p className="text-base text-ink-muted leading-relaxed">
                  We turn unstructured resume bullet points into scannable narratives. Zero AI hallucination: every fact stays anchored to your actual career journey.
                </p>
              </div>

              {/* Visual Micro-Card */}
              <div className="rounded-[18px] bg-sand-100 p-4 border border-border space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-ink-faint">
                  <span>INPUT: RESUME PDF</span>
                  <span className="text-terracotta-600 font-semibold">PARSED</span>
                </div>
                <p className="text-xs text-foreground font-serif italic">
                  &ldquo;Orchestrated 4 major product announcements in top tech press, scaling signups by 180%.&rdquo;
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-border flex items-center gap-2 text-xs font-medium text-terracotta-700">
              <Check className="h-3.5 w-3.5 text-terracotta-500" />
              <span>Full user review before any link is published</span>
            </div>
          </motion.div>

          {/* Column 2: Moves gently upward on scroll (offset on desktop) */}
          <motion.div
            style={{ y: yColumnRight }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="rounded-[24px] border border-border bg-sand-50 p-8 sm:p-12 shadow-soft hover:shadow-elevated transition-shadow duration-300 flex flex-col justify-between aspect-[4/5] md:mt-12"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="h-12 w-12 rounded-[18px] bg-terracotta-50 text-terracotta-600 flex items-center justify-center border border-terracotta-200">
                  <Share2 className="h-6 w-6" />
                </div>
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-sand-200 border border-border text-ink-muted">
                  02 • Presence
                </span>
              </div>

              <div>
                <h3 className="font-serif text-3xl sm:text-4xl font-normal text-foreground leading-tight tracking-tight mb-4">
                  Recruiter-Ready <br />
                  <span className="italic text-terracotta-600">On Every Screen</span>
                </h3>
                <p className="text-base text-ink-muted leading-relaxed">
                  Recruiters open links on phones from LinkedIn messages. Your portfolio loads in under 1 second with semantic HTML, zero cookie banners, and immaculate typography.
                </p>
              </div>

              {/* URL Handle Mock */}
              <div className="rounded-[18px] bg-card p-4 border border-border flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-[10px] font-mono text-ink-faint">YOUR LIVE LINK</p>
                  <p className="font-mono text-xs text-foreground font-medium">folio.app/elena</p>
                </div>
                <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-800">
                  1-Click Share
                </span>
              </div>
            </div>

            <div className="pt-6 border-t border-border flex items-center gap-2 text-xs font-medium text-terracotta-700">
              <Check className="h-3.5 w-3.5 text-terracotta-500" />
              <span>Passes Lighthouse ≥95 on performance &amp; accessibility</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

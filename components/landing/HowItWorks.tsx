"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { UploadCloud, Sparkles, Send, CheckCircle } from "lucide-react";

export function HowItWorks() {
  const shouldReduceMotion = useReducedMotion();

  const steps = [
    {
      num: "01",
      title: "Drop your resume or answer 4 questions",
      desc: "Upload your existing PDF or DOCX resume. Not ready with a resume? Use our gentle one-question-at-a-time guided flow without any overwhelming giant forms.",
      badge: "Step 1 • Input",
      icon: UploadCloud,
      highlight: "Accepts PDF, DOCX or manual prompts",
    },
    {
      num: "02",
      title: "AI organizes your story in seconds",
      desc: "Our engine extracts your real experience, projects, and education into clean structured sections. No made-up facts or hallucinations—missing fields stay honest.",
      badge: "Step 2 • Structure",
      icon: Sparkles,
      highlight: "Zero fabrication • Full user review",
    },
    {
      num: "03",
      title: "Pick your aesthetic and publish live",
      desc: "Choose between Quiet, Bento, or Timeline templates. Customize your accent color, hit publish, and instantly receive your live link at folio.app/yourname.",
      badge: "Step 3 • Launch",
      icon: Send,
      highlight: "Instant link • 100% mobile-ready",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" as const },
    },
  };

  return (
    <section id="how-it-works" className="py-32 relative bg-[#050505] overflow-hidden">
      <div className="container mx-auto max-w-6xl px-6 relative z-10">
        {/* Section Header with Reveal */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-20"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] font-mono text-xs uppercase tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
            Simple 3-Step Process
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-tight">
            From raw document to live site in{" "}
            <span className="italic font-light text-[#FF4500]">5 minutes</span>.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed font-light">
            No design dilemmas. No web hosts. No code. Built specifically for students, marketers, and non-tech operators.
          </p>
        </motion.div>

        {/* 3 Step Cards with Staggered Reveal */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                variants={itemVariants}
                className="relative rounded-[24px] border border-white/[0.08] bg-[#0B0B0B] p-8 flex flex-col justify-between shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_12px_32px_rgba(0,0,0,0.6)] hover:border-[#FF4500]/40 hover:shadow-[0_0_35px_rgba(255,69,0,0.12)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-3xl font-bold text-[#FF4500]">
                      {step.num}
                    </span>
                    <div className="h-12 w-12 rounded-2xl bg-white/[0.04] text-white flex items-center justify-center border border-white/[0.08] group-hover:border-[#FF4500]/40 group-hover:text-[#FF4500] transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl font-normal text-white tracking-tight mb-3">
                    {step.title}
                  </h3>

                  <p className="text-sm text-neutral-400 leading-relaxed mb-6 font-light">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center gap-2 text-xs font-mono text-neutral-300">
                  <CheckCircle className="h-3.5 w-3.5 text-[#FF4500] shrink-0" />
                  <span>{step.highlight}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

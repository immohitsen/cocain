"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "Do I need any coding, hosting, or design experience?",
      a: "None at all. Folio was created specifically for non-technical professionals—marketers, operations leads, designers, finance analysts, and students. We handle typography pairings, responsive layouts, hosting, and SSL certificates automatically.",
    },
    {
      q: "What file formats can I upload?",
      a: "You can upload standard PDF or Word (.docx) resumes up to 5MB. If you don't have an up-to-date resume ready, you can simply choose our manual guided mode, which asks you one simple question per screen to populate your site.",
    },
    {
      q: "Does the AI invent or hallucinate information on my site?",
      a: "Never. We enforce strict data extraction guidelines: the AI only parses what exists on your resume. Missing dates, projects, or links remain empty or are populated when you explicitly edit them. You have full review control over every field before publishing.",
    },
    {
      q: "What happens to my uploaded resume after parsing?",
      a: "Privacy is paramount. We extract the text solely to generate your structured portfolio draft and delete the temporary document from storage unless you choose to retain it. We never sell data or train public models on your resume.",
    },
    {
      q: "Can I change templates or edit my information after publishing?",
      a: "Yes, at any time. You can switch between Quiet, Bento, and Timeline with one click without losing any data. Any edits you make are published live to your link immediately.",
    },
    {
      q: "Can I connect my own custom domain?",
      a: "Yes! While all users receive a clean folio.app/yourname link on the Free plan, Pro users can easily connect their own custom domain (e.g. yourname.com) with automated SSL.",
    },
  ];

  return (
    <section id="faq" className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto max-w-4xl px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] font-mono text-xs uppercase tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
            Questions &amp; Answers
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-tight">
            Frequently asked <span className="italic font-light text-[#FF4500]">questions</span>.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed font-light">
            Everything you need to know about the builder, privacy, and sharing your portfolio.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-[24px] border border-white/[0.08] bg-[#0B0B0B] p-6 sm:p-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_8px_24px_rgba(0,0,0,0.5)] hover:border-white/20 transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between text-left gap-4 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-xl sm:text-2xl font-normal text-white">
                    {faq.q}
                  </span>
                  <div
                    className={`h-9 w-9 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0 text-neutral-400 transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 text-[#FF4500] bg-[#FF4500]/15 border-[#FF4500]/30 shadow-[0_0_12px_rgba(255,69,0,0.3)]"
                        : "hover:text-white hover:border-white/20"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="pt-4 mt-3 border-t border-white/[0.06] text-sm text-neutral-400 leading-relaxed font-light animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

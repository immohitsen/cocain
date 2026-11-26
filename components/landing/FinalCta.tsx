"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, UploadCloud, Sparkles } from "lucide-react";

export function FinalCta() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto max-w-5xl px-6">
        <div className="relative rounded-[24px] border border-border bg-sand-200/60 p-10 sm:p-16 text-center space-y-8 shadow-elevated overflow-hidden">
          {/* Subtle terracotta background glow */}
          <div
            className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-terracotta-500/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <Badge variant="terracotta" className="text-xs font-medium py-1 px-3">
              <Sparkles className="h-3 w-3 mr-1 text-terracotta-600" />
              Launch Ready in 5 Minutes
            </Badge>

            <h2 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-foreground leading-[1.1]">
              Ready to bring your resume <span className="italic text-terracotta-600">to life</span>?
            </h2>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              Skip the blank canvas and coding headaches. Turn your career background into a live, recruiter-ready website today.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link href="/new?mode=upload">
              <Button
                variant="terracotta"
                size="lg"
                className="gap-2.5 px-8 shadow-terracotta font-medium"
              >
                <UploadCloud className="h-4 w-4" />
                Upload your resume
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>

            <Link href="/new?mode=manual">
              <Button
                variant="outline"
                size="lg"
                className="px-8 font-medium bg-card/80 hover:bg-card"
              >
                Start with guided form
              </Button>
            </Link>
          </div>

          <p className="relative z-10 text-xs text-ink-muted font-medium">
            Time to first preview: under 60 seconds • Free forever plan available
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Eye, Share2, ShieldCheck, Zap, Sliders, Check, Copy } from "lucide-react";

export function FeatureBento() {
  const [copied, setCopied] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(1);

  const suggestions = [
    "I manage marketing campaigns and write blog posts for startups.",
    "Specializing in early-stage SaaS positioning, scaling organic signups through high-intent landing pages.",
    "Growth strategist turning technical platforms into clear, compelling customer value stories.",
  ];

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <Badge variant="terracotta" className="text-xs font-medium py-1 px-3">
            Engineered for Simplicity
          </Badge>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-foreground">
            Everything you need. <br />
            <span className="italic text-terracotta-600">Nothing you don&apos;t</span>.
          </h2>
          <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
            We removed the complicated pixel grids and jargon. Every feature was built to get you a portfolio you&apos;re proud to share in minutes.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: AI Polish with Live Interactive Diff (Large 7 Cols) */}
          <div className="md:col-span-7 rounded-[24px] border border-border bg-card p-8 sm:p-10 shadow-soft flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-9 w-9 rounded-[14px] bg-terracotta-50 text-terracotta-600 flex items-center justify-center border border-terracotta-200">
                  <Sparkles className="h-4 w-4" />
                </div>
                <Badge variant="terracotta" className="text-[11px] font-medium">
                  AI Polish Assistant
                </Badge>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-foreground mb-3">
                &ldquo;✨ Improve&rdquo; suggestions that respect your voice.
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed mb-6">
                Never worry about silent overwrites. When you hit improve, Folio generates 3 distinct angles (conversational, outcome-driven, or concise) and lets you choose.
              </p>

              {/* Interactive Micro-Demo for AI Suggestions */}
              <div className="space-y-2.5 bg-sand-100 p-4 rounded-[18px] border border-border">
                <span className="text-[10px] font-mono uppercase tracking-wider text-ink-faint">
                  Interactive Preview: Choose your preferred rewrite
                </span>
                {suggestions.map((text, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedSuggestion(idx)}
                    className={`p-3 rounded-[14px] border text-xs cursor-pointer transition-all flex items-start justify-between gap-3 ${
                      selectedSuggestion === idx
                        ? "bg-card border-terracotta-400 text-foreground shadow-subtle"
                        : "bg-card/50 border-border text-ink-muted hover:border-terracotta-200"
                    }`}
                  >
                    <span className="leading-relaxed">
                      {idx === 0 && <span className="font-mono text-[10px] text-ink-faint mr-1">[Original]</span>}
                      {idx > 0 && <span className="font-mono text-[10px] text-terracotta-600 mr-1">[Option {idx}]</span>}
                      {text}
                    </span>
                    {selectedSuggestion === idx && (
                      <Check className="h-4 w-4 text-terracotta-600 shrink-0 mt-0.5" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-ink-muted mt-6 flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-terracotta-500" />
              Claude 3.5 Sonnet validated strictly with Zod schemas.
            </p>
          </div>

          {/* Card 2: Instant Live Preview (5 Cols) */}
          <div className="md:col-span-5 rounded-[24px] border border-border bg-card p-8 sm:p-10 shadow-soft flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-9 w-9 rounded-[14px] bg-terracotta-50 text-terracotta-600 flex items-center justify-center border border-terracotta-200">
                  <Zap className="h-4 w-4" />
                </div>
                <Badge variant="terracotta" className="text-[11px] font-medium">
                  Instant Feedback
                </Badge>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-foreground mb-3">
                First preview in under 60 seconds.
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed mb-6">
                No &ldquo;Save Draft&rdquo; anxiety. Edits morph seamlessly into the live preview canvas side-by-side as you type, saved automatically to local storage.
              </p>

              {/* Visual Mini Mock */}
              <div className="bg-sand-100 rounded-[18px] border border-border p-4 text-center space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-terracotta-700 bg-terracotta-100/70 px-3 py-1 rounded-full border border-terracotta-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-terracotta-500 animate-ping" />
                  Auto-saving to browser state
                </div>
                <div className="flex justify-center gap-2">
                  <div className="h-2 w-16 bg-oat-border rounded-full" />
                  <div className="h-2 w-24 bg-terracotta-300 rounded-full" />
                  <div className="h-2 w-12 bg-oat-border rounded-full" />
                </div>
              </div>
            </div>

            <p className="text-xs text-ink-muted mt-6 flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-terracotta-500" />
              Desktop & mobile preview toggle built in.
            </p>
          </div>

          {/* Card 3: Live Subdomain & Instant Share (5 Cols) */}
          <div className="md:col-span-5 rounded-[24px] border border-border bg-card p-8 sm:p-10 shadow-soft flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-9 w-9 rounded-[14px] bg-terracotta-50 text-terracotta-600 flex items-center justify-center border border-terracotta-200">
                  <Share2 className="h-4 w-4" />
                </div>
                <Badge variant="terracotta" className="text-[11px] font-medium">
                  Instant Link
                </Badge>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-foreground mb-3">
                Clean, recruiter-ready URL.
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed mb-6">
                Claim your handle at <code className="font-mono text-xs text-foreground bg-sand-200 px-1.5 py-0.5 rounded">folio.app/yourname</code>. One tap to copy and attach to job applications or LinkedIn profiles.
              </p>

              {/* URL simulator */}
              <div className="flex items-center justify-between bg-sand-100 p-3 rounded-[16px] border border-border">
                <span className="font-mono text-xs text-foreground">
                  folio.app/elena
                </span>
                <button
                  onClick={handleCopy}
                  className="px-3 py-1 bg-card rounded-lg border border-border text-xs font-medium text-ink-muted hover:text-foreground flex items-center gap-1"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-terracotta-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="text-xs text-ink-muted mt-6 flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-terracotta-500" />
              Dynamic ISR with automated OpenGraph preview cards.
            </p>
          </div>

          {/* Card 4: Cookie-Free Simple Analytics (7 Cols) */}
          <div className="md:col-span-7 rounded-[24px] border border-border bg-card p-8 sm:p-10 shadow-soft flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-9 w-9 rounded-[14px] bg-terracotta-50 text-terracotta-600 flex items-center justify-center border border-terracotta-200">
                  <Eye className="h-4 w-4" />
                </div>
                <Badge variant="terracotta" className="text-[11px] font-medium">
                  Privacy-First Analytics
                </Badge>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-foreground mb-3">
                Know when recruiters look. Zero tracking cookies.
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed mb-6">
                Folio tracks basic page views without intrusive tracking pixels, cookies, or banner popups. See total views, referral domains, and country breakdown in your private dashboard.
              </p>

              {/* Stats Simulation */}
              <div className="grid grid-cols-3 gap-3 bg-sand-100 p-4 rounded-[18px] border border-border text-center">
                <div className="bg-card p-3 rounded-[14px] border border-border">
                  <p className="text-xs text-ink-faint">Total Views</p>
                  <p className="font-serif text-2xl font-normal text-foreground mt-0.5">342</p>
                </div>
                <div className="bg-card p-3 rounded-[14px] border border-border">
                  <p className="text-xs text-ink-faint">Top Referrer</p>
                  <p className="font-serif text-sm font-normal text-terracotta-600 mt-1 truncate">linkedin.com</p>
                </div>
                <div className="bg-card p-3 rounded-[14px] border border-border">
                  <p className="text-xs text-ink-faint">Avg View Time</p>
                  <p className="font-serif text-2xl font-normal text-foreground mt-0.5">1m 45s</p>
                </div>
              </div>
            </div>

            <p className="text-xs text-ink-muted mt-6 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-terracotta-500" />
              100% GDPR compliant by design • No cookies stored.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

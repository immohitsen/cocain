import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-sand-100 py-12 text-ink-muted">
      <div className="container mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Tagline */}
        <div className="flex items-center gap-3">
          <div className="h-7 w-7 rounded-[10px] bg-terracotta-500 text-white flex items-center justify-center shadow-subtle">
            <span className="font-serif text-base font-bold italic leading-none">F</span>
          </div>
          <span className="font-serif text-lg font-normal text-foreground">
            Folio
          </span>
          <span className="text-xs text-ink-faint">
            — Personal websites for everyone.
          </span>
        </div>

        {/* Footer Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium">
          <a href="#how-it-works" className="hover:text-foreground transition-colors">
            How it works
          </a>
          <a href="#templates" className="hover:text-foreground transition-colors">
            Templates
          </a>
          <a href="#features" className="hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#pricing" className="hover:text-foreground transition-colors">
            Pricing
          </a>
          <a href="#faq" className="hover:text-foreground transition-colors">
            FAQ
          </a>
        </div>

        {/* Copyright & Privacy Notice */}
        <div className="text-xs text-ink-faint text-center md:text-right">
          <p>© {new Date().getFullYear()} Folio. Privacy-first, no tracking cookies.</p>
        </div>
      </div>
    </footer>
  );
}

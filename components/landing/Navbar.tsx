"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X, Sparkles } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 20;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-2 sm:py-4 px-3 sm:px-6 pointer-events-none will-change-transform transform-gpu">
      <div
        style={{
          backgroundColor: isScrolled ? "rgba(10, 10, 14, 0.82)" : "rgba(10, 10, 14, 0.72)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
        className={`mx-auto pointer-events-auto transition-[border-color,box-shadow,max-width,padding] duration-300 flex items-center justify-between ${isScrolled
          ? "max-w-5xl rounded-full px-4 sm:px-6 py-2 sm:py-2.5 border border-white/25 shadow-[0_16px_45px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.22)]"
          : "max-w-6xl rounded-full px-4 sm:px-8 py-2.5 sm:py-3 border border-white/20 shadow-[0_12px_36px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.18)]"
          }`}
      >
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-serif text-2xl sm:text-2xl font-bold tracking-tight text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.85)] group-hover:text-neutral-200 transition-colors">
              Cocain<span className="text-[#FF4500]">.</span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation Links - High-contrast text with protective micro-shadow */}
        <nav className="hidden md:flex items-center space-x-7 text-xs font-mono uppercase tracking-wider font-semibold">
          <a
            href="#how-it-works"
            className="text-white hover:text-white/80 [text-shadow:0_1px_2px_rgba(0,0,0,0.85)] transition-colors duration-200"
          >
            Process
          </a>
          <a
            href="#works"
            className="text-white hover:text-white/80 [text-shadow:0_1px_2px_rgba(0,0,0,0.85)] transition-colors duration-200"
          >
            Philosophy
          </a>
          <a
            href="#templates"
            className="text-white hover:text-white/80 [text-shadow:0_1px_2px_rgba(0,0,0,0.85)] transition-colors duration-200"
          >
            Templates
          </a>
          <a
            href="#pricing"
            className="text-white hover:text-white/80 [text-shadow:0_1px_2px_rgba(0,0,0,0.85)] transition-colors duration-200"
          >
            Pricing
          </a>
          <a
            href="#faq"
            className="text-white hover:text-white/80 [text-shadow:0_1px_2px_rgba(0,0,0,0.85)] transition-colors duration-200"
          >
            FAQ
          </a>
        </nav>

        {/* CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="/preview"
            className="text-xs font-mono text-white hover:text-white/80 [text-shadow:0_1px_2px_rgba(0,0,0,0.85)] transition-colors px-3 py-1.5 font-medium"
          >
            Preview ↗
          </Link>
          <Link
            href="/new"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-normal bg-gradient-to-b from-[#FF5514] to-[#DF3B00] text-white hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-[0_4px_18px_rgba(255,69,0,0.4),inset_0_1px_0_rgba(255,255,255,0.35)]"
          >
            <span>Start free</span>
            <ArrowRight className="w-3.5 h-3.5 text-white/90" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-1.5 text-neutral-300 hover:text-white focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 mx-auto max-w-sm rounded-3xl bg-[#0C0C0C]/95 backdrop-blur-2xl border border-white/10 p-6 space-y-4 shadow-2xl animate-in fade-in slide-in-from-top-2">
          <nav className="flex flex-col space-y-3.5 text-sm font-medium text-neutral-300 font-mono text-xs uppercase tracking-wider">
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Process</a>
            <a href="#works" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Philosophy</a>
            <a href="#templates" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Templates</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Pricing</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">FAQ</a>
            <Link href="/preview" onClick={() => setMobileMenuOpen(false)} className="text-[#FF4500] hover:text-[#FF6520]">
              Preview Templates ↗
            </Link>
          </nav>
          <div className="pt-2">
            <Link href="/new" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full py-2.5 rounded-full text-xs font-semibold tracking-wide bg-white text-black hover:bg-neutral-200 shadow-md">
                Start Project
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

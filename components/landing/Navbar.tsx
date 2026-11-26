"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X, Sparkles } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 sm:py-5 px-4 sm:px-6">
      <div
        className={`mx-auto transition-all duration-500 flex items-center justify-between ${
          isScrolled
            ? "max-w-5xl rounded-full px-5 sm:px-6 py-2.5 bg-[#080808]/85 backdrop-blur-2xl border border-white/[0.1] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_12px_40px_rgba(0,0,0,0.8)]"
            : "max-w-6xl rounded-full px-6 sm:px-8 py-3.5 bg-[#080808]/60 backdrop-blur-xl border border-white/[0.07] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_8px_30px_rgba(0,0,0,0.5)]"
        }`}
      >
        {/* Brand Logo & YC Badge */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-serif text-2xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-neutral-200 transition-colors">
              Cocain<span className="text-[#FF4500]">.</span>
            </span>
          </Link>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white/[0.04] text-neutral-300 border border-white/[0.08]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500] animate-pulse" />
            YC v1
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-7 text-xs font-mono uppercase tracking-wider text-neutral-400">
          <a
            href="#how-it-works"
            className="hover:text-white transition-colors duration-200"
          >
            Process
          </a>
          <a
            href="#works"
            className="hover:text-white transition-colors duration-200"
          >
            Philosophy
          </a>
          <a
            href="#templates"
            className="hover:text-white transition-colors duration-200"
          >
            Templates
          </a>
          <a
            href="#pricing"
            className="hover:text-white transition-colors duration-200"
          >
            Pricing
          </a>
          <a
            href="#faq"
            className="hover:text-white transition-colors duration-200"
          >
            FAQ
          </a>
        </nav>

        {/* CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="/preview"
            className="text-xs font-mono text-neutral-400 hover:text-white transition-colors px-3 py-1.5"
          >
            Preview ↗
          </Link>
          <Link
            href="/new"
            className="inline-flex items-center justify-center px-5 py-2 rounded-full text-xs font-semibold tracking-wide bg-white text-black hover:bg-neutral-100 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
          >
            Start Project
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

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X, LayoutDashboard } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  /**
   * null = still checking. The nav renders the signed-out CTAs until we know,
   * so a visitor never sees a Dashboard link flash and disappear.
   */
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [isLightSection, setIsLightSection] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setSignedIn(Boolean(data.user)));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) =>
      setSignedIn(Boolean(session?.user))
    );
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    let ticking = false;

    const checkLight = () => {
      const lightElements = document.querySelectorAll('[data-theme="light"]');
      let overLight = false;
      lightElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // Navbar occupies top: 0 to ~72px
        if (rect.top <= 72 && rect.bottom >= 24) {
          overLight = true;
        }
      });
      setIsLightSection(overLight);
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 20;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          checkLight();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Initial check
    checkLight();

    // IntersectionObserver for passive detection
    const lightSections = document.querySelectorAll('[data-theme="light"]');
    const observer = new IntersectionObserver(
      () => {
        checkLight();
      },
      {
        rootMargin: "0px 0px -85% 0px",
        threshold: [0, 0.1, 0.5, 1],
      }
    );

    lightSections.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", checkLight, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkLight);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-2 sm:py-4 px-3 sm:px-6 pointer-events-none will-change-transform transform-gpu">
      <div
        style={{
          backgroundColor: isLightSection
            ? isScrolled
              ? "rgba(250, 249, 246, 0.88)"
              : "rgba(250, 249, 246, 0.78)"
            : isScrolled
            ? "rgba(10, 10, 14, 0.82)"
            : "rgba(10, 10, 14, 0.72)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
        className={`mx-auto pointer-events-auto transition-[background-color,border-color,box-shadow,max-width,padding] duration-300 flex items-center justify-between ${
          isLightSection
            ? isScrolled
              ? "max-w-5xl rounded-full px-4 sm:px-6 py-2 sm:py-2.5 border border-black/15 shadow-[0_16px_40px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)]"
              : "max-w-6xl rounded-full px-4 sm:px-8 py-2.5 sm:py-3 border border-black/10 shadow-[0_12px_32px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.85)]"
            : isScrolled
            ? "max-w-5xl rounded-full px-4 sm:px-6 py-2 sm:py-2.5 border border-white/25 shadow-[0_16px_45px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.22)]"
            : "max-w-6xl rounded-full px-4 sm:px-8 py-2.5 sm:py-3 border border-white/20 shadow-[0_12px_36px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.18)]"
        }`}
      >
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <span
              className={`font-serif text-2xl sm:text-2xl font-bold tracking-tight transition-colors duration-200 ${
                isLightSection
                  ? "text-[#121214] group-hover:text-black"
                  : "text-white group-hover:text-neutral-200 [text-shadow:0_1px_3px_rgba(0,0,0,0.85)]"
              }`}
            >
              Cocain<span className="text-[#FF4500]">.</span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-7 text-xs font-mono uppercase tracking-wider font-semibold">
          <a
            href="#how-it-works"
            className={`transition-colors duration-200 ${
              isLightSection
                ? "text-[#121214]/80 hover:text-black"
                : "text-neutral-200 hover:text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.85)]"
            }`}
          >
            Process
          </a>
          <a
            href="#works"
            className={`transition-colors duration-200 ${
              isLightSection
                ? "text-[#121214]/80 hover:text-black"
                : "text-neutral-200 hover:text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.85)]"
            }`}
          >
            Philosophy
          </a>
          <Link
            href="/templates"
            className={`transition-colors duration-200 ${
              isLightSection
                ? "text-[#121214]/80 hover:text-black"
                : "text-neutral-200 hover:text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.85)]"
            }`}
          >
            Templates
          </Link>
          <a
            href="#pricing"
            className={`transition-colors duration-200 ${
              isLightSection
                ? "text-[#121214]/80 hover:text-black"
                : "text-neutral-200 hover:text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.85)]"
            }`}
          >
            Pricing
          </a>
          <a
            href="#faq"
            className={`transition-colors duration-200 ${
              isLightSection
                ? "text-[#121214]/80 hover:text-black"
                : "text-neutral-200 hover:text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.85)]"
            }`}
          >
            FAQ
          </a>
        </nav>

        {/* CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href={signedIn ? "/dashboard" : "/login"}
            className={`inline-flex items-center gap-1.5 text-xs font-mono transition-colors px-3 py-1.5 font-medium ${
              isLightSection
                ? "text-[#121214]/80 hover:text-black"
                : "text-neutral-200 hover:text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.85)]"
            }`}
          >
            {signedIn && <LayoutDashboard className="h-3.5 w-3.5" />}
            {signedIn ? "Dashboard" : "Sign in"}
          </Link>
          <Link
            href={signedIn ? "/new" : "/signup"}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-normal bg-gradient-to-b from-[#FF5514] to-[#DF3B00] text-white hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-[0_4px_18px_rgba(255,69,0,0.4),inset_0_1px_0_rgba(255,255,255,0.35)]"
          >
            <span>{signedIn ? "New portfolio" : "Get started"}</span>
            <ArrowRight className="w-3.5 h-3.5 text-white/90" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-1.5 focus:outline-none transition-colors ${
            isLightSection ? "text-[#121214] hover:text-black" : "text-neutral-300 hover:text-white"
          }`}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden mt-3 mx-auto max-w-sm rounded-3xl bg-[#0C0C0C]/95 backdrop-blur-2xl border border-white/10 p-6 space-y-4 shadow-2xl animate-in fade-in slide-in-from-top-2">
          <nav className="flex flex-col space-y-3.5 text-sm font-medium text-neutral-300 font-mono text-xs uppercase tracking-wider">
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Process</a>
            <a href="#works" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Philosophy</a>
            <Link href="/templates" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Templates</Link>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Pricing</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">FAQ</a>
            <Link href={signedIn ? "/dashboard" : "/login"} onClick={() => setMobileMenuOpen(false)} className="text-[#FF4500] hover:text-[#FF6520]">
                {signedIn ? "Dashboard" : "Sign in"}
              </Link>
          </nav>
          <div className="pt-2">
            <Link href={signedIn ? "/new" : "/signup"} onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full py-2.5 rounded-full text-xs font-semibold tracking-wide bg-white text-black hover:bg-neutral-200 shadow-md">
                {signedIn ? "New portfolio" : "Get started"}
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

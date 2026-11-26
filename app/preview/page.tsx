"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PortfolioData } from "@/lib/schema";
import {
  elenaPortfolioData,
  marcusPortfolioData,
  priyaPortfolioData,
  samplePortfolios,
  SamplePortfolio,
} from "@/lib/mock-data";
import { TemplateRenderer } from "@/components/templates/TemplateRenderer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Layout,
  Grid,
  Clock,
  Smartphone,
  Tablet,
  Monitor,
  Palette,
  ArrowLeft,
  Eye,
  Sliders,
  Check,
  RotateCcw,
} from "lucide-react";

const ACCENT_COLORS = [
  { name: "Terracotta", hex: "#C85A32" },
  { name: "Warm Amber", hex: "#D97706" },
  { name: "Cobalt Blue", hex: "#2563EB" },
  { name: "Emerald", hex: "#059669" },
  { name: "Plum", hex: "#7E22CE" },
  { name: "Deep Ink", hex: "#1A1816" },
];

export default function PreviewPage() {
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("elena");
  const [activeTemplate, setActiveTemplate] = useState<"quiet" | "bento" | "timeline">("quiet");
  const [viewportMode, setViewportMode] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [accentColor, setAccentColor] = useState<string>("#C85A32");
  const [hiddenSections, setHiddenSections] = useState<string[]>([]);

  // Find active baseline data
  const baseData =
    samplePortfolios.find((p: SamplePortfolio) => p.id === selectedPersonaId)?.data || elenaPortfolioData;

  // Construct live working PortfolioData
  const previewData: PortfolioData = {
    ...baseData,
    settings: {
      ...baseData.settings,
      template: activeTemplate,
      accentColor: accentColor,
      hiddenSections: hiddenSections,
    },
  };

  const toggleSection = (section: string) => {
    setHiddenSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const allSections = ["experience", "projects", "education", "skills", "extras"];

  return (
    <div className="min-h-screen bg-sand-200 text-foreground flex flex-col font-sans antialiased">
      {/* ================================================================== */}
      {/* Top Interactive Controls Toolbar */}
      {/* ================================================================== */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-soft px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Brand & Persona Switcher */}
          <div className="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-start">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Link>

            <div className="h-4 w-px bg-border hidden sm:block" />

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-ink-faint uppercase font-mono">Sample:</span>
              <div className="flex items-center gap-1 bg-sand-100 p-1 rounded-xl border border-border">
                {samplePortfolios.map((p: SamplePortfolio) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSelectedPersonaId(p.id);
                      setActiveTemplate(p.data.settings.template);
                      setAccentColor(p.data.settings.accentColor);
                      setHiddenSections([]);
                    }}
                    className={`text-xs px-3 py-1 rounded-lg font-medium transition-all ${
                      selectedPersonaId === p.id
                        ? "bg-card text-foreground shadow-subtle font-semibold"
                        : "text-ink-muted hover:text-foreground"
                    }`}
                  >
                    {p.data.profile.fullName.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Template Switcher */}
          <div className="flex items-center gap-1.5 bg-sand-100 p-1 rounded-xl border border-border">
            <button
              onClick={() => setActiveTemplate("quiet")}
              className={`flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-lg font-medium transition-all ${
                activeTemplate === "quiet"
                  ? "bg-card text-foreground shadow-subtle font-semibold"
                  : "text-ink-muted hover:text-foreground"
              }`}
            >
              <Layout className="h-3.5 w-3.5 text-terracotta-500" />
              <span>Quiet</span>
            </button>

            <button
              onClick={() => setActiveTemplate("bento")}
              className={`flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-lg font-medium transition-all ${
                activeTemplate === "bento"
                  ? "bg-card text-foreground shadow-subtle font-semibold"
                  : "text-ink-muted hover:text-foreground"
              }`}
            >
              <Grid className="h-3.5 w-3.5 text-blue-500" />
              <span>Bento</span>
            </button>

            <button
              onClick={() => setActiveTemplate("timeline")}
              className={`flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-lg font-medium transition-all ${
                activeTemplate === "timeline"
                  ? "bg-card text-foreground shadow-subtle font-semibold"
                  : "text-ink-muted hover:text-foreground"
              }`}
            >
              <Clock className="h-3.5 w-3.5 text-emerald-500" />
              <span>Timeline</span>
            </button>
          </div>

          {/* Accent Palette & Viewport Device Switcher */}
          <div className="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-end">
            {/* Accent Color Pills */}
            <div className="flex items-center gap-1.5">
              {ACCENT_COLORS.map((col) => (
                <button
                  key={col.hex}
                  onClick={() => setAccentColor(col.hex)}
                  title={col.name}
                  className="h-6 w-6 rounded-full border-2 transition-transform hover:scale-110 flex items-center justify-center"
                  style={{
                    backgroundColor: col.hex,
                    borderColor: accentColor === col.hex ? "#1A1816" : "transparent",
                  }}
                  aria-label={`Set accent color to ${col.name}`}
                >
                  {accentColor === col.hex && <Check className="h-3 w-3 text-white" />}
                </button>
              ))}
            </div>

            <div className="h-4 w-px bg-border" />

            {/* Viewport Width Toggle */}
            <div className="flex items-center gap-1 bg-sand-100 p-1 rounded-xl border border-border">
              <button
                onClick={() => setViewportMode("desktop")}
                title="Desktop View"
                className={`p-1.5 rounded-lg transition-colors ${
                  viewportMode === "desktop"
                    ? "bg-card text-foreground shadow-subtle"
                    : "text-ink-faint hover:text-foreground"
                }`}
                aria-label="Desktop viewport"
              >
                <Monitor className="h-4 w-4" />
              </button>

              <button
                onClick={() => setViewportMode("tablet")}
                title="Tablet View (768px)"
                className={`p-1.5 rounded-lg transition-colors ${
                  viewportMode === "tablet"
                    ? "bg-card text-foreground shadow-subtle"
                    : "text-ink-faint hover:text-foreground"
                }`}
                aria-label="Tablet viewport"
              >
                <Tablet className="h-4 w-4" />
              </button>

              <button
                onClick={() => setViewportMode("mobile")}
                title="Mobile View (375px)"
                className={`p-1.5 rounded-lg transition-colors ${
                  viewportMode === "mobile"
                    ? "bg-card text-foreground shadow-subtle"
                    : "text-ink-faint hover:text-foreground"
                }`}
                aria-label="Mobile viewport"
              >
                <Smartphone className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Sub-bar: Section Visibility Testing (Graceful Empty Verification) */}
        <div className="max-w-7xl mx-auto pt-2.5 mt-2.5 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] text-ink-faint">Test section hiding:</span>
            {allSections.map((sec) => {
              const isHidden = hiddenSections.includes(sec);
              return (
                <button
                  key={sec}
                  onClick={() => toggleSection(sec)}
                  className={`capitalize px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition-colors ${
                    isHidden
                      ? "bg-sand-100 border-dashed border-border text-ink-faint line-through"
                      : "bg-card border-border text-foreground"
                  }`}
                >
                  {sec}
                </button>
              );
            })}
          </div>

          {hiddenSections.length > 0 && (
            <button
              onClick={() => setHiddenSections([])}
              className="inline-flex items-center gap-1 text-[11px] text-terracotta-600 hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              Reset all sections
            </button>
          )}
        </div>
      </header>

      {/* ================================================================== */}
      {/* Live Responsive Preview Viewport Canvas */}
      {/* ================================================================== */}
      <main className="flex-1 p-4 sm:p-8 flex items-center justify-center overflow-auto">
        <div
          className={`transition-all duration-300 overflow-hidden ${
            viewportMode === "desktop"
              ? "w-full max-w-6xl shadow-elevated rounded-[28px] border border-border"
              : viewportMode === "tablet"
              ? "w-[768px] shadow-elevated rounded-[28px] border-4 border-card"
              : "w-[375px] shadow-elevated rounded-[36px] border-8 border-card"
          }`}
        >
          {/* Browser Chrome Header for Tablet & Mobile Frame */}
          {viewportMode !== "desktop" && (
            <div className="bg-sand-100 border-b border-border px-4 py-2 flex items-center justify-between text-[11px] font-mono text-ink-muted">
              <span>{viewportMode === "tablet" ? "iPad Pro • 768px" : "iPhone • 375px"}</span>
              <span className="truncate">folio.app/{previewData.profile.fullName.toLowerCase().replace(/\s+/g, "")}</span>
            </div>
          )}

          {/* Actual Template Render */}
          <div className="bg-background">
            <TemplateRenderer data={previewData} />
          </div>
        </div>
      </main>
    </div>
  );
}

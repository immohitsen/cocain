"use client";

import Link from "next/link";
import { TemplateId } from "@/lib/schema";
import { ArrowLeft, Check, Smartphone, Tablet, Monitor, Share2, ExternalLink, Sparkles } from "lucide-react";
import { AVAILABLE_TEMPLATES } from "@/components/templates/registry";

interface EditorHeaderProps {
  template: TemplateId;
  onTemplateChange: (template: TemplateId) => void;
  viewportMode: "desktop" | "tablet" | "mobile";
  onViewportChange: (mode: "desktop" | "tablet" | "mobile") => void;
  isSaving?: boolean;
  onPublishClick: () => void;
}

export function EditorHeader({
  template,
  onTemplateChange,
  viewportMode,
  onViewportChange,
  isSaving = false,
  onPublishClick,
}: EditorHeaderProps) {
  return (
    <header className="h-16 border-b border-border bg-[#080808]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between shrink-0 z-40">
      {/* Left: Brand & Return */}
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="p-2 -ml-2 text-neutral-400 hover:text-white rounded-xl hover:bg-white/5 transition-colors"
          title="Return to homepage"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>

        <Link href="/" className="font-serif text-lg font-bold tracking-tight text-white flex items-center gap-1">
          Cocain<span className="text-[#FF4500]">.</span>
        </Link>

        {/* Auto-save Status Pill */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-neutral-400">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isSaving
                ? "bg-amber-400 animate-pulse"
                : "bg-emerald-400"
            }`}
          />
          <span>{isSaving ? "Saving draft..." : "Auto-saved"}</span>
        </div>
      </div>

      {/* Center: Device Viewport Controls & Template Switcher */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Template Segmented Control */}
        <div className="hidden md:inline-flex p-1 rounded-full bg-[#111111] border border-white/[0.08] text-xs font-mono">
          {AVAILABLE_TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => onTemplateChange(t.id)}
              className={`px-3 py-1 rounded-full capitalize transition-all ${
                template === t.id
                  ? "bg-white text-black font-semibold shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        {/* Device Viewport Mode Toggles */}
        <div className="inline-flex p-1 rounded-full bg-[#111111] border border-white/[0.08] text-neutral-400">
          <button
            onClick={() => onViewportChange("desktop")}
            className={`p-1.5 rounded-full transition-colors ${
              viewportMode === "desktop"
                ? "bg-white/15 text-white"
                : "hover:text-white"
            }`}
            title="Desktop view (100%)"
          >
            <Monitor className="h-4 w-4" />
          </button>
          <button
            onClick={() => onViewportChange("tablet")}
            className={`p-1.5 rounded-full transition-colors ${
              viewportMode === "tablet"
                ? "bg-white/15 text-white"
                : "hover:text-white"
            }`}
            title="Tablet view (768px)"
          >
            <Tablet className="h-4 w-4" />
          </button>
          <button
            onClick={() => onViewportChange("mobile")}
            className={`p-1.5 rounded-full transition-colors ${
              viewportMode === "mobile"
                ? "bg-white/15 text-white"
                : "hover:text-white"
            }`}
            title="Mobile view (375px)"
          >
            <Smartphone className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Right: Publish CTA */}
      <div className="flex items-center gap-3">
        <Link
          href="/preview"
          target="_blank"
          className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-white transition-colors px-2 py-1"
        >
          <span>Preview</span>
          <ExternalLink className="h-3 w-3" />
        </Link>

        <button
          onClick={onPublishClick}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FF4500] hover:bg-[#E03E00] text-white text-xs font-mono uppercase tracking-wider font-semibold shadow-[0_0_20px_rgba(255,69,0,0.35)] transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Share2 className="h-3.5 w-3.5" />
          <span>Publish</span>
        </button>
      </div>
    </header>
  );
}

"use client";

import React from "react";
import { Settings, ThemeMode } from "@/lib/schema";
import { AVAILABLE_TEMPLATES } from "@/components/templates/registry";
import { Palette, Eye, EyeOff, ArrowUp, ArrowDown, Check, Type } from "lucide-react";

interface SettingsFormProps {
  data: Settings;
  onChange: (updated: Settings) => void;
}

const THEME_OPTIONS: { id: ThemeMode; label: string; hint: string }[] = [
  { id: "light", label: "Light", hint: "Always light" },
  { id: "dark", label: "Dark", hint: "Always dark" },
  { id: "system", label: "System", hint: "Follows the visitor" },
];

const ACCENTS = [
  { name: "Terracotta (Default)", hex: "#C85A32" },
  { name: "Electric Orange", hex: "#FF4500" },
  { name: "Emerald Sage", hex: "#10B981" },
  { name: "Cobalt Blue", hex: "#2563EB" },
  { name: "Violet Slate", hex: "#7C3AED" },
  { name: "Obsidian Ink", hex: "#1A1816" },
];

const ALL_SECTIONS: { id: string; label: string }[] = [
  { id: "experience", label: "Work Experience" },
  { id: "projects", label: "Selected Projects" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills & Capabilities" },
  { id: "extras", label: "Honors & Certifications" },
];

export function SettingsForm({ data, onChange }: SettingsFormProps) {
  const handleUpdate = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    onChange({
      ...data,
      [key]: value,
    });
  };

  const toggleSectionHidden = (sectionId: string) => {
    const isHidden = data.hiddenSections.includes(sectionId);
    const updated = isHidden
      ? data.hiddenSections.filter((id) => id !== sectionId)
      : [...data.hiddenSections, sectionId];
    handleUpdate("hiddenSections", updated);
  };

  const moveSection = (index: number, direction: "up" | "down") => {
    const order = [...data.sectionOrder];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= order.length) return;

    const temp = order[index];
    order[index] = order[targetIndex];
    order[targetIndex] = temp;
    handleUpdate("sectionOrder", order);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl font-normal text-foreground">
          Theme &amp; Layout Settings
        </h2>
        <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
          Customize your template styling, accent hue, and rearrange section hierarchy.
        </p>
      </div>

      {/* 1. Template Choice */}
      <div className="space-y-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          Active Template
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {AVAILABLE_TEMPLATES.map((tmpl) => {
            const Icon = tmpl.icon;
            const isSelected = data.template === tmpl.id;
            return (
              <div
                key={tmpl.id}
                onClick={() => handleUpdate("template", tmpl.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? "border-[#FF4500] bg-[#FF4500]/5 shadow-subtle"
                    : "border-border bg-card hover:border-border/80"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`h-5 w-5 ${isSelected ? "text-[#FF4500]" : "text-neutral-400"}`} />
                    {isSelected && <Check className="h-4 w-4 text-[#FF4500]" />}
                  </div>
                  <h4 className="font-serif text-lg font-normal text-foreground">
                    {tmpl.name}
                  </h4>
                  <p className="text-[11px] text-neutral-400 mt-1 leading-relaxed">
                    {tmpl.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Colour scheme */}
      <div className="space-y-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          Colour Scheme
        </label>
        <div className="grid grid-cols-3 gap-3">
          {THEME_OPTIONS.map((opt) => {
            const isSelected = (data.theme ?? "system") === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleUpdate("theme", opt.id)}
                className={`p-3 rounded-2xl border text-left transition-all duration-200 ${
                  isSelected
                    ? "border-[#FF4500] bg-[#FF4500]/5 shadow-subtle"
                    : "border-border bg-card hover:border-border/80"
                }`}
              >
                <span className="block text-sm font-medium text-foreground">{opt.label}</span>
                <span className="block text-[11px] text-neutral-400 mt-0.5">{opt.hint}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Accent Color Palette */}
      <div className="space-y-3 pt-4 border-t border-border">
        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
          <Palette className="h-3.5 w-3.5 text-[#FF4500]" />
          Accent Color
        </label>
        <div className="flex flex-wrap gap-3">
          {ACCENTS.map((accent) => {
            const isSelected = data.accentColor.toLowerCase() === accent.hex.toLowerCase();
            return (
              <button
                key={accent.hex}
                type="button"
                onClick={() => handleUpdate("accentColor", accent.hex)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all ${
                  isSelected
                    ? "border-foreground bg-card shadow-subtle"
                    : "border-border bg-card/60 hover:border-border/90 text-neutral-400"
                }`}
              >
                <span
                  className="h-4 w-4 rounded-full border border-black/10 shadow-inner shrink-0"
                  style={{ backgroundColor: accent.hex }}
                />
                <span>{accent.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Section Visibility & Order */}
      <div className="space-y-3 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Section Hierarchy &amp; Visibility
          </label>
          <span className="text-[11px] text-[#8A8A8A]">
            Use arrows to reorder
          </span>
        </div>

        <div className="space-y-2">
          {data.sectionOrder.map((sectionId, idx) => {
            const sectionInfo = ALL_SECTIONS.find((s) => s.id === sectionId);
            if (!sectionInfo) return null;
            const isHidden = data.hiddenSections.includes(sectionId);

            return (
              <div
                key={sectionId}
                className={`p-3 rounded-2xl border flex items-center justify-between transition-colors ${
                  isHidden
                    ? "border-dashed border-border/70 bg-card/40 opacity-60"
                    : "border-border bg-card shadow-subtle"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-[#8A8A8A] w-4">
                    {idx + 1}.
                  </span>
                  <span className="text-xs font-semibold text-foreground">
                    {sectionInfo.label}
                  </span>
                  {isHidden && (
                    <span className="text-[10px] font-mono text-[#8A8A8A] bg-white/[0.08] px-2 py-0.5 rounded-full">
                      Hidden
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveSection(idx, "up")}
                    disabled={idx === 0}
                    className="p-1.5 text-neutral-400 hover:text-foreground disabled:opacity-30 rounded-lg hover:bg-white/[0.07] transition-colors"
                    aria-label="Move section up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSection(idx, "down")}
                    disabled={idx === data.sectionOrder.length - 1}
                    className="p-1.5 text-neutral-400 hover:text-foreground disabled:opacity-30 rounded-lg hover:bg-white/[0.07] transition-colors"
                    aria-label="Move section down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSectionHidden(sectionId)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isHidden
                        ? "text-[#FF4500] hover:text-[#FF6A33] hover:bg-[#FF4500]/15"
                        : "text-neutral-400 hover:text-foreground hover:bg-white/[0.07]"
                    }`}
                    aria-label={isHidden ? "Show section" : "Hide section"}
                  >
                    {isHidden ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

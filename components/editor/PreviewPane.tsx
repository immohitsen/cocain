"use client";

import React from "react";
import { PortfolioData } from "@/lib/schema";
import { TemplateRenderer } from "@/components/templates/TemplateRenderer";
import { Globe, RefreshCw, Smartphone, Tablet, Monitor } from "lucide-react";

interface PreviewPaneProps {
  data: PortfolioData;
  viewportMode: "desktop" | "tablet" | "mobile";
  slug?: string;
}

export function PreviewPane({
  data,
  viewportMode,
  slug = "preview",
}: PreviewPaneProps) {
  const getContainerWidth = () => {
    switch (viewportMode) {
      case "mobile":
        return "max-w-[375px]";
      case "tablet":
        return "max-w-[768px]";
      case "desktop":
      default:
        return "max-w-full";
    }
  };

  const getContainerPadding = () => {
    return viewportMode === "desktop" ? "p-0" : "p-4 sm:p-6";
  };

  return (
    <div
      className={`h-full w-full bg-[#050505] flex flex-col items-center justify-start overflow-y-auto ${getContainerPadding()} transition-all duration-300`}
    >
      {/* Device Frame */}
      <div
        className={`w-full ${getContainerWidth()} min-h-full flex flex-col transition-all duration-300 ${
          viewportMode !== "desktop"
            ? "rounded-[32px] border-2 border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden my-auto"
            : ""
        }`}
      >
        {/* Browser Device Chrome (shown for tablet/mobile or optional on desktop) */}
        {viewportMode !== "desktop" && (
          <div className="bg-[#0D0D0D] border-b border-white/[0.08] px-4 py-2.5 flex items-center justify-between shrink-0 select-none">
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
              <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
              <div className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.06] text-[11px] font-mono text-neutral-400">
              <Globe className="h-3 w-3 text-[#FF4500]" />
              <span className="truncate max-w-[180px]">
                {slug || "preview"}.cocain.in
              </span>
            </div>

            <div className="text-[10px] font-mono text-neutral-500 uppercase">
              {viewportMode}
            </div>
          </div>
        )}

        {/* Live Template Content */}
        <div className="flex-1 bg-background text-foreground overflow-y-auto">
          <TemplateRenderer data={data} />
        </div>
      </div>
    </div>
  );
}

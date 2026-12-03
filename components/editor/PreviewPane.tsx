"use client";

import { PortfolioData } from "@/lib/schema";
import { TemplateRenderer } from "@/components/templates/TemplateRenderer";
import { Globe } from "lucide-react";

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
      className={`editor-scroll h-full w-full bg-[#050505] flex flex-col items-center justify-start overflow-y-auto ${getContainerPadding()} transition-all duration-300`}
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

            <div className="text-[10px] font-mono text-[#8A8A8A] uppercase">
              {viewportMode}
            </div>
          </div>
        )}

        {/* Live Template Content.
            mode="preview" matters: in "public" the template's dock is
            position:fixed, so its backdrop spans the whole window and bleeds a
            pale strip across the editor's form panel. "preview" makes the dock
            sticky and its backdrop absolute, confining both to this pane. */}
        <div className="tpl-force-light editor-scroll relative flex-1 overflow-y-auto bg-white">
          <TemplateRenderer data={data} mode="preview" />
        </div>
      </div>
    </div>
  );
}

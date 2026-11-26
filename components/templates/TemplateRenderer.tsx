import React from "react";
import { PortfolioData } from "@/lib/schema";
import { QuietTemplate } from "./QuietTemplate";
import { BentoTemplate } from "./BentoTemplate";
import { TimelineTemplate } from "./TimelineTemplate";

interface TemplateRendererProps {
  data: PortfolioData;
}

/**
 * Unified template dispatcher that renders the selected template
 * from canonical PortfolioData with graceful fallback.
 */
export function TemplateRenderer({ data }: TemplateRendererProps) {
  const templateId = data.settings?.template || "quiet";

  switch (templateId) {
    case "bento":
      return <BentoTemplate data={data} />;
    case "timeline":
      return <TimelineTemplate data={data} />;
    case "quiet":
    default:
      return <QuietTemplate data={data} />;
  }
}

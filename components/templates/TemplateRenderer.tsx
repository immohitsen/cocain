import type { PortfolioData } from "@/lib/schema";
import { getTemplate, type TemplateMode } from "./registry";

interface TemplateRendererProps {
  data: PortfolioData;
  /** Defaults to the id stored on the portfolio, then to the registry default. */
  templateId?: string;
  mode?: TemplateMode;
}

/**
 * Thin dispatcher: look the template up in the registry and render it.
 *
 * Unknown or retired ids fall back to the default rather than rendering
 * nothing, so an older stored row never breaks a published page.
 */
export function TemplateRenderer({ data, templateId, mode = "public" }: TemplateRendererProps) {
  const Template = getTemplate(templateId ?? data.settings?.template).Component;
  return <Template data={data} mode={mode} />;
}

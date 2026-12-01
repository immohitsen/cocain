import type { ComponentType } from "react";
import { Terminal, type LucideIcon } from "lucide-react";
import type { PortfolioData } from "@/lib/schema";
import { TEMPLATE_IDS, DEFAULT_TEMPLATE_ID, type TemplateId } from "./ids";
import { MagicTemplate } from "./magic";

/**
 * Template registry.
 *
 * Templates receive the canonical `PortfolioData` from lib/schema.ts. A template
 * that wants a different internal shape adapts it itself (see magic/adapter.ts),
 * so storage, the editor and the API only ever know the one contract.
 *
 * To add a template: create `<name>/index.tsx` exporting
 * `({ data, mode }) => JSX`, then add one entry below.
 */

export type TemplateMode = "public" | "preview";

export interface TemplateProps {
  data: PortfolioData;
  /** "preview" = rendered inside the editor pane (navbar becomes sticky instead of fixed). */
  mode?: TemplateMode;
}

export interface TemplateDef {
  id: TemplateId;
  name: string;
  version: number;
  /** Who it suits, one line — used by the editor picker and the showcase. */
  audience: string;
  /** Longer description for the editor's settings panel. */
  description: string;
  /** The template's own page background, so a preview frame matches before it paints. */
  ground: string;
  icon: LucideIcon;
  thumbnail?: string;
  Component: ComponentType<TemplateProps>;
  /** false hides it from the pickers while keeping it renderable for anyone on it. */
  available: boolean;
}

export const templates: Record<TemplateId, TemplateDef> = {
  magic: {
    id: "magic",
    name: "Magic",
    version: 1,
    audience: "Developers, students, new grads",
    description:
      "Centred single-column resume with company logos, a project grid and an achievements timeline. Light and dark.",
    ground: "#FFFFFF",
    icon: Terminal,
    thumbnail: "/templates/magic/thumbnail.png",
    Component: MagicTemplate,
    available: true,
  },
};

export { TEMPLATE_IDS, DEFAULT_TEMPLATE_ID };
export type { TemplateId };

/** Falls back to the default rather than throwing on unknown/retired ids. */
export function getTemplate(id: string | undefined): TemplateDef {
  return (templates as Record<string, TemplateDef>)[id ?? ""] ?? templates.magic;
}

/** All templates, in the order ids.ts declares them. */
export const TEMPLATES: TemplateDef[] = TEMPLATE_IDS.map((id) => templates[id]);

/** The ones a user may pick right now. */
export const AVAILABLE_TEMPLATES: TemplateDef[] = TEMPLATES.filter((t) => t.available);

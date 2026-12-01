"use client";

// Live preview inside your editor. Pass the form's current (draft) value as `draft`.
// No API round-trip: the same template component renders the unsaved data.
import { useMemo } from "react";
import { parsePortfolio, type PortfolioInput } from "@/templates/schema";
import { getTemplate } from "@/templates/registry";

export function PreviewPane({ draft, templateId = "magic" }: { draft: PortfolioInput; templateId?: string }) {
  const parsed = useMemo(() => parsePortfolio(draft), [draft]);
  const { Component } = getTemplate(templateId);

  if (!parsed.success) {
    return <div className="p-6 text-sm text-red-500">Fix the highlighted fields to see the preview.</div>;
  }

  return (
    // the scroll container — the template's navbar is `sticky` in preview mode
    <div className="h-full overflow-y-auto rounded-xl border">
      <Component data={parsed.data} mode="preview" />
    </div>
  );
}

// Minimal editor demo: form on the left, live template on the right.
// In the real app, load the user's draft from your API and autosave on change.
"use client";

import { useState } from "react";
import { demoData } from "@/templates/magic/demo-data";
import type { PortfolioInput } from "@/templates/schema";
import { PreviewPane } from "./preview-pane";

export default function EditorPage() {
  const [draft, setDraft] = useState<PortfolioInput>(demoData);

  return (
    <div className="grid h-screen grid-cols-[360px_1fr] gap-4 p-4">
      <form className="space-y-3 overflow-y-auto text-sm">
        <label className="block">
          Name
          <input
            className="mt-1 w-full rounded border px-2 py-1"
            value={draft.basics.name}
            onChange={(e) => setDraft({ ...draft, basics: { ...draft.basics, name: e.target.value } })}
          />
        </label>
        <label className="block">
          Headline
          <input
            className="mt-1 w-full rounded border px-2 py-1"
            value={draft.basics.headline ?? ""}
            onChange={(e) => setDraft({ ...draft, basics: { ...draft.basics, headline: e.target.value } })}
          />
        </label>
        <label className="block">
          About (markdown)
          <textarea
            rows={8}
            className="mt-1 w-full rounded border px-2 py-1"
            value={draft.basics.summary ?? ""}
            onChange={(e) => setDraft({ ...draft, basics: { ...draft.basics, summary: e.target.value } })}
          />
        </label>
      </form>
      <PreviewPane draft={draft} />
    </div>
  );
}

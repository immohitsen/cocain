"use client";

import { useState } from "react";
import { Experience } from "@/lib/schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, ChevronDown, ChevronUp, Briefcase } from "lucide-react";

interface ExperienceFormProps {
  data: Experience[];
  onChange: (updated: Experience[]) => void;
}

export function ExperienceForm({ data, onChange }: ExperienceFormProps) {
  const [expandedId, setExpandedId] = useState<string | null>(data[0]?.id || null);

  const handleAdd = () => {
    const newEntry: Experience = {
      id: "exp-" + Date.now(),
      role: "",
      company: "",
      start: "",
      end: null,
      description: "",
      highlights: [],
    };
    onChange([newEntry, ...data]);
    setExpandedId(newEntry.id);
  };

  const handleUpdate = (id: string, updated: Partial<Experience>) => {
    onChange(
      data.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const handleRemove = (id: string) => {
    onChange(data.filter((item) => item.id !== id));
  };

  const handleAddHighlight = (id: string) => {
    const item = data.find((x) => x.id === id);
    if (!item) return;
    handleUpdate(id, {
      highlights: [...item.highlights, ""],
    });
  };

  const handleUpdateHighlight = (id: string, index: number, value: string) => {
    const item = data.find((x) => x.id === id);
    if (!item) return;
    const nextHighlights = [...item.highlights];
    nextHighlights[index] = value;
    handleUpdate(id, { highlights: nextHighlights });
  };

  const handleRemoveHighlight = (id: string, index: number) => {
    const item = data.find((x) => x.id === id);
    if (!item) return;
    handleUpdate(id, {
      highlights: item.highlights.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-normal text-foreground">
            Work Experience
          </h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Highlight your employment history, promotions, and major outcomes.
          </p>
        </div>
        <Button
          type="button"
          variant="terracotta"
          size="sm"
          onClick={handleAdd}
          className="gap-1.5"
        >
          <Plus className="h-4 w-4" />
          <span>Add Experience</span>
        </Button>
      </div>

      {data.length === 0 ? (
        <div className="rounded-[24px] border border-dashed border-border p-8 text-center space-y-3 bg-sand-100/50">
          <div className="h-10 w-10 rounded-full bg-sand-200 text-ink-muted flex items-center justify-center mx-auto">
            <Briefcase className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium text-foreground">No experience entries yet</p>
          <p className="text-xs text-ink-muted max-w-sm mx-auto">
            Add full-time jobs, internships, freelance contracts, or leadership roles.
          </p>
          <Button variant="outline" size="sm" onClick={handleAdd} className="gap-1.5">
            <Plus className="h-3.5 w-3.5" />
            <span>Add your first role</span>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {data.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            const isCurrent = item.end === null;

            return (
              <div
                key={item.id}
                className="rounded-[20px] border border-border bg-card shadow-subtle overflow-hidden transition-all"
              >
                {/* Header summary row */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="p-4 sm:p-5 flex items-center justify-between cursor-pointer hover:bg-sand-100/40 select-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-xl bg-sand-200 text-ink-muted flex items-center justify-center font-mono text-xs font-semibold">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">
                        {item.role || "Untitled Role"}
                      </h3>
                      <p className="text-xs text-ink-muted">
                        {item.company || "Company not set"} • {item.start || "Start"} – {isCurrent ? "Present" : item.end || "End"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemove(item.id);
                      }}
                      className="p-1.5 text-ink-faint hover:text-red-600 rounded-lg transition-colors"
                      aria-label="Delete entry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-ink-muted" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-ink-muted" />
                    )}
                  </div>
                </div>

                {/* Expanded Form Fields */}
                {isExpanded && (
                  <div className="p-4 sm:p-6 pt-0 border-t border-border/70 space-y-4 animate-in fade-in duration-200">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                          Job Title <span className="text-terracotta-500">*</span>
                        </label>
                        <Input
                          value={item.role}
                          onChange={(e) => handleUpdate(item.id, { role: e.target.value })}
                          placeholder="e.g. Lead Product Marketer"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                          Company / Organization <span className="text-terracotta-500">*</span>
                        </label>
                        <Input
                          value={item.company}
                          onChange={(e) => handleUpdate(item.id, { company: e.target.value })}
                          placeholder="e.g. Aether Labs"
                        />
                      </div>
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                          Start Date <span className="text-terracotta-500">*</span>
                        </label>
                        <Input
                          value={item.start}
                          onChange={(e) => handleUpdate(item.id, { start: e.target.value })}
                          placeholder="e.g. 2023 or Jan 2023"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                            End Date
                          </label>
                          <label className="flex items-center gap-1.5 text-xs text-ink-muted cursor-pointer">
                            <input
                              type="checkbox"
                              checked={isCurrent}
                              onChange={(e) =>
                                handleUpdate(item.id, { end: e.target.checked ? null : "2024" })
                              }
                              className="rounded text-terracotta-600 focus:ring-terracotta-500"
                            />
                            <span>Currently working here</span>
                          </label>
                        </div>
                        <Input
                          disabled={isCurrent}
                          value={isCurrent ? "Present" : item.end || ""}
                          onChange={(e) => handleUpdate(item.id, { end: e.target.value })}
                          placeholder="e.g. 2024 or Present"
                        />
                      </div>
                    </div>

                    {/* Company logo */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        Company Logo URL
                      </label>
                      <Input
                        value={item.logoUrl || ""}
                        onChange={(e) => handleUpdate(item.id, { logoUrl: e.target.value })}
                        placeholder="https://... or /logo.png"
                      />
                      <p className="text-[11px] text-ink-faint">
                        Shown by templates that display logos. Left blank, they use the first letter instead.
                      </p>
                    </div>

                    {/* Summary Description */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        Role Overview
                      </label>
                      <textarea
                        rows={2}
                        value={item.description}
                        onChange={(e) => handleUpdate(item.id, { description: e.target.value })}
                        placeholder="Brief summary of your responsibilities and team scope..."
                        className="w-full rounded-2xl border border-border bg-card p-3 text-xs text-foreground shadow-subtle placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-terracotta-500 leading-relaxed"
                      />
                    </div>

                    {/* Key Highlights Bullet points */}
                    <div className="space-y-2 pt-2 border-t border-border">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                          Key Achievements & Outcomes
                        </label>
                        <button
                          type="button"
                          onClick={() => handleAddHighlight(item.id)}
                          className="text-xs text-terracotta-600 hover:text-terracotta-700 font-medium inline-flex items-center gap-1"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add Bullet</span>
                        </button>
                      </div>

                      {item.highlights.length === 0 ? (
                        <p className="text-xs text-ink-faint italic">
                          No bullet points yet. Add metrics or key deliverables.
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {item.highlights.map((bullet, bIdx) => (
                            <div key={bIdx} className="flex items-center gap-2">
                              <span className="text-terracotta-500 text-xs">•</span>
                              <Input
                                value={bullet}
                                onChange={(e) =>
                                  handleUpdateHighlight(item.id, bIdx, e.target.value)
                                }
                                placeholder="e.g. Increased organic signups by +180% within 6 months"
                                className="text-xs flex-1 h-9"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveHighlight(item.id, bIdx)}
                                className="p-1.5 text-ink-faint hover:text-red-600 rounded-lg transition-colors"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

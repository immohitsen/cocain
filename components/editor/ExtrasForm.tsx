"use client";

import { useState } from "react";
import { Extra, ExtraType } from "@/lib/schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Award, ChevronDown, ChevronUp } from "lucide-react";

interface ExtrasFormProps {
  data: Extra[];
  onChange: (updated: Extra[]) => void;
}

const TYPE_OPTIONS: { id: ExtraType; label: string }[] = [
  { id: "certification", label: "Certification" },
  { id: "award", label: "Award / Honor" },
  { id: "volunteering", label: "Volunteering" },
  { id: "publication", label: "Publication / Press" },
];

export function ExtrasForm({ data, onChange }: ExtrasFormProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    data.length > 0 ? data[0].id : null
  );

  const handleAddExtra = (type: ExtraType = "certification") => {
    const newId = `extra_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const newExtra: Extra = {
      id: newId,
      type,
      title: "",
      subtitle: "",
      date: "",
      link: "",
    };

    onChange([...data, newExtra]);
    setExpandedId(newId);
  };

  const handleUpdate = (id: string, updated: Partial<Extra>) => {
    onChange(
      data.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const handleRemove = (id: string) => {
    onChange(data.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl font-normal text-foreground">
            Honors, Certifications &amp; Publications
          </h2>
          <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
            Optional highlights to showcase verified credentials, recognitions, or articles.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => handleAddExtra("certification")}
          className="gap-1.5 text-xs bg-white text-black hover:bg-neutral-200"
        >
          <Plus className="h-4 w-4" />
          <span>Add Entry</span>
        </Button>
      </div>

      {data.length === 0 ? (
        <div className="p-8 text-center rounded-2xl border border-dashed border-border text-xs text-neutral-400 space-y-3">
          <p>No extra honors or certifications added yet.</p>
          <div className="flex flex-wrap justify-center gap-2">
            {TYPE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleAddExtra(opt.id)}
                className="text-[11px] font-mono px-3 py-1 rounded-full border border-border bg-card text-neutral-400 hover:text-foreground hover:border-[#FF4500]/40 transition-colors"
              >
                + Add {opt.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {data.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-border bg-card p-4 transition-all duration-200 shadow-subtle"
              >
                <div className="flex items-center justify-between">
                  <div
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="flex-1 flex items-center gap-3 cursor-pointer select-none"
                  >
                    <div className="h-8 w-8 rounded-xl bg-[#FF4500]/10 text-[#FF4500] flex items-center justify-center shrink-0">
                      <Award className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">
                        {item.title || "Untitled Entry"}
                      </h4>
                      <p className="text-xs text-neutral-400">
                        <span className="capitalize font-mono text-[10px] text-[#FF4500] mr-2">
                          {item.type}
                        </span>
                        {item.subtitle && `• ${item.subtitle}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleRemove(item.id)}
                      className="p-2 text-neutral-400 hover:text-red-500 rounded-lg transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      className="p-2 text-neutral-400 hover:text-foreground rounded-lg transition-colors"
                      aria-label={isExpanded ? "Collapse item" : "Expand item"}
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-border space-y-4 animate-in fade-in duration-200">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Type
                        </label>
                        <select
                          value={item.type}
                          onChange={(e) =>
                            handleUpdate(item.id, {
                              type: e.target.value as ExtraType,
                            })
                          }
                          className="h-11 w-full rounded-2xl border border-border bg-card px-3 text-xs text-foreground font-medium focus:outline-none focus:ring-2 focus:ring-[#FF4500]"
                        >
                          {TYPE_OPTIONS.map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Date / Year
                        </label>
                        <Input
                          value={item.date || ""}
                          onChange={(e) =>
                            handleUpdate(item.id, { date: e.target.value })
                          }
                          placeholder="e.g. 2024 or Nov 2023"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        Title / Name
                      </label>
                      <Input
                        value={item.title}
                        onChange={(e) =>
                          handleUpdate(item.id, { title: e.target.value })
                        }
                        placeholder="e.g. Reforge Product Marketing Certified"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Issuing Org / Publisher
                        </label>
                        <Input
                          value={item.subtitle || ""}
                          onChange={(e) =>
                            handleUpdate(item.id, { subtitle: e.target.value })
                          }
                          placeholder="e.g. Reforge or Fast Company"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Location
                        </label>
                        <Input
                          value={item.location || ""}
                          onChange={(e) =>
                            handleUpdate(item.id, { location: e.target.value })
                          }
                          placeholder="e.g. IIT BHU"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Logo / Image URL
                        </label>
                        <Input
                          value={item.imageUrl || ""}
                          onChange={(e) =>
                            handleUpdate(item.id, { imageUrl: e.target.value })
                          }
                          placeholder="https://... or /badge.png"
                        />
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Description
                        </label>
                        <textarea
                          rows={2}
                          value={item.description || ""}
                          onChange={(e) =>
                            handleUpdate(item.id, { description: e.target.value })
                          }
                          placeholder="What it was and what you did..."
                          className="w-full rounded-2xl border border-border bg-card p-3 text-xs text-foreground shadow-subtle placeholder:text-[#8A8A8A] focus:outline-none focus:ring-2 focus:ring-[#FF4500] leading-relaxed"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Credential / Article Link
                        </label>
                        <Input
                          value={item.link || ""}
                          onChange={(e) =>
                            handleUpdate(item.id, { link: e.target.value })
                          }
                          placeholder="https://..."
                        />
                      </div>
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

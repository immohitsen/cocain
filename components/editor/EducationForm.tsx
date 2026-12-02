"use client";

import { useState } from "react";
import { Education } from "@/lib/schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, ChevronDown, ChevronUp, GraduationCap } from "lucide-react";

interface EducationFormProps {
  data: Education[];
  onChange: (updated: Education[]) => void;
}

export function EducationForm({ data, onChange }: EducationFormProps) {
  const [expandedId, setExpandedId] = useState<string | null>(data[0]?.id || null);

  const handleAdd = () => {
    const newEntry: Education = {
      id: "edu-" + Date.now(),
      school: "",
      degree: "",
      field: "",
      start: "",
      end: null,
      notes: "",
    };
    onChange([newEntry, ...data]);
    setExpandedId(newEntry.id);
  };

  const handleUpdate = (id: string, updated: Partial<Education>) => {
    onChange(
      data.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const handleRemove = (id: string) => {
    onChange(data.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-normal text-foreground">
            Education
          </h2>
          <p className="text-xs text-neutral-400 mt-0.5">
            Degrees, academic programs, bootcamps, and universities attended.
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
          <span>Add Education</span>
        </Button>
      </div>

      {data.length === 0 ? (
        <div className="rounded-[24px] border border-dashed border-border p-8 text-center space-y-3 bg-white/[0.04]">
          <div className="h-10 w-10 rounded-full bg-white/[0.06] text-neutral-400 flex items-center justify-center mx-auto">
            <GraduationCap className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium text-foreground">No education entries added</p>
          <p className="text-xs text-neutral-400 max-w-sm mx-auto">
            Add college, university, online certification programs, or high school details.
          </p>
          <Button variant="outline" size="sm" onClick={handleAdd} className="gap-1.5">
            <Plus className="h-3.5 w-3.5" />
            <span>Add education</span>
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
                  className="p-4 sm:p-5 flex items-center justify-between cursor-pointer hover:bg-white/[0.05] select-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-xl bg-white/[0.06] text-neutral-400 flex items-center justify-center font-mono text-xs font-semibold">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">
                        {item.school || "Untitled School"}
                      </h3>
                      <p className="text-xs text-neutral-400">
                        {item.degree || "Degree"} {item.field ? `in ${item.field}` : ""} • {item.start || "Start"} – {isCurrent ? "Present" : item.end || "End"}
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
                      className="p-1.5 text-[#8A8A8A] hover:text-red-600 rounded-lg transition-colors"
                      aria-label="Delete entry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-neutral-400" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-neutral-400" />
                    )}
                  </div>
                </div>

                {/* Expanded Form Fields */}
                {isExpanded && (
                  <div className="p-4 sm:p-6 pt-0 border-t border-border/70 space-y-4 animate-in fade-in duration-200">
                    <div className="space-y-1.5 pt-4">
                      <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        School / University <span className="text-[#FF4500]">*</span>
                      </label>
                      <Input
                        value={item.school}
                        onChange={(e) => handleUpdate(item.id, { school: e.target.value })}
                        placeholder="e.g. University of Michigan"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Degree / Program <span className="text-[#FF4500]">*</span>
                        </label>
                        <Input
                          value={item.degree}
                          onChange={(e) => handleUpdate(item.id, { degree: e.target.value })}
                          placeholder="e.g. B.S. in Communication"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Field of Study / Major
                        </label>
                        <Input
                          value={item.field || ""}
                          onChange={(e) => handleUpdate(item.id, { field: e.target.value })}
                          placeholder="e.g. Marketing & Behavioral Economics"
                        />
                      </div>
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Start Year / Date <span className="text-[#FF4500]">*</span>
                        </label>
                        <Input
                          value={item.start}
                          onChange={(e) => handleUpdate(item.id, { start: e.target.value })}
                          placeholder="e.g. 2017"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                            Graduation / End Year
                          </label>
                          <label className="flex items-center gap-1.5 text-xs text-neutral-400 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={isCurrent}
                              onChange={(e) =>
                                handleUpdate(item.id, { end: e.target.checked ? null : "2021" })
                              }
                              className="rounded text-[#FF4500] focus:ring-[#FF4500]"
                            />
                            <span>Currently studying</span>
                          </label>
                        </div>
                        <Input
                          disabled={isCurrent}
                          value={isCurrent ? "Present" : item.end || ""}
                          onChange={(e) => handleUpdate(item.id, { end: e.target.value })}
                          placeholder="e.g. 2021"
                        />
                      </div>
                    </div>

                    {/* School logo */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        School Logo URL
                      </label>
                      <Input
                        value={item.logoUrl || ""}
                        onChange={(e) => handleUpdate(item.id, { logoUrl: e.target.value })}
                        placeholder="https://... or /crest.png"
                      />
                    </div>

                    {/* Notes / Honors */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        Honors, Activities & Notes
                      </label>
                      <Input
                        value={item.notes || ""}
                        onChange={(e) => handleUpdate(item.id, { notes: e.target.value })}
                        placeholder="e.g. Summa Cum Laude, President of Student Media Association"
                      />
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

"use client";

import { useState } from "react";
import { Project } from "@/lib/schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, ChevronDown, ChevronUp, FolderGit2, X } from "lucide-react";

interface ProjectsFormProps {
  data: Project[];
  onChange: (updated: Project[]) => void;
}

export function ProjectsForm({ data, onChange }: ProjectsFormProps) {
  const [expandedId, setExpandedId] = useState<string | null>(data[0]?.id || null);
  const [tagInput, setTagInput] = useState<{ [id: string]: string }>({});

  const handleAdd = () => {
    const newEntry: Project = {
      id: "proj-" + Date.now(),
      title: "",
      summary: "",
      role: "",
      link: "",
      imageUrl: "",
      tags: [],
    };
    onChange([newEntry, ...data]);
    setExpandedId(newEntry.id);
  };

  const handleUpdate = (id: string, updated: Partial<Project>) => {
    onChange(
      data.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const handleRemove = (id: string) => {
    onChange(data.filter((item) => item.id !== id));
  };

  const handleAddTag = (id: string) => {
    const raw = tagInput[id]?.trim();
    if (!raw) return;
    const item = data.find((x) => x.id === id);
    if (!item) return;
    if (!item.tags.includes(raw)) {
      handleUpdate(id, { tags: [...item.tags, raw] });
    }
    setTagInput((prev) => ({ ...prev, [id]: "" }));
  };

  const handleRemoveTag = (id: string, tagToRemove: string) => {
    const item = data.find((x) => x.id === id);
    if (!item) return;
    handleUpdate(id, {
      tags: item.tags.filter((t) => t !== tagToRemove),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-normal text-foreground">
            Featured Projects & Work
          </h2>
          <p className="text-xs text-neutral-400 mt-0.5">
            Add case studies, websites, campaigns, launch playbooks, or side projects.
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
          <span>Add Project</span>
        </Button>
      </div>

      {data.length === 0 ? (
        <div className="rounded-[24px] border border-dashed border-border p-8 text-center space-y-3 bg-white/[0.04]">
          <div className="h-10 w-10 rounded-full bg-white/[0.06] text-neutral-400 flex items-center justify-center mx-auto">
            <FolderGit2 className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium text-foreground">No projects added yet</p>
          <p className="text-xs text-neutral-400 max-w-sm mx-auto">
            Projects help recruiters see tangible proof of your skills and decision-making.
          </p>
          <Button variant="outline" size="sm" onClick={handleAdd} className="gap-1.5">
            <Plus className="h-3.5 w-3.5" />
            <span>Add your first project</span>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {data.map((item, idx) => {
            const isExpanded = expandedId === item.id;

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
                        {item.title || "Untitled Project"}
                      </h3>
                      <p className="text-xs text-neutral-400 truncate max-w-xs sm:max-w-md">
                        {item.role ? `${item.role} • ` : ""}{item.summary || "No summary yet"}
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
                      aria-label="Delete project"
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Project Title <span className="text-[#FF4500]">*</span>
                        </label>
                        <Input
                          value={item.title}
                          onChange={(e) => handleUpdate(item.id, { title: e.target.value })}
                          placeholder="e.g. GTM Playbook for Developer Tools"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Your Role / Contribution
                        </label>
                        <Input
                          value={item.role || ""}
                          onChange={(e) => handleUpdate(item.id, { role: e.target.value })}
                          placeholder="e.g. Author & Lead Researcher"
                        />
                      </div>
                    </div>

                    {/* Summary */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        Project Summary <span className="text-[#FF4500]">*</span>
                      </label>
                      <textarea
                        rows={3}
                        value={item.summary}
                        onChange={(e) => handleUpdate(item.id, { summary: e.target.value })}
                        placeholder="2-3 sentences explaining the challenge, what you built, and the measurable results..."
                        className="w-full rounded-2xl border border-border bg-card p-3 text-xs text-foreground shadow-subtle placeholder:text-[#8A8A8A] focus:outline-none focus:ring-2 focus:ring-[#FF4500] leading-relaxed"
                      />
                    </div>

                    {/* Link & Screenshot URL */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Live Link / URL
                        </label>
                        <Input
                          value={item.link || ""}
                          onChange={(e) => handleUpdate(item.id, { link: e.target.value })}
                          placeholder="https://example.com/project"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Cover / Screenshot Image URL
                        </label>
                        <Input
                          value={item.imageUrl || ""}
                          onChange={(e) => handleUpdate(item.id, { imageUrl: e.target.value })}
                          placeholder="https://images.unsplash.com/..."
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Date / Range
                        </label>
                        <Input
                          value={item.dates || ""}
                          onChange={(e) => handleUpdate(item.id, { dates: e.target.value })}
                          placeholder="e.g. June 2025"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Preview Video URL
                        </label>
                        <Input
                          value={item.videoUrl || ""}
                          onChange={(e) => handleUpdate(item.id, { videoUrl: e.target.value })}
                          placeholder="https://... (.mp4)"
                        />
                        <p className="text-[11px] text-[#8A8A8A]">
                          Replaces the cover image on templates that support it.
                        </p>
                      </div>
                    </div>

                    {/* Tags / Technologies */}
                    <div className="space-y-2 pt-2 border-t border-border">
                      <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        Tags & Skills Used
                      </label>

                      <div className="flex gap-2">
                        <Input
                          value={tagInput[item.id] || ""}
                          onChange={(e) =>
                            setTagInput((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleAddTag(item.id);
                            }
                          }}
                          placeholder="Add a tag (e.g. CRO, Figma, Strategy) and press Enter"
                          className="h-9 text-xs"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleAddTag(item.id)}
                          className="h-9 px-3 text-xs"
                        >
                          Add Tag
                        </Button>
                      </div>

                      {item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {item.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.06] text-foreground border border-border"
                            >
                              <span>{tag}</span>
                              <button
                                type="button"
                                onClick={() => handleRemoveTag(item.id, tag)}
                                className="hover:text-red-600 transition-colors"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </span>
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

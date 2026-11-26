"use client";

import React, { useState } from "react";
import { Skill } from "@/lib/schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Tag, Layers, Check } from "lucide-react";

interface SkillsFormProps {
  data: Skill[];
  onChange: (updated: Skill[]) => void;
}

export function SkillsForm({ data, onChange }: SkillsFormProps) {
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillGroup, setNewSkillGroup] = useState("");

  const handleAddSkill = () => {
    if (!newSkillName.trim()) return;

    const newSkill: Skill = {
      id: `skill_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name: newSkillName.trim(),
      group: newSkillGroup.trim(),
    };

    onChange([...data, newSkill]);
    setNewSkillName("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const handleRemoveSkill = (id: string) => {
    onChange(data.filter((s) => s.id !== id));
  };

  const handleUpdateGroup = (id: string, group: string) => {
    onChange(
      data.map((s) => (s.id === id ? { ...s, group } : s))
    );
  };

  // Group skills by category if any
  const groups = Array.from(
    new Set(data.map((s) => s.group).filter(Boolean))
  ) as string[];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-normal text-foreground">
          Skills &amp; Capabilities
        </h2>
        <p className="text-xs text-ink-muted mt-1 leading-relaxed">
          Highlight tools, methodologies, and technical or business proficiencies.
        </p>
      </div>

      {/* Quick Add Form */}
      <div className="rounded-2xl border border-border bg-card p-4 space-y-3 shadow-subtle">
        <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
          <Tag className="h-3.5 w-3.5 text-terracotta-500" />
          Quick Add Skill
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g. Product Strategy, Figma, SQL"
            className="flex-1"
          />
          <Input
            value={newSkillGroup}
            onChange={(e) => setNewSkillGroup(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Category (Optional, e.g. Design)"
            className="sm:w-48"
          />
          <Button
            type="button"
            onClick={handleAddSkill}
            className="gap-1.5 shrink-0 bg-white text-black hover:bg-neutral-200"
          >
            <Plus className="h-4 w-4" />
            <span>Add</span>
          </Button>
        </div>
      </div>

      {/* Skills Display / Tag Cloud */}
      <div className="space-y-4">
        {data.length === 0 ? (
          <div className="p-8 text-center rounded-2xl border border-dashed border-border text-xs text-ink-muted">
            No skills added yet. Type a skill name above and press Enter.
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {data.map((skill) => (
                <div
                  key={skill.id}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-xs text-foreground group hover:border-[#FF4500]/40 transition-colors"
                >
                  <span className="font-medium">{skill.name}</span>
                  {skill.group && (
                    <span className="text-[10px] font-mono text-terracotta-600 bg-[#FF4500]/10 px-1.5 py-0.5 rounded">
                      {skill.group}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill.id)}
                    className="text-ink-muted hover:text-red-500 transition-colors ml-0.5"
                    aria-label={`Remove ${skill.name}`}
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-ink-faint">
              Tip: Skills are automatically rendered in matching aesthetic badges on Quiet, Bento, and Timeline templates.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

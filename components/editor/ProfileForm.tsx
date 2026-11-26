"use client";

import React, { useState } from "react";
import { Profile, SocialLink, SocialPlatformEnum, SocialPlatform } from "@/lib/schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Sparkles, User, MapPin, Mail, Globe, Check } from "lucide-react";

interface ProfileFormProps {
  data: Profile;
  onChange: (updated: Profile) => void;
}

const PLATFORMS: { id: SocialPlatform; label: string }[] = [
  { id: "linkedin", label: "LinkedIn" },
  { id: "github", label: "GitHub" },
  { id: "twitter", label: "Twitter / X" },
  { id: "instagram", label: "Instagram" },
  { id: "behance", label: "Behance" },
  { id: "dribbble", label: "Dribbble" },
  { id: "website", label: "Personal Website" },
  { id: "other", label: "Other Link" },
];

export function ProfileForm({ data, onChange }: ProfileFormProps) {
  const [showAiModal, setShowAiModal] = useState(false);

  // Suggested AI rewrites for bio
  const bioSuggestions = [
    `Product marketing and growth strategist specializing in turning complex technical platforms into clear customer narratives. Experienced in developer tools, self-serve funnels, and high-velocity launches.`,
    `GTM lead with 4+ years scaling SaaS products from zero to one. Passionate about customer research, positioning, and data-backed experimentation that fuels organic growth.`,
    `Marketing strategist & narrative builder. Connecting technical capabilities with customer outcomes across high-growth startups and developer infrastructure.`,
  ];

  const updateField = <K extends keyof Profile>(key: K, value: Profile[K]) => {
    onChange({
      ...data,
      [key]: value,
    });
  };

  const handleAddSocial = () => {
    const nextSocials: SocialLink[] = [
      ...data.socials,
      { platform: "linkedin", url: "" },
    ];
    updateField("socials", nextSocials);
  };

  const handleUpdateSocial = (index: number, updated: SocialLink) => {
    const nextSocials = [...data.socials];
    nextSocials[index] = updated;
    updateField("socials", nextSocials);
  };

  const handleRemoveSocial = (index: number) => {
    const nextSocials = data.socials.filter((_, i) => i !== index);
    updateField("socials", nextSocials);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-normal text-foreground">
          Personal Information
        </h2>
        <p className="text-xs text-ink-muted mt-1 leading-relaxed">
          Tell visitors who you are and what you do. These details populate the main header of your portfolio.
        </p>
      </div>

      {/* Full Name & Headline */}
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Full Name <span className="text-terracotta-500">*</span>
          </label>
          <Input
            value={data.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="e.g. Elena Rostova"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            One-line Headline <span className="text-terracotta-500">*</span>
          </label>
          <Input
            value={data.headline}
            onChange={(e) => updateField("headline", e.target.value)}
            placeholder="e.g. Product Marketing & Growth Strategist"
          />
          <p className="text-[11px] text-ink-faint">
            A concise statement summarizing your specialty or desired role.
          </p>
        </div>
      </div>

      {/* Bio / About */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Bio / About You <span className="text-terracotta-500">*</span>
          </label>
          <button
            type="button"
            onClick={() => setShowAiModal(!showAiModal)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-terracotta-600 hover:text-terracotta-700 bg-terracotta-50 hover:bg-terracotta-100 px-2.5 py-1 rounded-full border border-terracotta-200 transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5 text-terracotta-500" />
            <span>✨ Improve bio</span>
          </button>
        </div>

        <textarea
          rows={4}
          value={data.bio}
          onChange={(e) => updateField("bio", e.target.value)}
          placeholder="2-4 sentences describing your background, strengths, and what drives your work..."
          className="w-full rounded-2xl border border-border bg-card p-3.5 text-sm text-foreground shadow-subtle placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-terracotta-500 focus:border-transparent transition-all leading-relaxed"
        />

        {/* AI Bio Polish Suggestions Drawer */}
        {showAiModal && (
          <div className="p-4 rounded-2xl border border-terracotta-200 bg-terracotta-50/60 space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-terracotta-800 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                Suggested Alternatives (Click to apply)
              </span>
              <button
                onClick={() => setShowAiModal(false)}
                className="text-terracotta-600 hover:underline"
              >
                Close
              </button>
            </div>
            <div className="space-y-2">
              {bioSuggestions.map((suggestion, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    updateField("bio", suggestion);
                    setShowAiModal(false);
                  }}
                  className="p-3 rounded-xl border border-terracotta-200/80 bg-white hover:border-terracotta-400 text-xs text-foreground cursor-pointer transition-all shadow-subtle hover:scale-[1.01]"
                >
                  <p className="leading-relaxed">{suggestion}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Location & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Location
          </label>
          <Input
            value={data.location || ""}
            onChange={(e) => updateField("location", e.target.value)}
            placeholder="e.g. San Francisco, CA"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Contact Email
          </label>
          <Input
            type="email"
            value={data.email || ""}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="e.g. elena@example.com"
          />
        </div>
      </div>

      {/* Avatar Image URL */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Profile Photo URL
        </label>
        <div className="flex items-center gap-3">
          {data.avatarUrl && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={data.avatarUrl}
              alt="Avatar preview"
              className="h-11 w-11 rounded-full object-cover border border-border shadow-subtle shrink-0"
            />
          )}
          <Input
            value={data.avatarUrl || ""}
            onChange={(e) => updateField("avatarUrl", e.target.value)}
            placeholder="https://example.com/photo.jpg"
          />
        </div>
        <p className="text-[11px] text-ink-faint">
          Paste a direct image link or leave empty to display your initials.
        </p>
      </div>

      {/* Social Profiles */}
      <div className="space-y-3 pt-2 border-t border-border">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Social Profiles & Links
          </label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleAddSocial}
            className="gap-1.5 text-xs h-8"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Link</span>
          </Button>
        </div>

        {data.socials?.length === 0 ? (
          <p className="text-xs text-ink-faint italic py-2">
            No social links added yet. Add LinkedIn, GitHub, or your personal site.
          </p>
        ) : (
          <div className="space-y-2.5">
            {data.socials.map((link, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <select
                  value={link.platform}
                  onChange={(e) =>
                    handleUpdateSocial(idx, {
                      ...link,
                      platform: e.target.value as SocialPlatform,
                    })
                  }
                  className="h-11 rounded-2xl border border-border bg-card px-3 text-xs text-foreground font-medium focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                >
                  {PLATFORMS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>

                <Input
                  value={link.url}
                  onChange={(e) =>
                    handleUpdateSocial(idx, {
                      ...link,
                      url: e.target.value,
                    })
                  }
                  placeholder="https://..."
                  className="flex-1"
                />

                <button
                  type="button"
                  onClick={() => handleRemoveSocial(idx)}
                  className="p-2.5 text-ink-faint hover:text-red-600 rounded-xl hover:bg-red-50 transition-colors"
                  aria-label="Remove link"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

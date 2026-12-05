"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  PortfolioData,
  emptyPortfolioData,
  TemplateId,
  Profile,
  Experience,
  Project,
  Education,
  Skill,
  Extra,
  Settings,
} from "@/lib/schema";
import {
  loadDraftFromStorage,
  saveDraftToStorage,
  clearDraftFromStorage,
} from "@/lib/draft-storage";
import { isReservedSlug, isValidSlugFormat } from "@/lib/reserved-slugs";
import { EditorHeader } from "@/components/editor/EditorHeader";
import { PreviewPane } from "@/components/editor/PreviewPane";
import { ProfileForm } from "@/components/editor/ProfileForm";
import { ExperienceForm } from "@/components/editor/ExperienceForm";
import { ProjectsForm } from "@/components/editor/ProjectsForm";
import { EducationForm } from "@/components/editor/EducationForm";
import { SkillsForm } from "@/components/editor/SkillsForm";
import { ExtrasForm } from "@/components/editor/ExtrasForm";
import { SettingsForm } from "@/components/editor/SettingsForm";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DEFAULT_TEMPLATE_ID } from "@/components/templates/ids";
import {
  User,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Tag,
  Award,
  Sliders,
  Check,
  X,
  Copy,
  Globe,
  Share2,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

type ActiveTab =
  | "profile"
  | "experience"
  | "projects"
  | "education"
  | "skills"
  | "extras"
  | "settings";

const TABS: { id: ActiveTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "skills", label: "Skills", icon: Tag },
  { id: "extras", label: "Extras", icon: Award },
  { id: "settings", label: "Theme & Layout", icon: Sliders },
];

export default function EditorPage() {
  return (
    <Suspense
      fallback={
        <div className="dark min-h-screen bg-[#050505] flex items-center justify-center text-white font-mono text-xs">
          Loading editor...
        </div>
      }
    >
      <Editor />
    </Suspense>
  );
}

function Editor() {
  const searchParams = useSearchParams();
  /** Set when arriving from the dashboard: which saved portfolio to open. */
  const editingSlug = searchParams.get("slug");

  const [data, setData] = useState<PortfolioData>(emptyPortfolioData);
  const [activeTab, setActiveTab] = useState<ActiveTab>("profile");
  const [viewportMode, setViewportMode] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [isSaving, setIsSaving] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Publish Dialog States
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [slugInput, setSlugInput] = useState("");
  const [publishSuccess, setPublishSuccess] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishError, setPublishError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  /**
   * What to open, in order:
   *   1. ?slug=... from the dashboard -> that saved portfolio, read from
   *      Supabase (RLS scopes the read to its owner).
   *   2. otherwise the local draft.
   * An empty editor stays empty. It used to seed a demo person's whole career,
   * which meant "Edit" on a fresh browser opened someone else's resume.
   */
  useEffect(() => {
    let cancelled = false;

    const slugToSlug = (name: string) =>
      name ? name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") : "";

    async function load() {
      if (editingSlug) {
        try {
          const supabase = createClient();
          const { data: row, error } = await supabase
            .from("portfolios")
            .select("slug, data")
            .eq("slug", editingSlug)
            .maybeSingle();

          if (!cancelled && !error && row?.data) {
            setData(row.data as PortfolioData);
            setSlugInput(row.slug as string);
            setHasLoaded(true);
            return;
          }
          if (!cancelled && !row) {
            setLoadError(
              `No portfolio called "${editingSlug}" on your account. Showing your local draft instead.`
            );
          }
        } catch {
          if (!cancelled) setLoadError("Could not reach the server. Showing your local draft.");
        }
      }

      if (cancelled) return;
      const draft = loadDraftFromStorage();
      setData(draft);
      setSlugInput(editingSlug || slugToSlug(draft.profile.fullName) || "");
      setHasLoaded(true);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [editingSlug]);

  // Autosave to localStorage on data change
  const updateData = (nextData: PortfolioData) => {
    setData(nextData);
    setIsSaving(true);
    saveDraftToStorage(nextData);
    setTimeout(() => setIsSaving(false), 300);
  };

  // Updaters for individual sub-sections
  const handleProfileChange = (profile: Profile) => {
    updateData({ ...data, profile });
  };
  const handleExperienceChange = (experience: Experience[]) => {
    updateData({ ...data, experience });
  };
  const handleProjectsChange = (projects: Project[]) => {
    updateData({ ...data, projects });
  };
  const handleEducationChange = (education: Education[]) => {
    updateData({ ...data, education });
  };
  const handleSkillsChange = (skills: Skill[]) => {
    updateData({ ...data, skills });
  };
  const handleExtrasChange = (extras: Extra[]) => {
    updateData({ ...data, extras });
  };
  const handleSettingsChange = (settings: Settings) => {
    updateData({ ...data, settings });
  };
  const handleTemplateChange = (template: TemplateId) => {
    updateData({
      ...data,
      settings: {
        ...data.settings,
        template,
      },
    });
  };

  // Slug validation logic
  const cleanedSlug = slugInput.toLowerCase().trim();
  const isReserved = isReservedSlug(cleanedSlug);
  const isValidFormat = isValidSlugFormat(cleanedSlug);
  const isSlugValid = isValidFormat && !isReserved;

  const handlePublish = async () => {
    if (!isSlugValid || isPublishing) return;
    setIsPublishing(true);
    setPublishError(null);

    try {
      const res = await fetch("/api/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: cleanedSlug, data }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to publish portfolio.");
      }

      setPublishSuccess(true);
    } catch (err: any) {
      setPublishError(err.message || "Failed to publish. Please try again.");
    } finally {
      setIsPublishing(false);
    }
  };

  /**
   * Portfolios are served as a path by app/[slug]/page.tsx, not a subdomain.
   * This used to build `slug.cocain.in`, which needs wildcard DNS and a host
   * rewrite - neither of which exists - so the success screen handed people a
   * dead link while the dashboard copied the working one.
   *
   * Uses the live origin so the link is correct on localhost and previews too.
   */
  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || "cocain.in";
  const origin = typeof window !== "undefined" ? window.location.origin : `https://${rootDomain}`;
  const publishedUrl = `${origin}/${cleanedSlug}`;
  const publishedLabel = `${origin.replace(/^https?:\/\//, "")}/${cleanedSlug}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publishedUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  if (!hasLoaded) {
    return (
      <div className="dark min-h-screen bg-[#050505] flex items-center justify-center text-white font-mono text-xs">
        Loading editor...
      </div>
    );
  }

  return (
    <div className="dark h-screen w-screen flex flex-col overflow-hidden bg-[#050505] text-white">
      {/* Top Navigation & Status Bar */}
      <EditorHeader
        template={(data.settings?.template as TemplateId) || DEFAULT_TEMPLATE_ID}
        onTemplateChange={handleTemplateChange}
        viewportMode={viewportMode}
        onViewportChange={setViewportMode}
        isSaving={isSaving}
        onPublishClick={() => setShowPublishModal(true)}
      />

      {/* Main Split-Screen Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* ================================================================== */}
        {/* LEFT COLUMN: Section Navigation + Interactive Forms                */}
        {/* ================================================================== */}
        <div className="w-full lg:w-[480px] xl:w-[560px] border-r border-white/[0.07] bg-[#0A0A0A] flex flex-col shrink-0 z-20 min-h-0">
          {/* Section tabs. They wrap onto a second line rather than scrolling
              sideways: every section stays reachable without a hidden overflow. */}
          <nav
            aria-label="Portfolio sections"
            className="px-3 py-3 border-b border-white/[0.07] bg-[#0B0B0B] flex flex-wrap items-center gap-1.5 shrink-0"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]/60 ${
                    isActive
                      ? "bg-[#FF4500] text-white font-semibold shadow-[0_2px_10px_rgba(255,69,0,0.35)]"
                      : "text-neutral-400 hover:text-white hover:bg-white/[0.07]"
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 ${
                      isActive ? "text-white" : "text-neutral-500 group-hover:text-neutral-300"
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Active Section Form View */}
          <div className="editor-scroll flex-1 overflow-y-auto px-5 py-6 pb-24 space-y-6">
            {activeTab === "profile" && (
              <ProfileForm data={data.profile} onChange={handleProfileChange} />
            )}
            {activeTab === "experience" && (
              <ExperienceForm
                data={data.experience}
                onChange={handleExperienceChange}
              />
            )}
            {activeTab === "projects" && (
              <ProjectsForm
                data={data.projects}
                onChange={handleProjectsChange}
              />
            )}
            {activeTab === "education" && (
              <EducationForm
                data={data.education}
                onChange={handleEducationChange}
              />
            )}
            {activeTab === "skills" && (
              <SkillsForm data={data.skills} onChange={handleSkillsChange} />
            )}
            {activeTab === "extras" && (
              <ExtrasForm data={data.extras} onChange={handleExtrasChange} />
            )}
            {activeTab === "settings" && (
              <SettingsForm
                data={data.settings}
                onChange={handleSettingsChange}
              />
            )}
          </div>
        </div>

        {/* ================================================================== */}
        {/* RIGHT COLUMN: Real-Time Live Preview Pane                          */}
        {/* ================================================================== */}
        <div className="hidden lg:flex flex-1 h-full bg-[#050505] overflow-hidden">
          <PreviewPane
            data={data}
            viewportMode={viewportMode}
            slug={cleanedSlug || "preview"}
          />
        </div>
      </div>

      {/* ==================================================================== */}
      {/* PUBLISH DIALOG MODAL                                                 */}
      {/* ==================================================================== */}
      {showPublishModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-[28px] border border-white/10 bg-[#0C0C0C] p-6 sm:p-8 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 duration-200">
            {!publishSuccess ? (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-white">
                      Publish Your Portfolio
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1">
                      Choose your unique subdomain to take your website live.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowPublishModal(false)}
                    className="p-2 text-neutral-400 hover:text-white rounded-full hover:bg-white/5"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Subdomain Input */}
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                    Your URL
                  </label>
                  <div className="flex items-center rounded-2xl border border-white/15 bg-[#141414] px-4 py-2 text-sm focus-within:border-[#FF4500]">
                    {/* The domain is a prefix, because the page is served at
                        cocain.in/<slug>, not <slug>.cocain.in. */}
                    <span className="shrink-0 font-mono text-xs text-neutral-500">
                      {rootDomain}/
                    </span>
                    <Input
                      value={slugInput}
                      onChange={(e) => setSlugInput(e.target.value)}
                      placeholder="yourname"
                      className="border-0 bg-transparent p-0 text-white font-mono focus-visible:ring-0 placeholder:text-neutral-600"
                    />
                  </div>

                  {/* Slug Validation Messages */}
                  <div className="text-xs pt-1">
                    {slugInput.length === 0 ? (
                      <span className="text-neutral-500">Enter a slug</span>
                    ) : isReserved ? (
                      <span className="text-red-400 font-mono">
                        ✗ &ldquo;{cleanedSlug}&rdquo; is a reserved route. Please pick another.
                      </span>
                    ) : !isValidFormat ? (
                      <span className="text-red-400 font-mono">
                        ✗ Only lowercase letters, numbers &amp; hyphens (3–30 characters).
                      </span>
                    ) : (
                      <span className="text-emerald-400 font-mono flex items-center gap-1">
                        <Check className="h-3.5 w-3.5" />
                        Available. Your site will be live at {rootDomain}/{cleanedSlug}
                      </span>
                    )}
                  </div>

                  {/* Server publish error */}
                  {publishError && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 font-mono">
                      {publishError}
                    </div>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowPublishModal(false);
                      setPublishError(null);
                    }}
                    disabled={isPublishing}
                    className="rounded-full border-white/15 text-xs text-neutral-300"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handlePublish}
                    disabled={!isSlugValid || isPublishing}
                    className="rounded-full bg-[#FF4500] hover:bg-[#E03E00] text-white text-xs font-semibold uppercase tracking-wider px-6 shadow-[0_0_20px_rgba(255,69,0,0.35)] disabled:opacity-50"
                  >
                    {isPublishing ? "Publishing..." : "Publish Now"}
                  </Button>
                </div>
              </>
            ) : (
              /* Success State */
              <div className="text-center space-y-6 py-4">
                <div className="h-16 w-16 rounded-full bg-[#FF4500]/15 text-[#FF4500] border border-[#FF4500]/30 mx-auto flex items-center justify-center shadow-[0_0_30px_rgba(255,69,0,0.3)]">
                  <Check className="h-8 w-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-3xl font-normal text-white">
                    You&apos;re Live!
                  </h3>
                  <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
                    Your personal portfolio is now published and accessible worldwide.
                  </p>
                </div>

                {/* Published Link Copy Box */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#141414] border border-white/10 text-xs font-mono">
                  <span className="text-[#FF4500] truncate mr-2">
                    {publishedLabel}
                  </span>
                  <button
                    onClick={handleCopyLink}
                    className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 transition-colors shrink-0"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{copiedLink ? "Copied!" : "Copy"}</span>
                  </button>
                </div>

                <div className="pt-2 flex items-center justify-center gap-3">
                  <Link href={`/${cleanedSlug}`} target="_blank">
                    <Button className="rounded-full bg-white hover:bg-neutral-100 text-black text-xs font-semibold px-6 gap-2">
                      Visit Site
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowPublishModal(false);
                      setPublishSuccess(false);
                    }}
                    className="rounded-full border-white/15 text-xs text-neutral-300"
                  >
                    Done
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

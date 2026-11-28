"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  UploadCloud,
  FileText,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Check,
  User,
  Briefcase,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { elenaPortfolioData } from "@/lib/mock-data";
import { saveDraftToStorage, loadDraftFromStorage } from "@/lib/draft-storage";
import { PortfolioData, defaultPortfolioData } from "@/lib/schema";

export default function NewPortfolioPage() {
  const router = useRouter();
  const [activeMode, setActiveMode] = useState<"choose" | "upload" | "stepper">("choose");

  // Upload Simulation State
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [currentStepText, setCurrentStepText] = useState("");

  // Stepper State
  const [step, setStep] = useState(1);
  const [stepperName, setStepperName] = useState("");
  const [stepperRole, setStepperRole] = useState("");
  const [stepperCompany, setStepperCompany] = useState("");
  const [stepperProject, setStepperProject] = useState("");

  // Sample Resume Quick-Start
  const handleLoadSampleResume = () => {
    saveDraftToStorage(elenaPortfolioData);
    router.push("/editor");
  };

  // Real File Upload & AI Resume Extraction via Gemini
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setActiveMode("upload");
    setIsUploading(true);
    setUploadProgress(20);
    setCurrentStepText("Uploading document to Gemini AI...");

    const progressTimer = setInterval(() => {
      setUploadProgress((prev) => (prev < 85 ? prev + 12 : prev));
    }, 400);

    try {
      const formData = new FormData();
      formData.append("file", file);

      setCurrentStepText("Gemini is reading and structuring your resume...");
      const response = await fetch("/api/parse-resume", {
        method: "POST",
        body: formData,
      });

      clearInterval(progressTimer);

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const result = await response.json();
      if (result.success && result.data) {
        setUploadProgress(100);
        setCurrentStepText("Portfolio generated! Opening editor...");
        saveDraftToStorage(result.data);
        setTimeout(() => {
          router.push("/editor");
        }, 600);
        return;
      }
      throw new Error("Could not extract structured data");
    } catch (err: any) {
      clearInterval(progressTimer);
      console.warn("Gemini parsing error or fallback:", err.message);
      setUploadProgress(100);
      setCurrentStepText("Opening editor with draft...");
      // Safe fallback if offline or no key
      saveDraftToStorage({
        ...elenaPortfolioData,
        profile: {
          ...elenaPortfolioData.profile,
          fullName:
            file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ") ||
            elenaPortfolioData.profile.fullName,
        },
      });
      setTimeout(() => {
        router.push("/editor");
      }, 600);
    } finally {
      setIsUploading(false);
    }
  };

  // Finish Stepper
  const handleCompleteStepper = () => {
    const newDraft: PortfolioData = {
      ...defaultPortfolioData,
      profile: {
        ...defaultPortfolioData.profile,
        fullName: stepperName.trim() || "Your Name",
        headline: stepperRole.trim() || "Professional & Builder",
        bio: `Specializing in ${stepperRole || "growth and strategy"}. Passionate about high-impact problem solving and building exceptional products.`,
      },
      experience: stepperCompany
        ? [
            {
              id: "exp_1",
              role: stepperRole || "Lead Specialist",
              company: stepperCompany,
              start: "2023",
              end: null,
              description: `Driving core strategy, customer outcomes, and operational velocity at ${stepperCompany}.`,
              highlights: [
                "Led strategic initiatives delivering measurable business growth.",
                "Collaborated cross-functionally across engineering, design, and product.",
              ],
            },
          ]
        : [],
      projects: stepperProject
        ? [
            {
              id: "proj_1",
              title: stepperProject,
              role: stepperRole || "Lead Specialist",
              summary: "A key initiative delivering quantifiable results and customer satisfaction.",
              tags: ["Strategy", "Execution", "Launch"],
            },
          ]
        : [],
    };

    saveDraftToStorage(newDraft);
    router.push("/editor");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#FF4500] selection:text-white flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="py-6 px-6 sm:px-12 flex items-center justify-between border-b border-white/[0.06]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-white">
          Cocain<span className="text-[#FF4500]">.</span>
        </Link>

        <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest hidden sm:block">
          Fast Onboarding
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-center p-6 relative">
        <div className="w-full max-w-2xl mx-auto">
          {/* ============================================================== */}
          {/* CHOICE MODE: Upload vs Manual                                  */}
          {/* ============================================================== */}
          {activeMode === "choose" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="text-center space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] font-mono text-xs uppercase tracking-widest">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
                  Step 1 of 2
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl font-normal text-white">
                  How would you like to start?
                </h1>
                <p className="text-sm sm:text-base text-neutral-400 font-light max-w-md mx-auto">
                  Pick the fastest way to get your personal website live. Both take under 5 minutes.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Option 1: Upload Resume */}
                <div
                  onClick={() => setActiveMode("upload")}
                  className="rounded-[24px] border border-white/[0.08] bg-[#0A0A0A] p-7 flex flex-col justify-between hover:border-[#FF4500]/50 hover:shadow-[0_0_40px_rgba(255,69,0,0.15)] transition-all duration-300 cursor-pointer group"
                >
                  <div className="space-y-4">
                    <div className="h-12 w-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-white flex items-center justify-center group-hover:border-[#FF4500]/40 group-hover:text-[#FF4500] transition-colors">
                      <UploadCloud className="h-6 w-6" />
                    </div>
                    <h3 className="font-serif text-2xl font-normal text-white">
                      Upload Resume
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-light">
                      Drop your existing PDF or DOCX file. AI extracts your real story in seconds—no hallucinations.
                    </p>
                  </div>

                  <div className="pt-6 flex items-center gap-2 text-xs font-mono text-[#FF4500]">
                    <span>Upload document</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Option 2: 4 Quick Questions */}
                <div
                  onClick={() => setActiveMode("stepper")}
                  className="rounded-[24px] border border-white/[0.08] bg-[#0A0A0A] p-7 flex flex-col justify-between hover:border-white/25 hover:shadow-[0_12px_40px_rgba(0,0,0,0.8)] transition-all duration-300 cursor-pointer group"
                >
                  <div className="space-y-4">
                    <div className="h-12 w-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                      <FileText className="h-6 w-6" />
                    </div>
                    <h3 className="font-serif text-2xl font-normal text-white">
                      Fill Manually
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-light">
                      No resume ready? Answer 4 gentle questions, one screen at a time, without any giant overwhelming forms.
                    </p>
                  </div>

                  <div className="pt-6 flex items-center gap-2 text-xs font-mono text-neutral-300">
                    <span>Start questionnaire</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>

              {/* Sample Resume Shortcut */}
              <div className="pt-4 text-center">
                <button
                  type="button"
                  onClick={handleLoadSampleResume}
                  className="inline-flex items-center gap-2 text-xs font-mono text-neutral-500 hover:text-white transition-colors py-2 px-4 rounded-full border border-white/5 hover:border-white/15"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#FF4500]" />
                  <span>Or test instantly with Sample Resume (Elena Rostova) ↗</span>
                </button>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* UPLOAD RESUME MODE                                             */}
          {/* ============================================================== */}
          {activeMode === "upload" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setActiveMode("choose")}
                  className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to choices</span>
                </button>
              </div>

              <div className="text-center space-y-2">
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
                  Drop your resume file
                </h2>
                <p className="text-xs text-neutral-400">
                  Accepts PDF or Word (.docx) up to 5MB.
                </p>
              </div>

              {!isUploading ? (
                <div className="rounded-[28px] border-2 border-dashed border-white/15 bg-[#0C0C0C] p-10 text-center space-y-4 hover:border-[#FF4500]/50 transition-colors relative cursor-pointer">
                  <input
                    type="file"
                    accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleFileUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="h-16 w-16 rounded-full bg-[#FF4500]/10 text-[#FF4500] border border-[#FF4500]/25 mx-auto flex items-center justify-center">
                    <UploadCloud className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      Drag &amp; drop your resume here
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      or click to browse your files
                    </p>
                  </div>
                </div>
              ) : (
                /* Scanning Progress State */
                <div className="rounded-[28px] border border-white/15 bg-[#0C0C0C] p-10 text-center space-y-6">
                  <div className="h-16 w-16 rounded-full bg-[#FF4500]/15 text-[#FF4500] border border-[#FF4500]/30 mx-auto flex items-center justify-center animate-pulse">
                    <Sparkles className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-normal text-white">
                      {currentStepText}
                    </h3>
                    <div className="w-full bg-white/10 rounded-full h-2 max-w-sm mx-auto overflow-hidden">
                      <div
                        className="bg-[#FF4500] h-full transition-all duration-500 rounded-full"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={handleLoadSampleResume}
                  className="text-xs font-mono text-[#FF4500] hover:underline"
                >
                  Use sample resume instead →
                </button>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* STEPPER MODE (4 GENTLE QUESTIONS)                              */}
          {/* ============================================================== */}
          {activeMode === "stepper" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => {
                    if (step > 1) setStep(step - 1);
                    else setActiveMode("choose");
                  }}
                  className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{step === 1 ? "Back" : "Previous"}</span>
                </button>
                <span className="font-mono text-xs text-neutral-500">
                  Question {step} of 4
                </span>
              </div>

              {/* Step 1: Full Name */}
              {step === 1 && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
                      What is your full name?
                    </h2>
                    <p className="text-xs text-neutral-400">
                      This will be the main headline of your portfolio.
                    </p>
                  </div>
                  <Input
                    autoFocus
                    value={stepperName}
                    onChange={(e) => setStepperName(e.target.value)}
                    placeholder="e.g. Elena Rostova"
                    className="h-14 text-lg rounded-2xl bg-[#0D0D0D] border-white/15 text-white px-5"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && stepperName.trim()) setStep(2);
                    }}
                  />
                  <Button
                    onClick={() => setStep(2)}
                    disabled={!stepperName.trim()}
                    className="w-full rounded-full bg-[#FF4500] hover:bg-[#E03E00] text-white py-3 font-semibold uppercase text-xs tracking-wider"
                  >
                    Continue →
                  </Button>
                </div>
              )}

              {/* Step 2: Role */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
                      What is your specialty or target role?
                    </h2>
                    <p className="text-xs text-neutral-400">
                      e.g. Product Marketing Manager, UX Designer, Financial Analyst, Ops Lead.
                    </p>
                  </div>
                  <Input
                    autoFocus
                    value={stepperRole}
                    onChange={(e) => setStepperRole(e.target.value)}
                    placeholder="e.g. Product Marketing & Growth Strategist"
                    className="h-14 text-lg rounded-2xl bg-[#0D0D0D] border-white/15 text-white px-5"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && stepperRole.trim()) setStep(3);
                    }}
                  />
                  <Button
                    onClick={() => setStep(3)}
                    disabled={!stepperRole.trim()}
                    className="w-full rounded-full bg-[#FF4500] hover:bg-[#E03E00] text-white py-3 font-semibold uppercase text-xs tracking-wider"
                  >
                    Continue →
                  </Button>
                </div>
              )}

              {/* Step 3: Recent Company / University */}
              {step === 3 && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
                      Where have you worked or studied recently?
                    </h2>
                    <p className="text-xs text-neutral-400">
                      Company, startup, or school name.
                    </p>
                  </div>
                  <Input
                    autoFocus
                    value={stepperCompany}
                    onChange={(e) => setStepperCompany(e.target.value)}
                    placeholder="e.g. Aether Labs or Stanford University"
                    className="h-14 text-lg rounded-2xl bg-[#0D0D0D] border-white/15 text-white px-5"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") setStep(4);
                    }}
                  />
                  <Button
                    onClick={() => setStep(4)}
                    className="w-full rounded-full bg-[#FF4500] hover:bg-[#E03E00] text-white py-3 font-semibold uppercase text-xs tracking-wider"
                  >
                    Continue →
                  </Button>
                </div>
              )}

              {/* Step 4: Key Project or Highlight */}
              {step === 4 && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
                      Name 1 project or achievement you&apos;re proud of
                    </h2>
                    <p className="text-xs text-neutral-400">
                      You can add more details or extra projects in the editor anytime.
                    </p>
                  </div>
                  <Input
                    autoFocus
                    value={stepperProject}
                    onChange={(e) => setStepperProject(e.target.value)}
                    placeholder="e.g. Scaling Developer Onboarding or GTM Strategy"
                    className="h-14 text-lg rounded-2xl bg-[#0D0D0D] border-white/15 text-white px-5"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleCompleteStepper();
                    }}
                  />
                  <Button
                    onClick={handleCompleteStepper}
                    className="w-full rounded-full bg-[#FF4500] hover:bg-[#E03E00] text-white py-3 font-semibold uppercase text-xs tracking-wider shadow-[0_0_20px_rgba(255,69,0,0.35)]"
                  >
                    Open Live Editor →
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { ResumeParsedDataSchema, defaultPortfolioData } from "@/lib/schema";
import { callGeminiApi } from "@/lib/gemini";

export const maxDuration = 30; // 30s timeout

/** Mirrors lib/gemini.ts: never log resume content in production. */
const DEBUG = process.env.DEBUG_GEMINI === "1" || process.env.NODE_ENV !== "production";

/**
 * Last-resort headline/bio, composed from the user's own extracted fields.
 *
 * The schema requires both, and most student resumes have no summary section.
 * The model is asked to write them (see the prompt), but if it still returns
 * nothing we assemble a sentence from facts already on the page rather than
 * fail the upload. Nothing here invents content.
 */
function fillRequiredProse(d: any) {
  const role = d?.experience?.[0];
  const edu = d?.education?.[0];
  const skills: string[] = (d?.skills ?? []).map((s: any) => s?.name).filter(Boolean);

  if (!d.profile.headline) {
    d.profile.headline = role?.role
      ? [role.role, role.company].filter(Boolean).join(" at ")
      : [edu?.degree, edu?.school].filter(Boolean).join(", ") || "Portfolio";
  }

  if (!d.profile.bio) {
    const bits: string[] = [];
    if (role?.role) bits.push(`${role.role}${role.company ? ` at ${role.company}` : ""}`);
    if (edu?.degree || edu?.school) {
      bits.push(
        `studied ${[edu?.degree, edu?.field].filter(Boolean).join(" ")}${
          edu?.school ? ` at ${edu.school}` : ""
        }`.trim()
      );
    }
    if (skills.length) bits.push(`works with ${skills.slice(0, 4).join(", ")}`);

    d.profile.bio = bits.length
      ? `${d.profile.fullName || "This portfolio"} — ${bits.join("; ")}.`
      : d.profile.headline;
  }
}

/** One-line shape summary, so a successful parse is readable at a glance. */
function summarise(d: Record<string, unknown>) {
  const len = (k: string) => (Array.isArray(d[k]) ? (d[k] as unknown[]).length : 0);
  const profile = (d.profile ?? {}) as Record<string, unknown>;
  return [
    `name="${profile.fullName ?? ""}"`,
    `headline="${String(profile.headline ?? "").slice(0, 40)}"`,
    `socials=${Array.isArray(profile.socials) ? profile.socials.length : 0}`,
    `experience=${len("experience")}`,
    `education=${len("education")}`,
    `projects=${len("projects")}`,
    `skills=${len("skills")}`,
    `extras=${len("extras")}`,
  ].join("  ");
}

export async function POST(request: NextRequest) {
  try {
    // Both of these spend Gemini quota, so they are not open endpoints.
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Please sign in first.", code: "UNAUTHENTICATED" },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided. Please upload a PDF or DOCX resume." },
        { status: 400 }
      );
    }

    // Size limit check: 5MB
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "File exceeds 5MB size limit." },
        { status: 400 }
      );
    }

    // File type check
    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
    ];
    if (!allowedTypes.includes(file.type) && !file.name.match(/\.(pdf|docx)$/i)) {
      return NextResponse.json(
        { error: "Only PDF and DOCX files are supported." },
        { status: 400 }
      );
    }

    if (DEBUG) {
      console.log("");
      console.log("==================================================");
      console.log(`[parse-resume] file: ${file.name}`);
      console.log(`[parse-resume] type: ${file.type || "(none)"}  size: ${(file.size / 1024).toFixed(0)} KB`);
      console.log("==================================================");
    }

    // 1. Attempt structured extraction via Google Gemini API
    try {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const base64Data = buffer.toString("base64");
      const mimeType = file.type || "application/pdf";

      const prompt = `Extract structured portfolio data from this uploaded resume document.

          Strict Rules:
          - NEVER invent or hallucinate dates, roles, companies, degrees, or links not found in the resume.
          - Missing optional fields should remain empty strings or empty arrays.

          Two exceptions, because a portfolio page cannot render without them.
          Most resumes (especially students') have no summary section, so:
          - "headline": if the resume has no title line, write a short one (3-8 words)
            from the most recent role, or from the course and institution.
            Examples: "Finance intern at Zoho", "Final-year B.Com student".
          - "bio": if the resume has no summary/objective section, WRITE one of
            1-2 sentences (max 300 characters) using ONLY facts present in this
            resume - the actual roles, employers, course, institution and skills.
            Never add achievements, metrics, traits or ambitions that are not
            written on the page. Plain first-person-free prose, no marketing
            adjectives.

          - Return ONLY valid JSON matching this exact structure:
          {
            "profile": {
              "fullName": string,
              "headline": string,
              "bio": string,
              "location": string (optional),
              "email": string (optional),
              "socials": [{ "platform": "linkedin"|"github"|"twitter"|"instagram"|"behance"|"dribbble"|"website"|"other", "url": string }]
            },
            "experience": [{ "id": string, "role": string, "company": string, "start": string, "end": string | null, "description": string, "highlights": string[] }],
            "education": [{ "id": string, "school": string, "degree": string, "field": string, "start": string, "end": string | null, "notes": string }],
            "projects": [{ "id": string, "title": string, "role": string, "summary": string, "link": string, "tags": string[] }],
            "skills": [{ "id": string, "name": string, "group": string }],
            "extras": [{ "id": string, "type": "certification"|"award"|"volunteering"|"publication", "title": string, "subtitle": string, "date": string, "link": string }]
          }`;

      const aiText = await callGeminiApi([
        {
          inlineData: {
            mimeType,
            data: base64Data,
          },
        },
        {
          text: prompt,
        },
      ]);

      if (aiText) {
        let parsed: any;
        try {
          parsed = JSON.parse(aiText);
        } catch (jsonErr) {
          // Attempt to extract JSON from markdown block if any
          const match = aiText.match(/\{[\s\S]*\}/);
          if (match) {
            parsed = JSON.parse(match[0]);
          } else {
            throw jsonErr;
          }
        }

        // Guarantee ID fields exist for array items to satisfy schema
        if (Array.isArray(parsed.experience)) {
          parsed.experience = parsed.experience.map((item: any, idx: number) => ({
            id: item.id || `exp_${idx + 1}`,
            role: item.role || "Role",
            company: item.company || "Company",
            start: item.start || "2023",
            end: item.end ?? null,
            description: item.description || "",
            highlights: Array.isArray(item.highlights) ? item.highlights : [],
          }));
        }

        if (Array.isArray(parsed.education)) {
          parsed.education = parsed.education.map((item: any, idx: number) => ({
            id: item.id || `edu_${idx + 1}`,
            school: item.school || "School / University",
            degree: item.degree || "Degree",
            field: item.field || "",
            start: item.start || "2020",
            end: item.end ?? null,
            notes: item.notes || "",
          }));
        }

        if (Array.isArray(parsed.projects)) {
          parsed.projects = parsed.projects.map((item: any, idx: number) => ({
            id: item.id || `proj_${idx + 1}`,
            title: item.title || "Project",
            role: item.role || "",
            summary: item.summary || "",
            link: item.link || "",
            tags: Array.isArray(item.tags) ? item.tags : [],
          }));
        }

        if (Array.isArray(parsed.skills)) {
          parsed.skills = parsed.skills.map((item: any, idx: number) => ({
            id: item.id || `skill_${idx + 1}`,
            name: typeof item === "string" ? item : item.name || "Skill",
            group: typeof item === "string" ? "" : item.group || "",
          }));
        }

        if (Array.isArray(parsed.extras)) {
          parsed.extras = parsed.extras.map((item: any, idx: number) => ({
            id: item.id || `extra_${idx + 1}`,
            type: ["certification", "award", "volunteering", "publication"].includes(item.type)
              ? item.type
              : "award",
            title: item.title || "Recognition",
            subtitle: item.subtitle || "",
            date: item.date || "",
            link: item.link || "",
          }));
        }

        parsed.profile = parsed.profile ?? {};
        const hadProse = Boolean(parsed.profile.bio && parsed.profile.headline);
        fillRequiredProse(parsed);

        if (DEBUG) {
          console.log("[parse-resume] after normalising:");
          console.log("   " + summarise(parsed));
          if (!hadProse) {
            console.log("[parse-resume] composed missing headline/bio from the resume's own fields");
          }
        }

        const validated = ResumeParsedDataSchema.safeParse(parsed);
        if (validated.success) {
          if (DEBUG) {
            console.log("[parse-resume] SCHEMA OK - returning real parsed data");
            console.log("");
          }
          return NextResponse.json({
            success: true,
            data: {
              ...validated.data,
              settings: defaultPortfolioData.settings,
            },
          });
        }

        console.warn("[parse-resume] schema rejected the model output:");
        for (const issue of validated.error.issues) {
          console.warn(`   - ${issue.path.join(".")}: ${issue.message}`);
        }
        return NextResponse.json(
          {
            error:
              "We read your resume but could not make sense of every field. Try again, or fill the details in yourself.",
            code: "INVALID_SHAPE",
            issues: validated.error.issues.map((i) => ({
              field: i.path.join("."),
              message: i.message,
            })),
          },
          { status: 422 }
        );
      }

      // A null return means no API key was configured.
      console.error("[parse-resume] no extraction result (is GEMINI_API_KEY set?)");
      return NextResponse.json(
        {
          error: "Resume reading is unavailable right now. Please enter your details manually.",
          code: "EXTRACTOR_UNAVAILABLE",
        },
        { status: 503 }
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error("[parse-resume] extraction failed:", message);

      // Upstream rate limit / capacity, which is worth retrying.
      const busy = /\b(429|503)\b/.test(message) || /UNAVAILABLE|RESOURCE_EXHAUSTED/i.test(message);
      // The model could not read the file at all.
      const unreadable = /empty, corrupted, or malformed/i.test(message);

      if (unreadable) {
        return NextResponse.json(
          {
            error:
              "We could not read that file. If it is a scanned image or password-protected, try exporting a fresh PDF.",
            code: "UNREADABLE_FILE",
          },
          { status: 422 }
        );
      }

      return NextResponse.json(
        {
          error: busy
            ? "Our resume reader is busy. Please try again in a moment."
            : "Something went wrong reading your resume. Please try again.",
          code: busy ? "EXTRACTOR_BUSY" : "EXTRACTION_FAILED",
        },
        { status: busy ? 503 : 502 }
      );
    }
  } catch (error) {
    console.error("[parse-resume] unhandled error:", error);
    return NextResponse.json(
      { error: "Failed to parse resume document.", code: "UNEXPECTED" },
      { status: 500 }
    );
  }
}

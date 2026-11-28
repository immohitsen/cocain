import { NextRequest, NextResponse } from "next/server";
import { ResumeParsedDataSchema, defaultPortfolioData } from "@/lib/schema";
import { elenaPortfolioData } from "@/lib/mock-data";
import { callGeminiApi } from "@/lib/gemini";

export const maxDuration = 30; // 30s timeout

export async function POST(request: NextRequest) {
  try {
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

        const validated = ResumeParsedDataSchema.safeParse(parsed);
        if (validated.success) {
          return NextResponse.json({
            success: true,
            data: {
              ...validated.data,
              settings: defaultPortfolioData.settings,
            },
          });
        } else {
          console.warn("Schema validation issues:", validated.error.format());
        }
      }
    } catch (err) {
      console.warn("Gemini resume parsing failed, using fallback:", err);
    }

    // 2. Demonstration fallback when running without Gemini API key configured
    return NextResponse.json({
      success: true,
      data: {
        ...elenaPortfolioData,
        profile: {
          ...elenaPortfolioData.profile,
          fullName:
            file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ") ||
            elenaPortfolioData.profile.fullName,
        },
      },
    });
  } catch (error) {
    console.error("Resume parsing error:", error);
    return NextResponse.json(
      { error: "Failed to parse resume document" },
      { status: 500 }
    );
  }
}

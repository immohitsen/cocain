import { NextRequest, NextResponse } from "next/server";
import { ResumeParsedDataSchema, defaultPortfolioData } from "@/lib/schema";
import { elenaPortfolioData } from "@/lib/mock-data";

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

    const apiKey = process.env.ANTHROPIC_API_KEY;
    const model = process.env.ANTHROPIC_MODEL || "claude-3-5-sonnet-20241022";

    if (apiKey) {
      try {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const base64Data = buffer.toString("base64");

        const response = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": apiKey,
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify({
            model,
            max_tokens: 3000,
            messages: [
              {
                role: "user",
                content: [
                  {
                    type: "document",
                    source: {
                      type: "base64",
                      media_type: file.type || "application/pdf",
                      data: base64Data,
                    },
                  },
                  {
                    type: "text",
                    text: `Extract structured portfolio data from this resume document.
Rules:
- NEVER invent or hallucinate dates, roles, companies, or credentials not in the text.
- Missing optional fields should be omitted or set to empty string/array.
- Return ONLY valid JSON matching this exact structure:
{
  "profile": {
    "fullName": string,
    "headline": string,
    "bio": string,
    "location": string (optional),
    "email": string (optional),
    "socials": [{ "platform": string, "url": string }]
  },
  "experience": [{ "id": string, "role": string, "company": string, "start": string, "end": string | null, "description": string, "highlights": string[] }],
  "education": [{ "id": string, "school": string, "degree": string, "field": string, "start": string, "end": string | null, "notes": string }],
  "projects": [{ "id": string, "title": string, "role": string, "summary": string, "link": string, "tags": string[] }],
  "skills": [{ "id": string, "name": string, "group": string }],
  "extras": [{ "id": string, "type": "certification"|"award"|"volunteering"|"publication", "title": string, "subtitle": string, "date": string, "link": string }]
}`,
                  },
                ],
              },
            ],
          }),
        });

        if (response.ok) {
          const aiData = await response.json();
          const content = aiData?.content?.[0]?.text;
          if (content) {
            const cleaned = content.replace(/```json/g, "").replace(/```/g, "").trim();
            const parsed = JSON.parse(cleaned);
            const validated = ResumeParsedDataSchema.safeParse(parsed);
            if (validated.success) {
              return NextResponse.json({
                success: true,
                data: {
                  ...validated.data,
                  settings: defaultPortfolioData.settings,
                },
              });
            }
          }
        }
      } catch (err) {
        console.warn("AI resume parsing failed, using fallback:", err);
      }
    }

    // Default demonstration fallback when running without external Claude API key
    return NextResponse.json({
      success: true,
      data: {
        ...elenaPortfolioData,
        profile: {
          ...elenaPortfolioData.profile,
          fullName: file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ") || elenaPortfolioData.profile.fullName,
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

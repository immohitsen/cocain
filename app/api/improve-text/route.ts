import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { z } from "zod";
import { callGeminiApi } from "@/lib/gemini";

const ImproveTextSchema = z.object({
  text: z.string().min(1, "Text is required"),
  field: z.enum(["bio", "highlight", "summary", "role"]).default("bio"),
  count: z.number().int().min(1).max(5).default(3),
});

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

    const json = await request.json();
    const parsed = ImproveTextSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request data", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { text, field, count } = parsed.data;

    // 1. Attempt generation via Google Gemini API
    try {
      const prompt = `You are an elite portfolio and resume copywriter for non-tech professionals (marketing, design, finance, operations, fresh graduates).
Provide exactly ${count} distinct, polished, professional rewrites of the following ${field}.

Rules:
- NEVER fabricate fake metrics, facts, companies, or credentials not in the original text.
- Make it punchy, clear, confident, and action-oriented.
- Return ONLY valid JSON in this exact shape: { "suggestions": ["rewrite 1", "rewrite 2", "rewrite 3"] }

Original text:
"""${text}"""`;

      const aiText = await callGeminiApi([{ text: prompt }]);

      if (aiText) {
        const result = JSON.parse(aiText);
        if (Array.isArray(result.suggestions) && result.suggestions.length > 0) {
          return NextResponse.json({ suggestions: result.suggestions });
        }
      }
    } catch (err) {
      console.warn("Gemini API call failed, falling back to smart heuristic rewrites:", err);
    }

    // 2. Contextual heuristic fallbacks when API key is offline or not yet configured
    const fallbacks: string[] = [];

    if (field === "bio") {
      fallbacks.push(
        `${text.trim()} Dedicated to delivering quantifiable impact, strategic alignment, and operational excellence.`,
        `Results-driven professional with deep expertise in execution. ${text.trim()}`,
        `${text.trim()} Focused on bridging strategic vision with measurable business outcomes.`
      );
    } else if (field === "highlight") {
      fallbacks.push(
        `Spearheaded key initiatives: ${text.replace(/^[•\-*\s]+/, "")}`,
        `Delivered measurable improvements across core metrics: ${text.replace(/^[•\-*\s]+/, "")}`,
        `Accelerated execution and velocity by driving ${text.replace(/^[•\-*\s]+/, "")}`
      );
    } else {
      fallbacks.push(
        `High-impact initiative: ${text}`,
        `Comprehensive project delivering end-to-end value: ${text}`,
        `Strategic implementation focused on measurable performance: ${text}`
      );
    }

    return NextResponse.json({
      suggestions: fallbacks.slice(0, count),
    });
  } catch (error) {
    console.error("Improve text error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

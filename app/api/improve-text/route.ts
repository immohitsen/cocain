import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const ImproveTextSchema = z.object({
  text: z.string().min(1, "Text is required"),
  field: z.enum(["bio", "highlight", "summary", "role"]).default("bio"),
  count: z.number().int().min(1).max(5).default(3),
});

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const parsed = ImproveTextSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request data", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { text, field, count } = parsed.data;
    const apiKey = process.env.ANTHROPIC_API_KEY;
    const model = process.env.ANTHROPIC_MODEL || "claude-3-5-sonnet-20241022";

    if (apiKey) {
      try {
        const response = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": apiKey,
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify({
            model,
            max_tokens: 1000,
            messages: [
              {
                role: "user",
                content: `You are an elite portfolio copywriter for non-tech professionals. 
Provide exactly ${count} distinct, polished, professional rewrites of the following ${field}. 
Rules:
- Never fabricate fake facts, metrics, or roles not present in the original.
- Make it punchy, clear, confident, and action-oriented.
- Return ONLY valid JSON in this exact shape: { "suggestions": ["rewrite 1", "rewrite 2", "rewrite 3"] }

Original text:
"""${text}"""`,
              },
            ],
          }),
        });

        if (response.ok) {
          const aiData = await response.json();
          const content = aiData?.content?.[0]?.text;
          if (content) {
            const cleaned = content.replace(/```json/g, "").replace(/```/g, "").trim();
            const result = JSON.parse(cleaned);
            if (Array.isArray(result.suggestions) && result.suggestions.length > 0) {
              return NextResponse.json({ suggestions: result.suggestions });
            }
          }
        }
      } catch (err) {
        console.warn("Anthropic API call failed, falling back to smart heuristic rewrites:", err);
      }
    }

    // Heuristic contextual fallbacks when API key is not present or offline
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

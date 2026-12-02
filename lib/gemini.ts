export interface GeminiPart {
  text?: string;
  inlineData?: {
    mimeType: string;
    data: string; // base64
  };
}

export interface GeminiOptions {
  temperature?: number;
  responseMimeType?: string;
  model?: string;
}

/**
 * Call the Google Gemini REST API
 */

/**
 * Verbose request/response logging for the resume pipeline.
 *
 * Off in production on purpose: a resume is personal data and must not end up
 * in server logs. Set DEBUG_GEMINI=1 to force it on anywhere.
 */
const DEBUG = process.env.DEBUG_GEMINI === "1" || process.env.NODE_ENV !== "production";

export async function callGeminiApi(
  parts: GeminiPart[],
  options?: GeminiOptions
): Promise<string | null> {
  const apiKey =
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  if (!apiKey) {
    if (DEBUG) {
      console.log("");
      console.log("[gemini] NO API KEY FOUND - set GEMINI_API_KEY in .env.local");
      console.log("[gemini] the caller will silently fall back to demo data");
      console.log("");
    }
    return null;
  }

  const rawModel =
    options?.model ||
    process.env.GEMINI_MODEL ||
    process.env.NEXT_PUBLIC_GEMINI_MODEL ||
    "gemini-3.5-flash-lite";

  // Clean model name in case the user specified "models/gemini-..."
  const cleanModel = rawModel.replace(/^models\//, "").trim();

  const modelsToTry = Array.from(new Set([cleanModel, "gemini-3.5-flash-lite", "gemini-flash-latest"]));

  let lastError: Error | null = null;

  for (const currentModel of modelsToTry) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${currentModel}:generateContent?key=${apiKey}`;

      if (DEBUG) {
        const inline = parts.find((p) => p.inlineData);
        const textPart = parts.find((p) => p.text);
        console.log("");
        console.log(`[gemini] --> ${currentModel}`);
        if (inline) {
          const kb = Math.round((inline.inlineData!.data.length * 3) / 4 / 1024);
          console.log(
            `[gemini]     attachment: ${inline.inlineData!.mimeType}, ~${kb} KB`
          );
          console.log(
            "[gemini]     (the PDF itself is sent as base64 - nothing is text-extracted first)"
          );
        }
        if (textPart) {
          console.log(`[gemini]     prompt: ${textPart.text!.length} chars`);
        }
      }

      const response = await fetch(endpoint, {
        method: "POST",
        signal: AbortSignal.timeout(25000),
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts,
            },
          ],
          generationConfig: {
            temperature: options?.temperature ?? 0.2,
            responseMimeType: options?.responseMimeType ?? "application/json",
          },
        }),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        console.warn(`Gemini model ${currentModel} returned ${response.status}:`, errorBody);
        lastError = new Error(`Gemini API returned status ${response.status}: ${errorBody}`);
        continue; // try next candidate model
      }

      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (DEBUG) {
        const usage = data?.usageMetadata;
        const finish = data?.candidates?.[0]?.finishReason ?? "?";
        console.log(`[gemini] <-- ${currentModel}  finishReason=${finish}`);
        if (usage) {
          console.log(
            `[gemini]     tokens: prompt=${usage.promptTokenCount} output=${usage.candidatesTokenCount} total=${usage.totalTokenCount}`
          );
        }
        console.log(
          `[gemini] ===== RAW MODEL OUTPUT (${rawText?.length ?? 0} chars) =====`
        );
        console.log(rawText ?? "(empty)");
        console.log("[gemini] ===== END RAW MODEL OUTPUT =====");
        console.log("");
      }

      if (!rawText) {
        if (DEBUG) {
          console.log(`[gemini] ${currentModel} returned no text, trying the next model`);
        }
        continue;
      }

      // Strip possible markdown fences if returned
      return rawText.replace(/```json/gi, "").replace(/```/g, "").trim();
    } catch (err: any) {
      console.warn(`Attempt with ${currentModel} failed:`, err.message);
      lastError = err;
    }
  }

  if (lastError) {
    throw lastError;
  }
  return null;
}

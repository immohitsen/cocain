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
export async function callGeminiApi(
  parts: GeminiPart[],
  options?: GeminiOptions
): Promise<string | null> {
  const apiKey =
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  if (!apiKey) {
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

      if (!rawText) {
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

import { PortfolioData, defaultPortfolioData, PortfolioDataSchema } from "./schema";

const STORAGE_KEY = "folio_user_draft_v1";

/**
 * Load portfolio draft from localStorage with schema validation
 * Falls back to defaultPortfolioData if no draft exists or if corrupt
 */
export function loadDraftFromStorage(): PortfolioData {
  if (typeof window === "undefined") {
    return defaultPortfolioData;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return defaultPortfolioData;
    }

    const parsed = JSON.parse(raw);
    const validated = PortfolioDataSchema.safeParse(parsed);
    if (validated.success) {
      return validated.data;
    } else {
      console.warn("Stored draft failed schema validation, resetting to default:", validated.error);
      return defaultPortfolioData;
    }
  } catch (err) {
    console.error("Failed to read draft from localStorage:", err);
    return defaultPortfolioData;
  }
}

/**
 * Save portfolio draft to localStorage
 */
export function saveDraftToStorage(data: PortfolioData): boolean {
  if (typeof window === "undefined") return false;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (err) {
    console.error("Failed to save draft to localStorage:", err);
    return false;
  }
}

/**
 * Clear current draft from localStorage
 */
export function clearDraftFromStorage(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error("Failed to clear draft:", err);
  }
}

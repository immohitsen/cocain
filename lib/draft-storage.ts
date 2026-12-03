import { PortfolioData, emptyPortfolioData, PortfolioDraftSchema } from "./schema";

const STORAGE_KEY = "folio_user_draft_v1";

/**
 * Load portfolio draft from localStorage.
 *
 * Validated with PortfolioDraftSchema, not the strict publish schema: a draft
 * in progress legitimately has no name/headline/bio yet, and validating it
 * against the strict one discarded real work on every reload.
 *
 * Falls back to a blank portfolio - never to the demo person.
 */
export function loadDraftFromStorage(): PortfolioData {
  if (typeof window === "undefined") {
    return emptyPortfolioData;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return emptyPortfolioData;
    }

    const parsed = JSON.parse(raw);
    const validated = PortfolioDraftSchema.safeParse(parsed);
    if (validated.success) {
      return validated.data;
    } else {
      console.warn("Stored draft failed validation, starting blank:", validated.error);
      return emptyPortfolioData;
    }
  } catch (err) {
    console.error("Failed to read draft from localStorage:", err);
    return emptyPortfolioData;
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

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BLUR_FADE_DELAY = 0.04;

export function firstNameOf(name: string) {
  return name.trim().split(/\s+/)[0] ?? name;
}

export function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? [parts[0][0], parts[parts.length - 1][0]] : [parts[0]?.[0] ?? "?"];
  return letters.join("").toUpperCase();
}

export function period(start?: string, end?: string, openEnded = true) {
  const s = start?.trim();
  const e = end?.trim() || (openEnded && s ? "Present" : "");
  if (s && e) return `${s} - ${e}`;
  return s || e || "";
}

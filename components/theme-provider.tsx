"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

/**
 * Class-based theming for the whole app.
 *
 * `attribute="class"` is what Tailwind's `darkMode: ["class"]` reads, and it is
 * also what the magic template's theme.css keys off (`:where(.dark) .tpl-magic`),
 * so one provider drives both the SaaS chrome and a published portfolio.
 */
export function ThemeProvider({ children, ...props }: ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}

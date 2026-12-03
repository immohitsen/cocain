import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/**
 * Geist is the dashboard's typeface. The marketing pages keep Fraunces +
 * Plus Jakarta; a product surface wants a neutral UI face with real tabular
 * figures, which those two are not built for. Loaded here, applied only where
 * `font-ui` is used.
 */
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-ui",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-ui-mono",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cocain - Your resume, but alive.",
  description:
    "Turns a resume or a short form into a live, beautifully designed personal portfolio website in under 5 minutes. For students and non-tech professionals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: next-themes sets the class on <html> before
    // React hydrates, so the server and client markup differ by design.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${fraunces.variable} ${geist.variable} ${geistMono.variable}`}
    >
      {/* The palette comes from tokens now, not hardcoded hex. Surfaces that
          are dark by design carry their own .dark class. */}
      <body className="min-h-screen font-sans bg-background text-foreground antialiased selection:bg-[#FF4500] selection:text-white">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Folio — Your resume, but alive.",
  description:
    "Turns a resume or a short form into a live, beautifully designed personal portfolio website in under 5 minutes. For students and non-tech professionals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} scroll-smooth`}
    >
      <body className="min-h-screen font-sans bg-[#050505] text-white antialiased selection:bg-[#FF4500] selection:text-white">
        {children}
      </body>
    </html>
  );
}

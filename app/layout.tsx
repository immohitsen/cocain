import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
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
    <html
      lang="en"
      className={`${plusJakarta.variable} ${fraunces.variable} scroll-smooth`}
    >
      <body className="min-h-screen font-sans bg-[#050505] text-white antialiased selection:bg-[#FF4500] selection:text-white">
        {children}
      </body>
    </html>
  );
}

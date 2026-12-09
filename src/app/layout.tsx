import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Strata — Edge Telemetry & Atomic UI Component Showcase",
  description:
    "Inspect distributed edge traces in real time and explore Strata's strict TypeScript atomic design system: Buttons, Badges, Cards, Modals, and responsive navigation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-[#09090B] text-[#FAFAFA] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#FAFAFA] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#09090B]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

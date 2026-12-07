import React, { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ShuffleLoader } from "@/components/ui/ShuffleLoader";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://vexvit.com";

export const viewport: Viewport = {
  themeColor: "#050816",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vexvit — White-Label App Ecosystems & Custom Engineering",
    template: "%s | Vexvit",
  },
  description:
    "Launch production-ready white-label apps (Food, Taxi, Quick Commerce, Pharmacy, Services, Hotels, Super App) or custom Web, Mobile, AI & Cloud software in days.",
  keywords: [
    "Vexvit",
    "white label app development",
    "food delivery app clone",
    "taxi booking app",
    "quick commerce platform",
    "super app development",
    "custom web and mobile engineering",
    "AI copilot integration",
  ],
  authors: [{ name: "Vexvit Engineering Studio", url: SITE_URL }],
  creator: "Vexvit",
  publisher: "Vexvit",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Vexvit",
    title: "Vexvit — Launch Digital Platforms in Days",
    description:
      "Production-ready white-label suites & in-house Web, Mobile, AI, and Cloud engineering built for speed.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vexvit — White-Label App Ecosystems & Custom Engineering",
    description:
      "Deploy branded Food, Taxi, Quick Commerce, Pharmacy, Services, Hotels & Super Apps in days.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32 16x16", type: "image/x-icon" },
    ],
    shortcut: "/favicon.ico",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF5E6] text-[#1F241B] selection:bg-blue-600 selection:text-white">
        <MotionProvider>
          <ShuffleLoader />
          <Suspense fallback={null}>
            <SmoothScrollProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </SmoothScrollProvider>
          </Suspense>
        </MotionProvider>
      </body>
    </html>
  );
}

import React, { Suspense } from "react";
import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TechnoLoader } from "@/components/ui/TechnoLoader";
import { ScrollCharacterGuide } from "@/components/motion/ScrollCharacterGuide";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Vexvit — White-Label App Ecosystems & Custom Engineering",
  description:
    "Launch production-ready white-label platforms (Food, Taxi, Quick Commerce, Pharmacy, Services, Hotels, Super App) or build custom Web, Mobile, AI & Cloud software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f5efe6] text-[#131418] selection:bg-blue-600 selection:text-white">
        <MotionProvider>
          <TechnoLoader />
          <Suspense fallback={null}>
            <SmoothScrollProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <ScrollCharacterGuide />
              <Footer />
            </SmoothScrollProvider>
          </Suspense>
        </MotionProvider>
      </body>
    </html>
  );
}

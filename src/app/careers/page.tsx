"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, MapPin, Plus } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";

const OPEN_ROLES = [
  {
    id: "mern-next",
    title: "Full-Stack Engineer (Next.js / Node.js)",
    team: "Core Web & SaaS",
    location: "Indore · Hybrid",
    summary:
      "Architect multi-tenant admin consoles, clean interactive web interfaces, and scalable Node.js + PostgreSQL APIs.",
    requirements: [
      "2+ years with React, Next.js App Router, TypeScript & Tailwind CSS",
      "Strong command of REST/WebSockets and relational data modeling",
      "Eye for responsive polish and 60fps UI transitions",
    ],
  },
  {
    id: "flutter-mobile",
    title: "Mobile Product Engineer (Flutter / React Native)",
    team: "White-Label Suites",
    location: "Indore · On-Site",
    summary:
      "Build and customize consumer, courier, and driver apps with live map tracking and smooth micro-interactions.",
    requirements: [
      "Published production Android & iOS apps on stores",
      "Experience with real-time GPS sockets, push notifications & payments",
      "Clean state management and performance profiling",
    ],
  },
  {
    id: "ui-motion",
    title: "UI/UX & Motion Designer",
    team: "Design Systems",
    location: "Indore · Hybrid",
    summary:
      "Craft spatial dark & warm editorial design systems, interactive Figma prototypes, and scroll-choreographed web experiences.",
    requirements: [
      "Portfolio showcasing modern web apps and mobile ecosystems",
      "Fluency in Figma design tokens, component variants & motion specs",
      "Strong understanding of accessibility and responsive layouts",
    ],
  },
  {
    id: "growth-bd",
    title: "Solutions & Growth Strategist",
    team: "Partner & Client Success",
    location: "Indore · On-Site",
    summary:
      "Lead live white-label product demos, map founder requirements to platform capabilities, and grow global partnerships.",
    requirements: [
      "Strong SaaS/agency discovery and live product demo skills",
      "Clear written & verbal communication with founders worldwide",
      "Understanding of on-demand commerce and custom software lifecycles",
    ],
  },
];

export default function CareersPage() {
  const [openRole, setOpenRole] = useState<string>("mern-next");

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build real products shipped worldwide."
        description="Join a craft-obsessed pod of engineers, mobile builders, and designers working together under one roof."
        backHref="/"
        backLabel="Back to home"
      />

      <section className="bg-[#f5efe6] text-[#131418] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-3">
          {OPEN_ROLES.map((role) => {
            const isOpen = openRole === role.id;
            return (
              <div
                key={role.id}
                className="clean-skeuo-card rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenRole(isOpen ? "" : role.id)}
                  className="w-full p-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5c5852]">
                      <span className="font-medium text-blue-600">{role.team}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {role.location}
                      </span>
                    </div>
                    <h2 className="mt-1 text-lg font-semibold text-[#131418] display-tracking">
                      {role.title}
                    </h2>
                  </div>

                  <span
                    className={`clean-btn-light flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                      isOpen ? "rotate-45 text-blue-600" : "text-[#131418]"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden border-t border-black/[0.06]"
                    >
                      <div className="p-5 space-y-3 bg-[#faf8f4]">
                        <p className="text-xs sm:text-sm text-[#5c5852] leading-relaxed">
                          {role.summary}
                        </p>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-[#3a3733]">
                          {role.requirements.map((req) => (
                            <li key={req} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-1">
                          <Link
                            href={`/contact?role=${role.id}`}
                            className="clean-btn-ink inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-white"
                          >
                            <span>Apply for this role</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

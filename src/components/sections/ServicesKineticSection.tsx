"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { ENGINEERING_SERVICES, EngineeringService } from "@/data/services";
import { TextReveal } from "@/components/ui/TextReveal";
import { InteractiveGridBg } from "@/components/backgrounds/InteractiveGridBg";
import { SmoothScrollReveal } from "@/components/motion/SmoothScrollReveal";
import { SERVICE_ILLUSTRATIONS } from "@/components/illustrations/StudioIllustrations";

/**
 * Hover.dev Hover Image Links row: tracks pointer cursor to spring a floating
 * tilted SVG preview card while keeping collapsed text minimal and clickable.
 */
function HoverImageServiceRow({
  service,
  isOpen,
  onToggle,
}: {
  service: EngineeringService;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 260, damping: 24 });
  const mouseYSpring = useSpring(y, { stiffness: 260, damping: 24 });

  const top = useTransform(mouseYSpring, [0.5, -0.5], ["38%", "62%"]);
  const left = useTransform(mouseXSpring, [0.5, -0.5], ["56%", "72%"]);

  const SvgIllustration = SERVICE_ILLUSTRATIONS[service.id];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!rowRef.current) return;
    const rect = rowRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={rowRef}
      onMouseMove={handleMouseMove}
      initial="initial"
      whileHover="whileHover"
      className="group relative border-b border-black/[0.08]"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
      >
        <div className="flex items-center gap-4 sm:gap-6 min-w-0">
          <span className="text-xs font-medium text-[#53584D]">
            {service.index}
          </span>
          <motion.h3
            variants={{
              initial: { x: 0 },
              whileHover: { x: 10 },
            }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="text-lg sm:text-2xl font-semibold text-[#1F241B] group-hover:text-blue-700 transition-colors truncate"
          >
            {service.title}
          </motion.h3>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline rounded-full bg-white px-3 py-1 text-xs font-medium text-[#53584D] border border-black/[0.06]">
            {service.typicalTimeline}
          </span>

          <motion.span
            variants={{
              initial: { x: 8, opacity: 0 },
              whileHover: { x: 0, opacity: 1 },
            }}
            transition={{ duration: 0.2 }}
            className="hidden md:flex items-center text-blue-600"
          >
            <ArrowRight className="h-5 w-5" />
          </motion.span>

          <span
            className={`flex h-8 w-8 items-center justify-center rounded-full border border-black/10 transition-transform duration-300 ${
              isOpen
                ? "rotate-45 bg-[#1F241B] text-white"
                : "bg-white text-[#1F241B]"
            }`}
          >
            <Plus className="h-4 w-4" />
          </span>
        </div>
      </button>

      {/* Hover Image Link Floating SVG Preview (Desktop hover) */}
      {SvgIllustration && (
        <motion.div
          variants={{
            initial: { scale: 0, rotate: "-12.5deg", opacity: 0 },
            whileHover: { scale: 1, rotate: "10deg", opacity: 1 },
          }}
          transition={{ type: "spring", stiffness: 280, damping: 22 }}
          style={{
            top,
            left,
            translateX: "-50%",
            translateY: "-50%",
          }}
          aria-hidden="true"
          className="hidden md:flex pointer-events-none absolute z-20 h-24 w-32 items-center justify-center rounded-2xl bg-white shadow-2xl border border-black/10 p-3"
        >
          <SvgIllustration className="h-16 w-16" />
        </motion.div>
      )}

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden"
          >
            <div className="pb-6 pl-8 sm:pl-10 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-9 space-y-3">
                <p className="text-xs sm:text-sm text-[#53584D] leading-relaxed">
                  {service.tagline}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#1F241B] border border-black/[0.06]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div>
                  <Link
                    href={`/contact?service=${service.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-500"
                  >
                    <span>Scope {service.title.split("&")[0].trim()}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {SvgIllustration && (
                <div className="sm:col-span-3 flex items-center justify-center rounded-2xl bg-white p-3 border border-black/[0.06]">
                  <SvgIllustration className="h-16 w-16" />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function ServicesKineticSection() {
  const [expandedId, setExpandedId] = useState<string>("web");

  return (
    <section
      id="services"
      className="relative bg-[#FAF5E6] text-[#1F241B] py-14 sm:py-20 border-t border-black/[0.06] overflow-x-clip"
    >
      <InteractiveGridBg variant="light" />

      <SmoothScrollReveal className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-black/[0.08]">
          <div>
            <p className="text-xs font-medium text-blue-600">
              Custom Engineering
            </p>
            <TextReveal
              as="h2"
              text="Web, Mobile, AI & Cloud."
              className="mt-1.5 text-2xl sm:text-4xl font-semibold text-[#1F241B] display-tracking leading-[1.18]"
            />
          </div>

          <Link
            href="/services"
            className="clean-btn-light rounded-full px-4 py-2 text-xs font-medium text-[#1F241B] inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Explore studio</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="bg-[#FAF5E6]/75 backdrop-blur-xs">
          {ENGINEERING_SERVICES.map((service) => (
            <HoverImageServiceRow
              key={service.id}
              service={service}
              isOpen={expandedId === service.id}
              onToggle={() =>
                setExpandedId((prev) => (prev === service.id ? "" : service.id))
              }
            />
          ))}
        </div>
      </SmoothScrollReveal>
    </section>
  );
}

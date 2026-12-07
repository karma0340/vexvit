"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import {
  BRAND_CONTACT,
  PRIMARY_LINKS,
  SERVICE_NAV_ITEMS,
  SUITE_NAV_ITEMS,
} from "@/data/navigation";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

type FlyoutKey = "suites" | "services" | null;

export function Navbar() {
  const pathname = usePathname();
  const { scrollProgress } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [flyoutState, setFlyoutState] = useState<{
    key: FlyoutKey;
    path: string;
  }>({ key: null, path: pathname });
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);

  const activeFlyout = flyoutState.path === pathname ? flyoutState.key : null;
  const mobileOpen = mobileOpenPath === pathname;

  const setActiveFlyout = (
    next: FlyoutKey | ((prev: FlyoutKey) => FlyoutKey)
  ) => {
    setFlyoutState((prev) => {
      const current = prev.path === pathname ? prev.key : null;
      const resolved = typeof next === "function" ? next(current) : next;
      return { key: resolved, path: pathname };
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top scroll progress indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[70] h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#DDD2FA] via-[#38BDF8] to-[#CBEB9E] transition-transform duration-75 origin-left"
          style={{
            transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})`,
          }}
        />
      </div>

      {/* Hover.dev Flyout Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#050816]/85 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.22)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav
            aria-label="Primary navigation"
            className="flex items-center justify-between h-16 sm:h-18"
          >
            <Link
              href="/"
              className="flex items-center gap-2.5 text-white focus:outline-none"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FAF5E6] text-[#050816] text-xs font-bold">
                V
              </span>
              <span className="text-base font-semibold tracking-tight">
                {BRAND_CONTACT.brand}
              </span>
            </Link>

            {/* Desktop Nav with Anchored Flyout Popovers */}
            <div
              className="hidden md:flex items-center gap-1 lg:gap-2"
              onMouseLeave={() => setActiveFlyout(null)}
            >
              {/* Suites Flyout Trigger */}
              <div
                className="relative"
                onMouseEnter={() => setActiveFlyout("suites")}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveFlyout((prev) =>
                      prev === "suites" ? null : "suites"
                    )
                  }
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    activeFlyout === "suites" || pathname.startsWith("/products")
                      ? "bg-white/14 text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  <span>Suites</span>
                  <ChevronDown
                    className={`h-3 w-3 transition-transform duration-200 ${
                      activeFlyout === "suites" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeFlyout === "suites" && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute left-1/2 top-full pt-3 -translate-x-1/2 z-50"
                    >
                      <div className="relative w-[420px] rounded-2xl bg-[#FAF5E6] text-[#1F241B] p-5 shadow-2xl border border-black/10">
                        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 bg-[#FAF5E6] border-l border-t border-black/10" />
                        <div className="grid grid-cols-2 gap-2">
                          {SUITE_NAV_ITEMS.slice(0, 6).map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setActiveFlyout(null)}
                              className="rounded-xl p-2.5 hover:bg-white transition-colors"
                            >
                              <p className="text-xs font-semibold text-[#1F241B]">
                                {item.label.replace("Vexvit ", "")}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#53584D] line-clamp-1">
                                {item.description}
                              </p>
                            </Link>
                          ))}
                        </div>
                        <Link
                          href="/products"
                          onClick={() => setActiveFlyout(null)}
                          className="mt-3 pt-3 border-t border-black/10 flex items-center justify-between text-xs font-semibold text-blue-600 hover:text-blue-500"
                        >
                          <span>Compare all 8 suites</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Services Flyout Trigger */}
              <div
                className="relative"
                onMouseEnter={() => setActiveFlyout("services")}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveFlyout((prev) =>
                      prev === "services" ? null : "services"
                    )
                  }
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    activeFlyout === "services" || pathname === "/services"
                      ? "bg-white/14 text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-3 w-3 transition-transform duration-200 ${
                      activeFlyout === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeFlyout === "services" && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute left-1/2 top-full pt-3 -translate-x-1/2 z-50"
                    >
                      <div className="relative w-72 rounded-2xl bg-[#FAF5E6] text-[#1F241B] p-4 shadow-2xl border border-black/10 space-y-1">
                        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 bg-[#FAF5E6] border-l border-t border-black/10" />
                        {SERVICE_NAV_ITEMS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setActiveFlyout(null)}
                            className="block rounded-xl p-2.5 hover:bg-white transition-colors"
                          >
                            <p className="text-xs font-semibold text-[#1F241B]">
                              {item.label}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#53584D] line-clamp-1">
                              {item.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {PRIMARY_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setActiveFlyout(null)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-white/14 text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <MagneticButton href="/contact" variant="white" size="sm">
                <span>Book Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>

              <button
                type="button"
                onClick={() =>
                  setMobileOpenPath((prev) =>
                    prev === pathname ? null : pathname
                  )
                }
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white cursor-pointer"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile (< md): Hover.dev Liquid Side Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileOpenPath(null)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="fixed top-0 right-0 bottom-0 w-[84vw] max-w-xs bg-[#050816] text-white shadow-2xl pt-20 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
            >
              {/* Animated Liquid SVG Wave Edge along left boundary */}
              <svg
                aria-hidden="true"
                viewBox="0 0 80 800"
                preserveAspectRatio="none"
                className="pointer-events-none absolute top-0 -left-10 h-full w-10 fill-[#050816]"
              >
                <motion.path
                  initial={{ d: "M 80 0 Q -20 400 80 800 L 80 0 Z" }}
                  animate={{ d: "M 80 0 Q 32 400 80 800 L 80 0 Z" }}
                  exit={{ d: "M 80 0 Q -20 400 80 800 L 80 0 Z" }}
                  transition={{ type: "spring", stiffness: 180, damping: 20 }}
                />
              </svg>

              <div className="space-y-4">
                <p className="text-xs font-medium text-slate-400">Navigation</p>
                <div className="space-y-1.5">
                  {[
                    { label: "All Product Suites", href: "/products" },
                    { label: "Custom Engineering", href: "/services" },
                    ...PRIMARY_LINKS,
                    { label: "Contact", href: "/contact" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i, duration: 0.25 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpenPath(null)}
                        className="flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-base font-medium text-slate-100 hover:bg-white/[0.08] transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-slate-400" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <MagneticButton
                  href="/contact"
                  variant="white"
                  size="md"
                  className="w-full"
                >
                  <span>Book Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

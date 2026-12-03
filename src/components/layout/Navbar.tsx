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

type DropdownKey = "suites" | "services" | null;

export function Navbar() {
  const pathname = usePathname();
  const { scrollProgress } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownState, setDropdownState] = useState<{
    key: DropdownKey;
    path: string;
  }>({ key: null, path: pathname });
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);

  const activeDropdown =
    dropdownState.path === pathname ? dropdownState.key : null;
  const mobileOpen = mobileOpenPath === pathname;

  const setActiveDropdown = (
    next: DropdownKey | ((prev: DropdownKey) => DropdownKey)
  ) => {
    setDropdownState((prev) => {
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
      {/* Hairline scroll progress */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[70] h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 transition-transform duration-75 origin-left"
          style={{
            transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})`,
          }}
        />
      </div>

      {/* Borderless edge-to-edge sleek header */}
      <header
        onMouseLeave={() => setActiveDropdown(null)}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || activeDropdown
            ? "bg-[#060b1d]/82 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.22)]"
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
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#060b1d] text-xs font-bold tracking-tight">
                V
              </span>
              <span className="text-base font-semibold tracking-tight">
                {BRAND_CONTACT.brand}
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-2">
              <button
                type="button"
                onMouseEnter={() => setActiveDropdown("suites")}
                onClick={() =>
                  setActiveDropdown((prev) =>
                    prev === "suites" ? null : "suites"
                  )
                }
                className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  activeDropdown === "suites" || pathname.startsWith("/products")
                    ? "bg-white/12 text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Suites
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-200 ${
                    activeDropdown === "suites" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <button
                type="button"
                onMouseEnter={() => setActiveDropdown("services")}
                onClick={() =>
                  setActiveDropdown((prev) =>
                    prev === "services" ? null : "services"
                  )
                }
                className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  activeDropdown === "services" || pathname === "/services"
                    ? "bg-white/12 text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Services
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-200 ${
                    activeDropdown === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {PRIMARY_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setActiveDropdown(null)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-white/12 text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <div className="hidden sm:block">
                <MagneticButton href="/contact" variant="white" size="sm">
                  <span>Book Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
              <button
                type="button"
                onClick={() =>
                  setMobileOpenPath((prev) =>
                    prev === pathname ? null : pathname
                  )
                }
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white cursor-pointer"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </nav>

          {/* Clean Borderless Dropdown */}
          <AnimatePresence>
            {activeDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -6, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -6, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden pb-5 pt-2"
              >
                {activeDropdown === "suites" ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {SUITE_NAV_ITEMS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-xl p-2.5 hover:bg-white/[0.06] transition-colors"
                      >
                        <p className="text-xs font-medium text-white">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400 line-clamp-1">
                          {item.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {SERVICE_NAV_ITEMS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-xl p-2.5 hover:bg-white/[0.06] transition-colors"
                      >
                        <p className="text-xs font-medium text-white">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400 line-clamp-1">
                          {item.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#060b1d]/96 backdrop-blur-2xl pt-20 pb-8 px-5 overflow-y-auto lg:hidden"
          >
            <div className="mx-auto max-w-md space-y-5">
              <div className="space-y-1.5">
                <p className="text-[11px] font-medium text-slate-400 px-2">
                  Platforms
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/products"
                    className="col-span-2 rounded-2xl bg-white/[0.06] px-4 py-3 text-sm font-medium text-white flex items-center justify-between"
                  >
                    <span>All 8 Product Suites</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </Link>
                  {SUITE_NAV_ITEMS.slice(0, 6).map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-xl bg-white/[0.04] px-3.5 py-2.5 text-xs text-slate-200 truncate"
                    >
                      {item.label.replace("Vexvit ", "")}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-medium text-slate-400 px-2">
                  Studio
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "Services", href: "/services" },
                    ...PRIMARY_LINKS,
                    { label: "Contact", href: "/contact" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="rounded-xl bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-slate-200"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              <MagneticButton
                href="/contact"
                variant="white"
                size="md"
                className="w-full"
              >
                Book Live Demo
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

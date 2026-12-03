"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Clock,
  LayoutDashboard,
  Smartphone,
  Store,
  X,
} from "lucide-react";
import { ProductSuite } from "@/data/products";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface SuitePreviewDrawerProps {
  suite: ProductSuite | null;
  onClose: () => void;
}

export function SuitePreviewDrawer({
  suite,
  onClose,
}: SuitePreviewDrawerProps) {
  const [roleState, setRoleState] = useState<{
    slug: string;
    role: "customer" | "partner" | "admin";
  }>({ slug: "", role: "customer" });

  const activeRole =
    suite && roleState.slug === suite.slug ? roleState.role : "customer";

  useEffect(() => {
    if (!suite) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [suite, onClose]);

  const activePanel =
    suite?.panels.find((p) => p.role === activeRole) ?? suite?.panels[0];

  const roleIcon = (role: "customer" | "partner" | "admin") => {
    if (role === "customer") return <Smartphone className="h-3.5 w-3.5" />;
    if (role === "partner") return <Store className="h-3.5 w-3.5" />;
    return <LayoutDashboard className="h-3.5 w-3.5" />;
  };

  return (
    <AnimatePresence>
      {suite && activePanel && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={suite.name}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 h-full w-full max-w-xl overflow-y-auto spatial-frame text-slate-100 p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-3 pb-5 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2.5 text-xs text-slate-400">
                  <span>{suite.category}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <Clock className="h-3 w-3" />
                    {suite.launchTime}
                  </span>
                </div>
                <h3 className="mt-1.5 text-2xl font-semibold text-white display-tracking">
                  {suite.name}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{suite.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close suite preview"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-200 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6">
              <div className="grid grid-cols-3 gap-1 rounded-xl bg-black/30 p-1">
                {suite.panels.map((panel) => {
                  const isActive = panel.role === activeRole;
                  return (
                    <button
                      key={panel.role}
                      type="button"
                      onClick={() =>
                        setRoleState({ slug: suite.slug, role: panel.role })
                      }
                      className={`relative flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "text-white"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="drawer-role-pill"
                          className="absolute inset-0 rounded-lg bg-blue-600"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        {roleIcon(panel.role)}
                        <span className="truncate">{panel.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePanel.role}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 rounded-2xl spatial-card p-5"
                >
                  <h4 className="text-base font-medium text-white">
                    {activePanel.headline}
                  </h4>

                  <div className="mt-3.5 grid grid-cols-2 gap-3">
                    {activePanel.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-white/[0.04] p-3"
                      >
                        <p className="text-[11px] text-slate-400">{m.label}</p>
                        <p className="mt-0.5 text-lg font-semibold text-white">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-2">
                    {activePanel.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-300"
                      >
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/products/${suite.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300"
              >
                <span>Open suite page</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <MagneticButton
                href={`/contact?suite=${suite.slug}`}
                variant="white"
                size="md"
                onClick={onClose}
              >
                <span>Request Demo</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

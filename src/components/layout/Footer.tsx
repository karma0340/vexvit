"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import {
  BRAND_CONTACT,
  PRIMARY_LINKS,
  SERVICE_NAV_ITEMS,
  SUITE_NAV_ITEMS,
} from "@/data/navigation";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="relative bg-[#050816] text-slate-200">
      <div
        aria-hidden="true"
        className="h-7 w-full bg-[#FAF5E6]"
      >
        <div className="h-full w-full rounded-t-[32px] bg-[#050816]" />
      </div>
      <div className="mx-auto max-w-6xl px-5 pt-10 pb-10 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div>
            <h2 className="text-2xl sm:text-4xl font-semibold text-white display-tracking">
              Ready to launch your platform?
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Start with a white-label ecosystem or partner with our engineering pod.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton href="/contact" variant="white" size="md">
              <span>Book Demo</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full spatial-pill px-4 py-2.5 text-xs font-medium text-slate-200 hover:text-white cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                  <span>{BRAND_CONTACT.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-b border-white/10">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 text-white">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0e1118] text-xs font-bold">
                V
              </span>
              <span className="text-base font-semibold tracking-tight">
                {BRAND_CONTACT.brand}
              </span>
            </Link>
            <p className="mt-3 text-xs text-slate-400 leading-relaxed max-w-xs">
              {BRAND_CONTACT.tagline}
            </p>
            <p className="mt-3 text-[11px] text-slate-500">
              {BRAND_CONTACT.location}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-white mb-3">Suites</p>
            <ul className="space-y-2 text-xs text-slate-400">
              {SUITE_NAV_ITEMS.slice(0, 6).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-white mb-3">Services</p>
            <ul className="space-y-2 text-xs text-slate-400">
              {SERVICE_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-white mb-3">Studio</p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/products" className="hover:text-white">
                  All Platforms
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white">
                  Capabilities
                </Link>
              </li>
              {PRIMARY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {BRAND_CONTACT.legal}. Interactive scenes by{" "}
            <a
              href="https://rive.app/marketplace/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-white underline underline-offset-2"
            >
              Rive Community (CC BY)
            </a>{" "}
            &{" "}
            <a
              href="https://icons8.com/illustrations"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-white underline underline-offset-2"
            >
              Icons8
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="inline-flex items-center gap-1.5 rounded-full spatial-pill px-3.5 py-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}

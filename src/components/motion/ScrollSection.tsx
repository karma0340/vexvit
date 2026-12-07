"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollSectionProps {
  children: React.ReactNode;
  className?: string;
  staggerSelector?: string;
}

/**
 * Disciplined two-beat GSAP ScrollTrigger entrance:
 * 1) Heading/header containers settle first
 * 2) Content cards/containers reveal smoothly in staggered sequence
 * Starts opacity at 0.12 (never trapped invisible) and clears inline styles on finish.
 */
export function ScrollSection({
  children,
  className = "",
  staggerSelector = "[data-animate-item]",
}: ScrollSectionProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const headings = rootRef.current?.querySelectorAll("[data-animate-heading]");
      const items = rootRef.current?.querySelectorAll(staggerSelector);

      if (headings && headings.length > 0) {
        gsap.from(headings, {
          opacity: 0.15,
          y: 16,
          duration: 0.48,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 88%",
            once: true,
          },
        });
      }

      if (items && items.length > 0) {
        gsap.from(items, {
          opacity: 0.15,
          y: 22,
          scale: 0.982,
          duration: 0.54,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 86%",
            once: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [staggerSelector]);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}

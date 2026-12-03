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
 * GSAP ScrollTrigger staggered entrance that keeps elements visible (never traps
 * elements at opacity: 0 behind pinned sections) and animates y + subtle scale.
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
      const items = rootRef.current?.querySelectorAll(staggerSelector);
      if (!items || items.length === 0) return;

      gsap.from(items, {
        y: 22,
        scale: 0.985,
        duration: 0.55,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [staggerSelector]);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}

"use client";

import React, { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const AmbientHeroCanvas = dynamic(
  () => import("@/components/three/AmbientHeroCanvas"),
  { ssr: false }
);

function subscribeMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getMotionSnapshot() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerSnapshot() {
  return false;
}

export function HeroCanvasWrapper() {
  const enabled = useSyncExternalStore(
    subscribeMotion,
    getMotionSnapshot,
    getServerSnapshot
  );

  if (!enabled) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(99,102,241,0.2),transparent_55%)]"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-85"
    >
      <AmbientHeroCanvas />
    </div>
  );
}

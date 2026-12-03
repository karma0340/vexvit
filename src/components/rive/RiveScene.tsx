"use client";

import React, { useEffect, useRef, useState } from "react";
import { Alignment, Fit, Layout, useRive } from "@rive-app/react-canvas";

export interface RiveSceneProps {
  src: string;
  artboard?: string;
  stateMachine?: string;
  animations?: string | string[];
  hoverInputName?: string;
  clickInputName?: string;
  numberInputs?: Record<string, number>;
  triggerPulse?: { name: string; count: number } | null;
  hideNodes?: string[];
  fit?: "contain" | "cover";
  alignment?: "center" | "right" | "bottomRight";
  className?: string;
  fallback?: React.ReactNode;
}

function RiveCanvasInner({
  src,
  artboard,
  stateMachine,
  animations,
  hoverInputName,
  clickInputName,
  numberInputs,
  triggerPulse,
  hideNodes,
  fit = "contain",
  alignment = "center",
  className = "",
  onError,
}: Omit<RiveSceneProps, "fallback"> & { onError: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);

  const riveAlignment =
    alignment === "right"
      ? Alignment.CenterRight
      : alignment === "bottomRight"
        ? Alignment.BottomRight
        : Alignment.Center;

  const { rive, RiveComponent } = useRive(
    {
      src,
      artboard,
      stateMachine,
      animations: !stateMachine ? animations : undefined,
      autoplay: true,
      layout: new Layout({
        fit: fit === "cover" ? Fit.Cover : Fit.Contain,
        alignment: riveAlignment,
      }),
      onLoadError: () => onError(),
    },
    {
      useDevicePixelRatio: true,
      shouldResizeCanvasToContainer: true,
    }
  );

  // Hide specified named artboard nodes cleanly when available
  useEffect(() => {
    if (!rive || !hideNodes || hideNodes.length === 0) return;
    try {
      const targetArtboard = artboard ? rive.getArtboard(artboard) : null;
      const native = targetArtboard?.nativeArtboard;
      if (!native) return;
      hideNodes.forEach((nodeName) => {
        try {
          const n = native.node(nodeName);
          if (n) {
            n.scaleX = 0;
            n.scaleY = 0;
          }
        } catch {
          // Node may not exist on all artboards
        }
      });
    } catch {
      // Safe fallback if artboard node lookup is unavailable
    }
  }, [rive, artboard, hideNodes]);

  // Pause offscreen Rive canvases for smooth 60fps Lenis scrolling
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !rive) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          rive.play();
        } else {
          rive.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rive]);

  // Sync numeric inputs when props change
  useEffect(() => {
    if (!rive || !stateMachine || !numberInputs) return;
    const inputs = rive.stateMachineInputs(stateMachine);
    if (!inputs) return;
    Object.entries(numberInputs).forEach(([name, val]) => {
      const target = inputs.find((i) => i.name === name);
      if (target) target.value = val;
    });
  }, [rive, stateMachine, numberInputs]);

  // Fire trigger inputs when triggerPulse count increments
  useEffect(() => {
    if (!rive || !stateMachine || !triggerPulse || triggerPulse.count === 0)
      return;
    const inputs = rive.stateMachineInputs(stateMachine);
    const target = inputs?.find((i) => i.name === triggerPulse.name);
    if (target && typeof target.fire === "function") {
      target.fire();
    }
  }, [rive, stateMachine, triggerPulse]);

  const setBoolInput = (name: string | undefined, value: boolean) => {
    if (!rive || !stateMachine || !name) return;
    const inputs = rive.stateMachineInputs(stateMachine);
    const target = inputs?.find((i) => i.name === name);
    if (target) target.value = value;
  };

  const fireTriggerInput = (name: string | undefined) => {
    if (!rive || !stateMachine || !name) return;
    const inputs = rive.stateMachineInputs(stateMachine);
    const target = inputs?.find((i) => i.name === name);
    if (target && typeof target.fire === "function") target.fire();
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setBoolInput(hoverInputName, true)}
      onMouseLeave={() => setBoolInput(hoverInputName, false)}
      onClick={() => fireTriggerInput(clickInputName)}
      className={`relative h-full w-full ${className}`}
    >
      <RiveComponent className="h-full w-full" />
    </div>
  );
}

export function RiveScene({
  src,
  fallback = null,
  ...rest
}: RiveSceneProps) {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    let active = true;
    const checkAsset = async () => {
      try {
        const res = await fetch(src, { method: "HEAD" });
        if (active) setAvailable(res.ok);
      } catch {
        if (active) setAvailable(false);
      }
    };
    checkAsset();
    return () => {
      active = false;
    };
  }, [src]);

  if (available !== true || errored) {
    return <>{fallback}</>;
  }

  return (
    <RiveCanvasInner
      src={src}
      {...rest}
      onError={() => setErrored(true)}
    />
  );
}

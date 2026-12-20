"use client";

import React, { useEffect, useRef } from "react";
import { registerBuild } from "./engine";

interface BuildProps {
  children: React.ReactNode;
  label: string;
  tool?: string;
  /** Extra scroll distance before this item starts building (stagger siblings). */
  order?: number;
  /** Time-driven build (used for the hero) instead of scroll-driven. */
  auto?: { delay: number; duration: number };
  className?: string;
}

/**
 * Wraps any UI block. The block is drawn into existence by the builder cursor:
 * a selection frame with handles is dragged from the top-left corner while the
 * content is revealed underneath it.
 */
export default function Build({
  children,
  label,
  tool = "Frame",
  order = 0,
  auto,
  className = "",
}: BuildProps) {
  const ref = useRef<HTMLDivElement>(null);
  const autoDelay = auto?.delay;
  const autoDuration = auto?.duration;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return registerBuild(el, {
      label,
      tool,
      order,
      auto:
        autoDelay !== undefined && autoDuration !== undefined
          ? { delay: autoDelay, duration: autoDuration }
          : undefined,
    });
  }, [label, tool, order, autoDelay, autoDuration]);

  return (
    <div ref={ref} className={`build ${className}`}>
      <div className="build__ghost" aria-hidden="true" />
      <div className="build__content">{children}</div>
      <div className="build__frame" aria-hidden="true">
        <span className="build__chip">
          <b>{tool}</b> {label}
        </span>
        <span className="build__dim" data-dim />
        <u />
        <u />
        <u />
        <u />
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import { startEngine } from "./engine";

/** Fixed overlay: the builder cursor, a build HUD and a page progress bar. */
export default function BuilderCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const action = useRef<HTMLSpanElement>(null);
  const hud = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cursor.current || !action.current || !hud.current || !bar.current) return;
    return startEngine({
      cursor: cursor.current,
      action: action.current,
      hud: hud.current,
      bar: bar.current,
    });
  }, []);

  return (
    <>
      <div className="topbar" aria-hidden="true">
        <div ref={bar} className="topbar__fill" />
      </div>

      <div className="hud" aria-hidden="true">
        <i className="hud__dot" />
        <span ref={hud}>0 / 0 components built</span>
      </div>

      <div ref={cursor} className="bcursor" aria-hidden="true">
        <i className="bcursor__ripple" />
        <svg className="bcursor__arrow" width="26" height="26" viewBox="0 0 24 24">
          <defs>
            <linearGradient id="bcg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <path
            d="M3 2 L3 19 L7.5 14.8 L10.8 22 L14 20.6 L10.8 13.6 L17.5 13.4 Z"
            fill="url(#bcg)"
            stroke="#fff"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
        <div className="bcursor__tag">
          <b>Aniket</b>
          <span ref={action}>Building…</span>
        </div>
      </div>
    </>
  );
}

"use client";

import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

/** Mounts the WebGL scene only on the client and when motion is allowed. */
export default function Scene() {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setOk(!reduce);
  }, []);

  return ok ? (
    <div className="scene" aria-hidden="true">
      <Scene3D />
    </div>
  ) : null;
}

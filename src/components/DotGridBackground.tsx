"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const DotGrid = dynamic(() => import("./DotGrid"), { ssr: false });

export function DotGridBackground() {
  const [ready, setReady] = useState(false);

  // Let the page content load first; the dots then arrive with their intro animation.
  useEffect(() => {
    const enable = () => setReady(true);
    if (typeof window.requestIdleCallback === "function") {
      const idle = window.requestIdleCallback(enable, { timeout: 2000 });
      return () => window.cancelIdleCallback(idle);
    }
    const timeout = window.setTimeout(enable, 800);
    return () => window.clearTimeout(timeout);
  }, []);

  if (!ready) return null;

  return (
    <DotGrid
      baseColor="#d9b8c6"
      activeColor="#c2185b"
      darkBaseColor="#4a3540"
      darkActiveColor="#ec6f9e"
      shape="circle"
      dotSize={4}
      gap={22}
      proximity={160}
      strength={0.7}
      bounce={0.6}
      tension={0.4}
      returnDuration={0.8}
      shockRadius={320}
      shockStrength={5}
      swell={0.8}
      stretch={0.5}
      glow={0.35}
      fade={0}
      intro
      opacity={0.7}
      mouseInteraction
      clickShock
      className="h-full w-full"
    />
  );
}

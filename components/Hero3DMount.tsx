"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

/* Static metallic fallback — shown while WebGL loads, and permanently for
   reduced-motion users or devices without WebGL. Pure CSS, zero JS cost. */
function BitFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div
        className="relative h-56 w-56 animate-float rounded-[28%] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.55)]"
        style={{
          background:
            "conic-gradient(from 210deg, #fafbfc, #aeb6c2, #e6e9ee, #8b95a5, #f2f4f7, #aeb6c2, #fafbfc)",
          clipPath:
            "polygon(30% 4%, 70% 4%, 96% 30%, 96% 70%, 70% 96%, 30% 96%, 4% 70%, 4% 30%)",
        }}
        aria-hidden="true"
      >
        <div className="absolute inset-[34%] rounded-full border-2 border-accent/70" />
      </div>
    </div>
  );
}

const Hero3D = dynamic(() => import("./Hero3D"), {
  ssr: false,
  loading: () => <BitFallback />,
});

export default function Hero3DMount({ className = "" }: { className?: string }) {
  const [use3D, setUse3D] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Cheap WebGL capability probe
    let webgl = false;
    try {
      const c = document.createElement("canvas");
      webgl = !!(
        c.getContext("webgl2") || c.getContext("webgl")
      );
    } catch {
      webgl = false;
    }
    setUse3D(!reduce && webgl);
  }, []);

  return (
    <div className={`relative aspect-square w-full max-w-[30rem] ${className}`}>
      {use3D ? <Hero3D /> : <BitFallback />}
    </div>
  );
}

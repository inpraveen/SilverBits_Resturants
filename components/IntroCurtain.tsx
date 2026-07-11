"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/* First-visit intro. A pair of cream panels part like curtains to reveal
   the site, while the wordmark + a gold hairline draw in. Shows once per
   browser session (sessionStorage), and is skipped for reduced-motion. */

const EASE = [0.76, 0, 0.24, 1] as const; // heavy, couture easing
const HOLD_MS = 2600; // time before the curtains part

export default function IntroCurtain() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Returning within the same session → skip entirely (no flash of content).
    if (sessionStorage.getItem("sb_intro_seen") || reduce) {
      setShow(false);
      return;
    }
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      sessionStorage.setItem("sb_intro_seen", "1");
      setShow(false);
    }, HOLD_MS);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [reduce]);

  return (
    <AnimatePresence onExitComplete={() => (document.body.style.overflow = "")}>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[200] overflow-hidden"
          initial={false}
          exit={{ transition: { duration: 0.1 } }}
          aria-hidden="true"
        >
          {/* Two cream panels that part vertically */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-paper"
            initial={{ x: 0 }}
            exit={{ x: "-101%" }}
            transition={{ duration: 1.1, ease: EASE }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 bg-paper"
            initial={{ x: 0 }}
            exit={{ x: "101%" }}
            transition={{ duration: 1.1, ease: EASE }}
          />
          {/* thin gold seam where the panels meet */}
          <motion.div
            className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[color:var(--grad-2)] to-transparent"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          />

          {/* Centre wordmark + tagline (fades before the parting) */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeIn" } }}
          >
            <motion.div
              className="mb-6 flex h-14 w-14 items-center justify-center"
              initial={{ opacity: 0, rotate: -25, scale: 0.6 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
            >
              <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label="Silver Bits mark">
                <polygon
                  points="30,6 70,6 94,30 94,70 70,94 30,94 6,70 6,30"
                  fill="none"
                  stroke="url(#introGold)"
                  strokeWidth="4"
                />
                <text
                  x="50"
                  y="50"
                  dominantBaseline="central"
                  textAnchor="middle"
                  className="font-display"
                  fontSize="46"
                  fill="url(#introGold)"
                >
                  S
                </text>
                <defs>
                  <linearGradient id="introGold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#e6cd92" />
                    <stop offset="0.55" stopColor="#c9a460" />
                    <stop offset="1" stopColor="#9c7434" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            <h1 className="overflow-hidden font-display text-4xl tracking-tight text-ink sm:text-6xl">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
              >
                Silver Bits
              </motion.span>
            </h1>

            {/* drawing gold rule */}
            <motion.span
              className="mt-5 block h-px w-40 origin-center bg-gradient-to-r from-transparent via-[color:var(--grad-2)] to-transparent"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1, ease: EASE, delay: 0.9 }}
            />

            <motion.p
              className="mt-5 text-[0.7rem] font-medium uppercase tracking-[0.42em] text-ink-soft"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 1.25 }}
            >
              Digital Atelier · Norwich
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Play,
  X,
  Globe,
  ChefHat,
  TrendingUp,
  BadgePercent,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;
const SCENES = [
  { key: "order", label: "Customers order in seconds", dur: 4200 },
  { key: "kitchen", label: "Orders hit the kitchen instantly", dur: 4200 },
  { key: "control", label: "Revenue stays with you", dur: 4200 },
  { key: "end", label: "0% commission. 100% yours.", dur: 5200 },
] as const;

/* Lightweight count-up for the film's numbers */
function Ticker({ to, prefix = "£" }: { to: number; prefix?: string }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf: number;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return (
    <span className="tabular-nums">
      {prefix}
      {v.toFixed(2)}
    </span>
  );
}

function Film({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const [scene, setScene] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const next = useCallback(() => {
    setScene((s) => (s + 1) % SCENES.length);
  }, []);

  useEffect(() => {
    if (reduce) return; // static storyboard for reduced motion
    timer.current = setTimeout(next, SCENES[scene].dur);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [scene, next, reduce]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const rows = [
    { name: "Margherita Pizza", price: "£11.50" },
    { name: "Grilled Salmon", price: "£16.90" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-graphite/80 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Restaurant Direct demo film"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-graphite text-silver-bright shadow-[0_60px_120px_-30px_rgba(0,0,0,0.8)]"
      >
        <div className="bg-blueprint absolute inset-0" aria-hidden="true" />

        {/* progress segments */}
        <div className="relative flex gap-1.5 px-5 pt-4">
          {SCENES.map((s, i) => (
            <div key={s.key} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
              {i === scene && !reduce && (
                <motion.div
                  key={`bar-${scene}`}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: s.dur / 1000, ease: "linear" }}
                  className="h-full bg-silver-bright"
                />
              )}
              {(i < scene || reduce) && <div className="h-full w-full bg-silver-bright/70" />}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close demo"
          className="absolute right-4 top-7 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-silver-bright transition-colors hover:bg-white/20 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* stage */}
        <div className="relative flex min-h-[380px] items-center justify-center px-6 py-10 sm:min-h-[420px]">
          <AnimatePresence mode="wait">
            {/* SCENE 1 — customer orders */}
            {scene === 0 && (
              <motion.div key="s0" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4, ease: EASE }} className="w-full max-w-sm">
                <div className="rounded-3xl border border-line-dark bg-graphite-soft p-5 shadow-2xl">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-silver/60">
                    <Globe className="h-3.5 w-3.5" /> order.your-restaurant.co.uk
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {rows.map((r, i) => (
                      <motion.div
                        key={r.name}
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.6, duration: 0.45, ease: EASE }}
                        className="flex items-center justify-between rounded-xl border border-line-dark bg-graphite px-4 py-3"
                      >
                        <span className="text-sm font-medium">{r.name}</span>
                        <motion.span
                          initial={{ scale: 1 }}
                          animate={{ scale: [1, 1.25, 1] }}
                          transition={{ delay: 0.9 + i * 0.6, duration: 0.35 }}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-silver-bright text-sm font-bold text-graphite"
                        >
                          +
                        </motion.span>
                      </motion.div>
                    ))}
                  </div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.1, duration: 0.4 }}
                    className="mt-4 flex items-center justify-between rounded-xl bg-accent px-4 py-3 text-white"
                  >
                    <span className="text-sm font-semibold">Pay now</span>
                    <span className="font-display text-lg"><Ticker to={28.4} /></span>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {/* SCENE 2 — kitchen */}
            {scene === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4, ease: EASE }} className="w-full max-w-md">
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-silver/60">
                  <ChefHat className="h-3.5 w-3.5" /> Kitchen display — live
                </p>
                <motion.div
                  initial={{ opacity: 0, y: 60, rotate: -2 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ delay: 0.4, type: "spring", stiffness: 160, damping: 16 }}
                  className="rounded-2xl border border-line-dark bg-graphite-soft p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">#41 · Table 12</span>
                    <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">
                      preparing
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-silver/75">1× Margherita Pizza · 1× Grilled Salmon</p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-3 text-xs text-[#7fd6a4]"
                  >
                    Received 0.4s after payment — no phone calls, no aggregator tablets.
                  </motion.p>
                </motion.div>
              </motion.div>
            )}

            {/* SCENE 3 — owner control */}
            {scene === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4, ease: EASE }} className="w-full max-w-md">
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-silver/60">
                  <TrendingUp className="h-3.5 w-3.5" /> Owner portal — today
                </p>
                <div className="rounded-2xl border border-line-dark bg-graphite-soft p-5">
                  <p className="text-sm text-silver/60">Today&apos;s revenue</p>
                  <p className="font-display text-4xl text-metal"><Ticker to={432.1} /></p>
                  <div className="mt-4 flex h-16 items-end gap-1.5">
                    {[35, 55, 40, 70, 60, 90, 75, 100].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.4 + i * 0.09, duration: 0.5, ease: EASE }}
                        className="flex-1 rounded-t bg-accent/80"
                      />
                    ))}
                  </div>
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4 }}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#7fd6a4]/15 px-3 py-1.5 text-xs font-semibold text-[#7fd6a4]"
                  >
                    <BadgePercent className="h-3.5 w-3.5" /> £86.42 saved vs 20% aggregator fees
                  </motion.p>
                </div>
              </motion.div>
            )}

            {/* SCENE 4 — end card */}
            {scene === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: EASE }} className="text-center">
                <p className="font-display text-4xl leading-tight sm:text-5xl">
                  0% commission.{" "}
                  <span className="text-metal italic">100% yours.</span>
                </p>
                <p className="mx-auto mt-4 max-w-sm text-silver/70">
                  Restaurant Direct — online, table and walk-in ordering with the
                  kitchen and your data in one owned system.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/enquiry?interest=early-access"
                    onClick={onClose}
                    className="group inline-flex items-center gap-2 rounded-full bg-silver-bright px-6 py-3 text-sm font-semibold text-graphite transition-all hover:bg-white active:scale-[0.97] cursor-pointer"
                  >
                    Claim Early Access Pricing
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a
                    href="/portal/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line-dark px-6 py-3 text-sm font-medium text-silver-bright transition-all hover:bg-white/[0.06] cursor-pointer"
                  >
                    Try the Owner Portal
                  </a>
                  <button
                    type="button"
                    onClick={() => setScene(0)}
                    aria-label="Replay demo"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line-dark text-silver transition-colors hover:bg-white/[0.06] cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* caption */}
        <div className="relative border-t border-line-dark px-6 py-4">
          <AnimatePresence mode="wait">
            <motion.p
              key={scene}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="text-center text-sm font-medium text-silver/80"
            >
              {SCENES[scene].label}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** CTA button that plays the Restaurant Direct demo film in a modal. */
export function DemoCta({
  dark = false,
  size = "md",
  children = "View Restaurant Direct Demo",
}: {
  dark?: boolean;
  size?: "md" | "lg";
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group inline-flex items-center justify-center gap-2 rounded-full border font-medium transition-all duration-200 active:scale-[0.97] cursor-pointer ${
          size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-[0.95rem]"
        } ${
          dark
            ? "border-line-dark text-silver-bright hover:border-silver/60 hover:bg-white/[0.04]"
            : "border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/[0.03]"
        }`}
      >
        <Play className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
        {children}
      </button>
      <AnimatePresence>{open && <Film onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}

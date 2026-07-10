"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Flame, ShoppingBag, Wifi, ChefHat } from "lucide-react";

const items = [
  { name: "Margherita Pizza", price: "£11.50", tag: "Wood-fired" },
  { name: "Grilled Salmon", price: "£16.90", tag: "Chef's pick" },
  { name: "Truffle Rigatoni", price: "£14.20", tag: "New" },
];

/** Stylised Restaurant Direct ordering interface — pure code, no images. */
export default function RestaurantMock({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`relative ${className}`}
      initial={reduce ? false : { opacity: 0, y: 40, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1200 }}
    >
      {/* Ordering window */}
      <div className="overflow-hidden rounded-2xl border border-line-dark bg-graphite-soft shadow-[0_40px_80px_-24px_rgba(0,0,0,0.55)]">
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-line-dark px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3a4150]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3a4150]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3a4150]" />
          </div>
          <p className="text-xs font-medium tracking-wide text-silver/60">
            order.your-restaurant.co.uk
          </p>
          <Wifi className="h-3.5 w-3.5 text-silver/40" aria-hidden="true" />
        </div>

        <div className="grid sm:grid-cols-[1.5fr_1fr]">
          {/* Menu list */}
          <div className="border-b border-line-dark p-5 sm:border-b-0 sm:border-r">
            <div className="flex items-center justify-between">
              <p className="font-display text-lg text-silver-bright">Menu</p>
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-1 text-[0.7rem] font-semibold text-[#9db4ff]">
                <Flame className="h-3 w-3" /> Direct · 0% commission
              </span>
            </div>
            <ul className="mt-4 space-y-3">
              {items.map((it, i) => (
                <motion.li
                  key={it.name}
                  initial={reduce ? false : { opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35 + i * 0.12, duration: 0.5 }}
                  className="flex items-center justify-between rounded-xl border border-line-dark bg-graphite px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-silver-bright">
                      {it.name}
                    </p>
                    <p className="text-xs text-silver/50">{it.tag}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold tabular-nums text-silver">
                      {it.price}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-silver-bright text-sm font-semibold text-graphite">
                      +
                    </span>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Basket / kitchen flow */}
          <div className="flex flex-col justify-between p-5">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-silver/50">
                <ShoppingBag className="h-3.5 w-3.5" /> Your order
              </p>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between text-silver/80">
                  <span>Margherita Pizza</span>
                  <span className="tabular-nums">£11.50</span>
                </div>
                <div className="flex justify-between text-silver/80">
                  <span>Grilled Salmon</span>
                  <span className="tabular-nums">£16.90</span>
                </div>
                <div className="rule-fade my-3 h-px" />
                <div className="flex justify-between font-semibold text-silver-bright">
                  <span>Total</span>
                  <span className="tabular-nums">£28.40</span>
                </div>
                <p className="text-right text-[0.7rem] text-[#7fd6a4]">
                  Platform fees: £0.00
                </p>
              </div>
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="mt-5 flex items-center gap-2 rounded-xl bg-accent px-4 py-3"
            >
              <ChefHat className="h-4 w-4 text-white" aria-hidden="true" />
              <div className="text-xs text-white">
                <p className="font-semibold">Sent to kitchen</p>
                <p className="text-white/70">Table 12 · 18:42</p>
              </div>
              <motion.span
                className="ml-auto h-2 w-2 rounded-full bg-white"
                animate={reduce ? undefined : { opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating chip */}
      <motion.div
        className="absolute -right-3 -top-4 rounded-full border border-line-dark bg-graphite px-4 py-2 text-xs font-semibold text-silver-bright shadow-xl sm:-right-6"
        animate={reduce ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-metal">100% yours</span>
      </motion.div>
    </motion.div>
  );
}

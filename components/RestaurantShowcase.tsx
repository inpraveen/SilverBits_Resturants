"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Star, Clock, MapPin, ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const dishes = [
  {
    name: "Wood-Fired Margherita",
    price: "£11.50",
    note: "San Marzano · buffalo mozzarella · basil",
    plate: "radial-gradient(circle at 35% 30%, #f7d488 0%, #e8a33d 45%, #b4571e 100%)",
  },
  {
    name: "Chargrilled Salmon",
    price: "£16.90",
    note: "Lemon butter · seasonal greens",
    plate: "radial-gradient(circle at 35% 30%, #f9b98a 0%, #e07a45 50%, #8a3b1d 100%)",
  },
  {
    name: "Truffle Rigatoni",
    price: "£14.20",
    note: "Wild mushroom · aged parmesan",
    plate: "radial-gradient(circle at 35% 30%, #f2e3bd 0%, #cfa85e 50%, #7c5a2b 100%)",
  },
];

/** A restaurant-website preview in the style of modern restaurant web design:
 *  warm cream canvas, espresso serif headlines, amber accents, dish-forward cards. */
export default function RestaurantShowcase() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: EASE }}
      className="overflow-hidden rounded-3xl border border-espresso/10 bg-cream shadow-[0_44px_90px_-30px_rgba(42,31,26,0.45)]"
    >
      {/* Browser chrome */}
      <div className="flex items-center justify-between border-b border-espresso/10 bg-cream-deep px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-espresso/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-espresso/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-espresso/15" />
        </div>
        <p className="text-xs font-medium tracking-wide text-espresso/50">
          your-restaurant.co.uk — powered by Restaurant Direct
        </p>
        <span className="w-10" aria-hidden="true" />
      </div>

      <div className="p-6 sm:p-10">
        {/* Restaurant hero */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.5, ease: EASE }}
              className="inline-flex items-center gap-1.5 rounded-full bg-basil/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-basil"
            >
              <Clock className="h-3 w-3" aria-hidden="true" /> Open · Kitchen till 22:00
            </motion.p>
            <motion.h3
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.6, ease: EASE }}
              className="mt-3 font-display text-3xl text-espresso sm:text-4xl"
            >
              Osteria <span className="italic text-amber">Lumina</span>
            </motion.h3>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.5, ease: EASE }}
              className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-espresso/60"
            >
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-amber text-amber" aria-hidden="true" />
                4.9 · 1,200+ direct orders
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Norwich Lanes
              </span>
            </motion.p>
          </div>
          <motion.button
            type="button"
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={reduce ? undefined : { scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ delay: 0.4, duration: 0.4, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-cream cursor-pointer"
          >
            Order direct — save 15%
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </div>

        <div className="my-7 h-px bg-espresso/10" aria-hidden="true" />

        {/* Dish cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          {dishes.map((d, i) => (
            <motion.div
              key={d.name}
              initial={reduce ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease: EASE }}
              whileHover={reduce ? undefined : { y: -6 }}
              className="group rounded-2xl border border-espresso/10 bg-white/70 p-5 transition-shadow duration-300 hover:shadow-[0_18px_40px_-16px_rgba(42,31,26,0.3)]"
            >
              {/* CSS-drawn plate */}
              <div className="relative mx-auto h-24 w-24">
                <motion.div
                  className="absolute inset-0 rounded-full shadow-[inset_0_-6px_14px_rgba(42,31,26,0.25),0_10px_22px_-8px_rgba(42,31,26,0.4)]"
                  style={{ background: d.plate }}
                  animate={reduce ? undefined : { rotate: [0, 4, 0, -4, 0] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: i }}
                />
                <div
                  className="absolute inset-[14%] rounded-full border border-white/40"
                  aria-hidden="true"
                />
              </div>
              <h4 className="mt-4 font-display text-lg leading-snug text-espresso">
                {d.name}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-espresso/55">{d.note}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-semibold tabular-nums text-espresso">
                  {d.price}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber text-sm font-bold text-white transition-transform duration-200 group-hover:scale-110">
                  +
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.75, duration: 0.5, ease: EASE }}
          className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl bg-espresso px-6 py-4 sm:flex-row sm:items-center"
        >
          <p className="text-sm text-cream/80">
            <span className="font-semibold text-cream">Every order goes direct.</span>{" "}
            No aggregator. No commission. Their brand, their customers.
          </p>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-amber">
            <motion.span
              className="h-2 w-2 rounded-full bg-amber"
              animate={reduce ? undefined : { opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              aria-hidden="true"
            />
            Live kitchen feed
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

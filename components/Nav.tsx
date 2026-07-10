"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  UtensilsCrossed,
  ShoppingCart,
  Users,
  Globe,
  LayoutGrid,
} from "lucide-react";
import Logo from "./Logo";

const products = [
  {
    href: "/restaurant-direct",
    label: "Restaurant Direct",
    desc: "Zero-commission restaurant ordering",
    icon: UtensilsCrossed,
    soon: false,
  },
  {
    href: "/products#websites",
    label: "Website Packages",
    desc: "Launch-ready websites from £120",
    icon: Globe,
    soon: false,
  },
  {
    href: "/products#software",
    label: "CRM · ERP · HRM",
    desc: "Business software, fully owned",
    icon: Users,
    soon: false,
  },
  {
    href: "/products#coming-soon",
    label: "E-commerce Platform",
    desc: "Full online store system",
    icon: ShoppingCart,
    soon: true,
  },
];

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);
  const [mobileProdOpen, setMobileProdOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Pages without a dark hero need ink-coloured nav text from the start
  const lightPage =
    pathname === "/privacy" || pathname === "/terms" || pathname === "/admin";
  const solid = scrolled || open || lightPage;
  const productActive =
    pathname.startsWith("/restaurant-direct") || pathname.startsWith("/products");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setProdOpen(false);
    setMobileProdOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function openProducts() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setProdOpen(true);
  }
  function scheduleCloseProducts() {
    closeTimer.current = setTimeout(() => setProdOpen(false), 140);
  }

  const desktopLink = (active: boolean) =>
    `relative rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors duration-200 cursor-pointer ${
      solid
        ? active
          ? "text-ink"
          : "text-ink-soft hover:text-ink hover:bg-ink/[0.04]"
        : active
          ? "text-white"
          : "text-silver/75 hover:text-white hover:bg-white/[0.06]"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-paper/85 backdrop-blur-md border-b border-line shadow-[0_1px_0_rgba(16,17,20,0.03)]"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <Link href="/" aria-label="Silver Bits home" className="cursor-pointer">
          <Logo dark={!solid} />
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-1 md:flex">
          <Link href="/" className={desktopLink(pathname === "/")}>
            Home
            {pathname === "/" && (
              <motion.span
                layoutId="nav-dot"
                className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
              />
            )}
          </Link>

          {/* Products dropdown */}
          <div
            className="relative"
            onMouseEnter={openProducts}
            onMouseLeave={scheduleCloseProducts}
          >
            <button
              type="button"
              onClick={() => setProdOpen(!prodOpen)}
              aria-expanded={prodOpen}
              aria-haspopup="true"
              className={`${desktopLink(productActive)} inline-flex items-center gap-1`}
            >
              Products
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  prodOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
              {productActive && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
                />
              )}
            </button>

            <AnimatePresence>
              {prodOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-1/2 top-full w-[22.5rem] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[0_24px_60px_-16px_rgba(16,17,20,0.25)]">
                    {products.map((p, i) => (
                      <motion.div
                        key={p.label}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 + i * 0.05, duration: 0.25 }}
                      >
                        <Link
                          href={p.href}
                          className="group flex items-start gap-3.5 rounded-xl px-3.5 py-3 transition-colors duration-150 hover:bg-ink/[0.04] cursor-pointer"
                        >
                          <span
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                              p.soon
                                ? "bg-ink/[0.05] text-ink-soft"
                                : "bg-ink text-white group-hover:bg-accent"
                            }`}
                          >
                            <p.icon className="h-4.5 w-4.5" aria-hidden="true" />
                          </span>
                          <span className="flex-1">
                            <span className="flex items-center gap-2 text-[0.92rem] font-semibold text-ink">
                              {p.label}
                              {p.soon && (
                                <span className="rounded-full bg-ink/[0.06] px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-wide text-ink-soft">
                                  Soon
                                </span>
                              )}
                            </span>
                            <span className="mt-0.5 block text-[0.82rem] text-ink-soft">
                              {p.desc}
                            </span>
                          </span>
                        </Link>
                      </motion.div>
                    ))}
                    <div className="mt-1 border-t border-line pt-1">
                      <Link
                        href="/products"
                        className="group flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-[0.88rem] font-medium text-ink-soft transition-colors duration-150 hover:bg-ink/[0.04] hover:text-ink cursor-pointer"
                      >
                        <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                        View all products
                        <ArrowUpRight className="ml-auto h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {links
            .filter((l) => l.href !== "/")
            .map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <Link key={l.href} href={l.href} className={desktopLink(active)}>
                  {l.label}
                  {active && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
                    />
                  )}
                </Link>
              );
            })}

          <Link
            href="/enquiry"
            className={`group ml-3 inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[0.92rem] font-medium transition-all duration-200 active:scale-[0.97] cursor-pointer ${
              solid
                ? "bg-ink text-white hover:bg-graphite-soft"
                : "bg-silver-bright text-graphite hover:bg-white"
            }`}
          >
            Enquiry
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors md:hidden cursor-pointer ${
            solid
              ? "text-ink hover:bg-ink/[0.05]"
              : "text-silver-bright hover:bg-white/[0.06]"
          }`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-b border-line bg-paper/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex h-[calc(100dvh-4rem)] flex-col justify-between overflow-y-auto px-5 pb-10 pt-4">
              <div className="space-y-1">
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05, duration: 0.25 }}
                >
                  <Link
                    href="/"
                    className="block rounded-xl px-4 py-4 font-display text-2xl text-ink transition-colors hover:bg-ink/[0.04] cursor-pointer"
                  >
                    Home
                  </Link>
                </motion.div>

                {/* Products accordion */}
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1, duration: 0.25 }}
                >
                  <button
                    type="button"
                    onClick={() => setMobileProdOpen(!mobileProdOpen)}
                    aria-expanded={mobileProdOpen}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-4 font-display text-2xl text-ink transition-colors hover:bg-ink/[0.04] cursor-pointer"
                  >
                    Products
                    <ChevronDown
                      className={`h-5 w-5 text-ink-soft transition-transform duration-200 ${
                        mobileProdOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence>
                    {mobileProdOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-1 pb-2 pl-4">
                          {products.map((p) => (
                            <Link
                              key={p.label}
                              href={p.href}
                              className="flex items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-ink/[0.04] cursor-pointer"
                            >
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                                  p.soon
                                    ? "bg-ink/[0.05] text-ink-soft"
                                    : "bg-ink text-white"
                                }`}
                              >
                                <p.icon className="h-4 w-4" aria-hidden="true" />
                              </span>
                              <span>
                                <span className="flex items-center gap-2 font-medium text-ink">
                                  {p.label}
                                  {p.soon && (
                                    <span className="rounded-full bg-ink/[0.06] px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-ink-soft">
                                      Soon
                                    </span>
                                  )}
                                </span>
                                <span className="block text-sm text-ink-soft">
                                  {p.desc}
                                </span>
                              </span>
                            </Link>
                          ))}
                          <Link
                            href="/products"
                            className="flex items-center gap-2 rounded-xl px-4 py-3 text-[0.95rem] font-medium text-accent cursor-pointer"
                          >
                            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                            View all products
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15, duration: 0.25 }}
                >
                  <Link
                    href="/about"
                    className="block rounded-xl px-4 py-4 font-display text-2xl text-ink transition-colors hover:bg-ink/[0.04] cursor-pointer"
                  >
                    About
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.25 }}
              >
                <Link
                  href="/enquiry"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-ink px-6 py-4 text-lg font-medium text-white active:scale-[0.98] transition-transform cursor-pointer"
                >
                  Make an Enquiry
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

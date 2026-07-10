import type { Metadata } from "next";
import {
  UtensilsCrossed,
  ShoppingCart,
  Users,
  ArrowRight,
  BarChart3,
  Briefcase,
  CalendarClock,
  Check,
  Globe,
  Megaphone,
  MessageCircle,
  Smartphone,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { PrimaryCta, DemoCta, TextCta } from "@/components/Buttons";
import {
  Reveal,
  Stagger,
  StaggerItem,
  LineReveal,
  TiltCard,
} from "@/components/motion";

export const metadata: Metadata = {
  title: "Products — Digital ownership and full control",
  description:
    "The full Silver Bits catalogue: Restaurant Direct, CRM, ERP, HRM and Project Management software, website packages from £120, and digital services.",
};

const software = [
  {
    icon: Users,
    title: "CRM System",
    text: "Lead and customer automation — pipelines, follow-ups and customer history in one owned system.",
    slug: "crm",
  },
  {
    icon: Briefcase,
    title: "ERP Solutions",
    text: "Billing, sales, stock, finance and operations unified into a single business backbone.",
    slug: "erp",
  },
  {
    icon: CalendarClock,
    title: "HRM Software",
    text: "Attendance, payroll and leave management that runs itself — built for growing teams.",
    slug: "hrm",
  },
  {
    icon: BarChart3,
    title: "Project Management",
    text: "Tasks, boards, timelines and collaboration — your delivery engine, fully in your control.",
    slug: "project-management",
  },
];

const packages = [
  {
    name: "Starter",
    tagline: "Essential Business",
    price: "£120",
    was: "£150",
    slug: "website-starter",
    features: [
      "Domain & hosting for 1 year",
      "1 business email",
      "3–5 pages, responsive design",
      "Security + on-site SEO",
    ],
    featured: false,
  },
  {
    name: "Ecommerce",
    tagline: "Online Store",
    price: "£300",
    was: "£450",
    slug: "website-ecommerce",
    features: [
      "Domain & hosting for 1 year",
      "10–15 pages, store design",
      "Payment gateway",
      "Customer dashboard",
    ],
    featured: false,
  },
  {
    name: "Professional",
    tagline: "Growing Business",
    price: "£500",
    was: "£750",
    slug: "website-professional",
    features: [
      "Domain & hosting for 1 year",
      "3 business emails, 7–10 pages",
      "Admin panel + marketing suite",
      "Google My Business setup",
    ],
    featured: true,
  },
  {
    name: "Enterprise Pro",
    tagline: "Full Digital Presence",
    price: "£1300",
    was: "£2500",
    slug: "website-enterprise",
    features: [
      "Domain & hosting for 1 year",
      "5 business emails, 15–20 pages",
      "Premium design + advanced admin",
      "On/off-site SEO, social + Google Ads",
    ],
    featured: false,
  },
];

const services = [
  { icon: Megaphone, label: "Digital Marketing", slug: "marketing" },
  { icon: Sparkles, label: "Social Media Marketing", slug: "marketing" },
  { icon: Smartphone, label: "Mobile Apps (Android & iOS)", slug: "mobile-apps" },
  { icon: MessageCircle, label: "WhatsApp Marketing", slug: "marketing" },
  { icon: BarChart3, label: "AI-Analytics", slug: "ai-analytics" },
];

export default function Products() {
  return (
    <>
      {/* HERO (dark) */}
      <section className="relative overflow-hidden bg-graphite text-silver-bright">
        <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
        <div className="glow-silver absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-32 text-center sm:px-8 sm:pb-24 sm:pt-40">
          <h1 className="font-display text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl">
            <LineReveal
              lines={[
                <span key="1">Get ready for digital ownership</span>,
                <span key="2" className="text-metal italic">
                  and full control
                </span>,
              ]}
            />
          </h1>
          <Reveal delay={0.4} y={16}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-silver/70">
              The complete Silver Bits catalogue — flagship software products,
              website packages and digital services, all built for ownership.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FEATURED PRODUCT (light) */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
        <Reveal>
          <div className="grid overflow-hidden rounded-3xl border border-line bg-white lg:grid-cols-[1.15fr_1fr]">
            <div className="p-8 sm:p-12">
              <p className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                <UtensilsCrossed className="h-3.5 w-3.5" /> Featured product
              </p>
              <h2 className="mt-6 font-display text-4xl tracking-tight text-ink sm:text-5xl">
                Restaurant Direct
              </h2>
              <p className="mt-2 font-display text-lg italic text-ink-soft">
                Complete ordering system for restaurants
              </p>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
                A full digital ordering platform that gives restaurants complete
                control over online, dine-in and walk-in orders — with zero
                commission and full ownership.
              </p>
              <p className="mt-6 font-medium text-ink">
                0% Commission · Digital Menu · AI Powered · Built-in Marketing
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <PrimaryCta href="/restaurant-direct">
                  Explore Restaurant Direct
                </PrimaryCta>
                <DemoCta />
              </div>
              <p className="mt-4 text-sm text-ink-soft">
                <Link
                  href="/enquiry?interest=early-access"
                  className="font-semibold text-accent hover:underline cursor-pointer"
                >
                  Claim Early Access Pricing
                </Link>{" "}
                — limited to the first 10 restaurants.
              </p>
            </div>

            {/* Channel strip */}
            <div className="relative overflow-hidden bg-graphite p-8 text-silver-bright sm:p-12">
              <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
              <div className="relative space-y-5">
                {[
                  ["Online Ordering Website", "Customers order directly from your branded website"],
                  ["Self-Service Terminal", "Walk-in customers place orders without staff dependency"],
                  ["Table Ordering System", "Dine-in customers order directly from their table"],
                  ["Kitchen Integration", "Orders flow instantly into kitchen operations"],
                ].map(([t, d], i) => (
                  <Reveal key={t} delay={0.15 + i * 0.08} y={16}>
                    <div className="flex items-start gap-4">
                      <span className="font-display text-xl text-metal tabular-nums">
                        0{i + 1}
                      </span>
                      <div>
                        <p className="font-semibold">{t}</p>
                        <p className="mt-0.5 text-sm text-silver/65">{d}</p>
                      </div>
                    </div>
                    {i < 3 && <div className="rule-fade mt-5 h-px" aria-hidden="true" />}
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* SOFTWARE PRODUCTS */}
        <div id="software" className="mt-24 scroll-mt-24">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Software products
            </p>
            <h2 className="mt-4 font-display text-3xl tracking-tight text-ink sm:text-4xl">
              Complete systems, not disconnected tools
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
            {software.map((p) => (
              <StaggerItem key={p.title}>
                <TiltCard className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-shadow duration-300 hover:shadow-[0_24px_52px_-20px_rgba(16,17,20,0.18)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white transition-colors duration-300 group-hover:bg-accent">
                    <p.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-ink">{p.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{p.text}</p>
                  <div className="mt-6">
                    <TextCta href={`/enquiry?interest=${p.slug}`}>
                      Register interest
                    </TextCta>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* WEBSITE PACKAGES */}
        <div id="websites" className="mt-24 scroll-mt-24">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Website packages
            </p>
            <h2 className="mt-4 font-display text-3xl tracking-tight text-ink sm:text-4xl">
              Launch-ready websites, honest pricing
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
            {packages.map((pkg) => (
              <StaggerItem key={pkg.name}>
                <div
                  className={`relative flex h-full flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                    pkg.featured
                      ? "bg-graphite text-silver-bright shadow-[0_32px_64px_-24px_rgba(11,13,18,0.55)]"
                      : "border border-line bg-white hover:shadow-[0_24px_52px_-20px_rgba(16,17,20,0.16)]"
                  }`}
                >
                  {pkg.featured && (
                    <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                      Most popular
                    </span>
                  )}
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                      pkg.featured ? "text-silver/60" : "text-ink-soft"
                    }`}
                  >
                    {pkg.tagline}
                  </p>
                  <h3
                    className={`mt-2 font-display text-2xl ${
                      pkg.featured ? "text-silver-bright" : "text-ink"
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p className="mt-4 flex items-baseline gap-2">
                    <span
                      className={`font-display text-4xl tabular-nums ${
                        pkg.featured ? "text-metal" : "text-ink"
                      }`}
                    >
                      {pkg.price}
                    </span>
                    <span
                      className={`text-sm line-through ${
                        pkg.featured ? "text-silver/40" : "text-ink/35"
                      }`}
                    >
                      {pkg.was}
                    </span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {pkg.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-start gap-2.5 text-[0.92rem] ${
                          pkg.featured ? "text-silver/80" : "text-ink-soft"
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.featured ? "text-accent" : "text-accent"
                          }`}
                          aria-hidden="true"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/enquiry?interest=${pkg.slug}`}
                    className={`group mt-7 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-medium transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                      pkg.featured
                        ? "bg-silver-bright text-graphite hover:bg-white"
                        : "bg-ink text-white hover:bg-graphite-soft"
                    }`}
                  >
                    Get {pkg.name}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* DIGITAL SERVICES + COMING SOON */}
        <div id="coming-soon" className="mt-24 scroll-mt-24">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Digital services
            </p>
            <h2 className="mt-4 font-display text-3xl tracking-tight text-ink sm:text-4xl">
              Everything around your digital brand
            </h2>
          </Reveal>
          <Stagger className="mt-8 flex flex-wrap gap-3" gap={0.06}>
            {services.map((s) => (
              <StaggerItem key={s.label}>
                <Link
                  href={`/enquiry?interest=${s.slug}`}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-5 py-3 text-[0.95rem] font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_10px_24px_-10px_rgba(16,17,20,0.2)] cursor-pointer"
                >
                  <s.icon className="h-4 w-4 text-accent" aria-hidden="true" />
                  {s.label}
                  <ArrowRight className="h-3.5 w-3.5 text-ink/30 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-ink" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.15}>
            <div className="mt-10 flex items-start gap-3 rounded-2xl border border-dashed border-ink/20 bg-white/60 px-6 py-5">
              <ShoppingCart className="mt-0.5 h-5 w-5 text-ink-soft" aria-hidden="true" />
              <p className="text-[0.95rem] leading-relaxed text-ink-soft">
                <span className="font-semibold text-ink">Coming soon:</span>{" "}
                stand-alone E-commerce Platform — a full online store system for
                selling products and managing orders.{" "}
                <Link
                  href="/enquiry"
                  className="font-medium text-accent hover:underline cursor-pointer"
                >
                  Register interest
                </Link>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA (dark) */}
      <section className="relative overflow-hidden bg-graphite py-24 text-center text-silver-bright sm:py-28">
        <div className="glow-accent absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-2xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              Let&apos;s build with{" "}
              <span className="text-metal italic">Silver Bits</span>
            </h2>
            <p className="mt-5 text-lg text-silver/70">
              Start with Restaurant Direct — or any package above.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <PrimaryCta href="/restaurant-direct" dark size="lg">
                Explore Restaurant Direct
              </PrimaryCta>
              <Link
                href="/enquiry"
                className="group inline-flex items-center gap-2 rounded-full border border-line-dark px-8 py-4 text-base font-medium text-silver-bright transition-all duration-200 hover:border-silver/60 hover:bg-white/[0.04] active:scale-[0.97] cursor-pointer"
              >
                Contact Us
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

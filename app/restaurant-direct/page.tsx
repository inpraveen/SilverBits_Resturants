import type { Metadata } from "next";
import {
  Globe,
  MonitorSmartphone,
  QrCode,
  ChefHat,
  BadgePercent,
  BookOpenText,
  Sparkles,
  Megaphone,
  Check,
} from "lucide-react";
import { PrimaryCta, DemoCta, TextCta } from "@/components/Buttons";
import { Reveal, Stagger, StaggerItem, LineReveal, TiltCard } from "@/components/motion";
import RestaurantMock from "@/components/RestaurantMock";
import RestaurantShowcase from "@/components/RestaurantShowcase";
import Marquee from "@/components/Marquee";

export const metadata: Metadata = {
  title: "Restaurant Direct — Zero-commission restaurant ordering",
  description:
    "A complete digital ordering system for restaurants across online, dine-in and walk-in channels. 0% commission, digital menu, AI powered, built-in marketing.",
};

const channels = [
  {
    icon: Globe,
    title: "Online Ordering Website",
    text: "Your own branded ordering website. Customers order directly from you — every order, every customer relationship, every penny stays with your restaurant.",
    points: ["Branded to your restaurant", "Direct payments", "No aggregator fees"],
  },
  {
    icon: MonitorSmartphone,
    title: "Self-Service Terminal",
    text: "Walk-in customers place orders without staff dependency. Shorter queues, larger baskets, and staff freed up for hospitality.",
    points: ["Faster service at peak", "Fewer order errors", "Upsell prompts built in"],
  },
  {
    icon: QrCode,
    title: "Table Ordering System",
    text: "Dine-in customers scan, browse and order directly from their table. No waiting to catch a server's eye — and more repeat orders per sitting.",
    points: ["QR-based, no app install", "Re-order in two taps", "Bill when ready"],
  },
  {
    icon: ChefHat,
    title: "Kitchen Integration",
    text: "Every channel flows into one kitchen screen the moment an order is placed. One queue, clear timings, calm service.",
    points: ["Real-time order flow", "All channels unified", "Built for busy shifts"],
  },
];

const pillars = [
  { icon: BadgePercent, title: "0% Commission", text: "Direct orders with zero platform commission — your revenue is yours." },
  { icon: BookOpenText, title: "Digital Menu", text: "Update dishes, prices and photos instantly across every channel." },
  { icon: Sparkles, title: "AI Powered", text: "Automation and smart insights working quietly behind the counter." },
  { icon: Megaphone, title: "Built-in Marketing", text: "Bring customers back with campaigns you own — no third party in between." },
];

export default function RestaurantDirect() {
  return (
    <>
      {/* HERO (dark) */}
      <section className="relative overflow-hidden bg-graphite text-silver-bright">
        <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
        <div className="glow-accent absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8 sm:pt-40">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
            <div>
              <Reveal y={0}>
                <p className="inline-flex items-center gap-2 rounded-full border border-line-dark px-4 py-1.5 text-[0.8rem] font-medium tracking-wide text-silver/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Flagship product
                </p>
              </Reveal>
              <h1 className="mt-7 font-display text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl">
                <LineReveal
                  delay={0.1}
                  lines={[
                    <span key="1">Restaurant Direct</span>,
                    <span key="2" className="text-metal italic">
                      zero-commission ordering
                    </span>,
                  ]}
                />
              </h1>
              <Reveal delay={0.45} y={16}>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-silver/75">
                  Built for restaurants that want more direct orders.{" "}
                  <span className="text-silver-bright">
                    Your customers. Your orders. Your revenue.
                  </span>
                </p>
              </Reveal>
              <Reveal delay={0.6} y={16}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <PrimaryCta href="/enquiry?interest=early-access" dark size="lg">
                    Claim Early Access Pricing
                  </PrimaryCta>
                  <DemoCta dark size="lg" />
                </div>
                <p className="mt-4 text-sm text-silver/55">
                  Early access limited to the first 10 restaurants. Already a
                  partner?{" "}
                  <a
                    href="/portal/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-silver underline decoration-silver/40 underline-offset-4 transition-colors hover:text-white cursor-pointer"
                  >
                    Open the Owner Portal ↗
                  </a>
                </p>
              </Reveal>
            </div>
            <RestaurantMock />
          </div>
        </div>
        <Marquee dark />
      </section>

      {/* WHAT THEIR CUSTOMERS SEE (light) — restaurant-website showcase */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber">
            What your customers see
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl tracking-tight text-ink sm:text-5xl">
            A beautiful ordering site,{" "}
            <span className="italic text-ink-soft">branded to your restaurant.</span>
          </h2>
          <p className="mt-4 max-w-xl text-lg text-ink-soft">
            Not a marketplace listing — your own website, your own menu, your
            own customers. Here&apos;s the kind of experience Restaurant Direct
            gives every restaurant.
          </p>
        </Reveal>
        <div className="mt-12">
          <RestaurantShowcase />
        </div>
      </section>

      {/* FOUR CHANNELS (light) */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            One system, every channel
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl tracking-tight text-ink sm:text-5xl">
            Online, dine-in and walk-in — covered.
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid gap-6 md:grid-cols-2" gap={0.1}>
          {channels.map((c) => (
            <StaggerItem key={c.title}>
              <TiltCard className="group h-full rounded-3xl border border-line bg-white p-8 transition-shadow duration-300 hover:shadow-[0_24px_52px_-20px_rgba(16,17,20,0.18)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white transition-colors duration-300 group-hover:bg-accent">
                  <c.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-2xl text-ink">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{c.text}</p>
                <ul className="mt-5 space-y-2">
                  {c.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2.5 text-[0.95rem] text-ink"
                    >
                      <Check className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* PILLARS (dark) */}
      <section className="relative overflow-hidden bg-graphite py-24 text-silver-bright sm:py-28">
        <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 className="max-w-2xl font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              Everything a restaurant needs to{" "}
              <span className="text-metal">go direct.</span>
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
            {pillars.map((p) => (
              <StaggerItem key={p.title}>
                <div className="rule-fade mb-5 h-px" aria-hidden="true" />
                <p.icon className="h-6 w-6 text-silver" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-silver/70">
                  {p.text}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* EARLY ACCESS CTA (light) */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-graphite px-7 py-14 text-center text-silver-bright sm:px-14 sm:py-20">
            <div className="glow-silver absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-silver/60">
                Early access — limited to the first 10 restaurants
              </p>
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl leading-tight sm:text-5xl">
                Built to drive direct orders.{" "}
                <span className="text-metal italic">
                  Built for restaurant ownership.
                </span>
              </h2>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <PrimaryCta href="/enquiry?interest=early-access" dark size="lg">
                  Claim Early Access Pricing
                </PrimaryCta>
                <DemoCta dark size="lg" />
              </div>
              <div className="mt-6">
                <TextCta href="/products" dark>
                  See all Silver Bits products
                </TextCta>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

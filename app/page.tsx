import type { Metadata } from "next";
import Link from "next/link";
import {
  Globe,
  MonitorSmartphone,
  QrCode,
  ChefHat,
  KeyRound,
  Unplug,
  TrendingUp,
} from "lucide-react";
import { PrimaryCta, DemoCta, TextCta } from "@/components/Buttons";
import {
  Reveal,
  Stagger,
  StaggerItem,
  LineReveal,
  Parallax,
  TiltCard,
} from "@/components/motion";
import RestaurantMock from "@/components/RestaurantMock";
import Marquee from "@/components/Marquee";

export const metadata: Metadata = {
  title: "Silver Bits — Creating digital solutions for your brand",
};

const rdFeatures = [
  {
    icon: Globe,
    title: "Online Ordering Website",
    text: "Customers order directly from your branded website — no middleman.",
  },
  {
    icon: MonitorSmartphone,
    title: "Self-Service Terminal",
    text: "Walk-in customers order without staff dependency.",
  },
  {
    icon: QrCode,
    title: "Table Ordering System",
    text: "Dine-in customers order directly from their table.",
  },
  {
    icon: ChefHat,
    title: "Kitchen Integration",
    text: "Orders flow instantly into kitchen operations.",
  },
];

const whyPoints = [
  {
    icon: KeyRound,
    title: "Built for ownership",
    text: "Everything we build belongs to your business — your customers, your data, your revenue. No renting your own operations back from a platform.",
  },
  {
    icon: Unplug,
    title: "No dependency systems",
    text: "Most solutions lock you into platforms, fees and dependencies. We design them out, so nothing external can throttle your business.",
  },
  {
    icon: TrendingUp,
    title: "Full control, long-term growth",
    text: "Systems engineered to scale with you — flexible, AI-powered and ready for whatever you build next.",
  },
];

const steps = [
  {
    n: "00",
    title: "See it, feel it",
    text: "Before anything else — explore live demo products for free.",
    demo: true,
  },
  {
    n: "01",
    title: "Tell us what you need",
    text: "Share your business details and digital solution goals with us.",
  },
  {
    n: "02",
    title: "Get your prototype",
    text: "We design a clean, attractive layout for your approval.",
  },
  {
    n: "03",
    title: "We build it",
    text: "Our engineers turn the prototype into a fully working digital solution.",
  },
  {
    n: "04",
    title: "Launch & celebrate",
    text: "Your digital solution goes live and starts working for your business.",
  },
];

export default function Home() {
  return (
    <>
      {/* ── HERO (dark) ─────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-graphite text-silver-bright">
        <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
        <div className="glow-silver absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:pb-28">
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <Reveal y={0} delay={0.05}>
                <p className="inline-flex items-center gap-2 rounded-full border border-line-dark px-4 py-1.5 text-[0.8rem] font-medium tracking-wide text-silver/80">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7fd6a4]" />
                  Digital product studio — Norwich, United Kingdom
                </p>
              </Reveal>

              <h1 className="mt-7 font-display text-[2.7rem] leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.2rem]">
                <LineReveal
                  delay={0.15}
                  lines={[
                    <span key="1">Creating digital</span>,
                    <span key="2">
                      solutions for{" "}
                      <span className="text-metal italic">your brand</span>
                    </span>,
                  ]}
                />
              </h1>

              <Reveal delay={0.5} y={16}>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-silver/75">
                  Built for ownership. Built to evolve with you. Commercial-grade
                  systems your business fully owns and controls.
                </p>
              </Reveal>

              <Reveal delay={0.65} y={16}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <PrimaryCta href="/restaurant-direct" dark size="lg">
                    Explore Restaurant Direct
                  </PrimaryCta>
                  <DemoCta dark size="lg">
                    View Demo
                  </DemoCta>
                </div>
                <p className="mt-5 text-sm text-silver/55">
                  Restaurant Direct — complete ordering system for restaurants.{" "}
                  <Link
                    href="/enquiry"
                    className="text-silver underline decoration-silver/40 underline-offset-4 transition-colors hover:text-white cursor-pointer"
                  >
                    Contact us
                  </Link>
                </p>
              </Reveal>
            </div>

            <Parallax distance={36}>
              <RestaurantMock className="lg:translate-y-2" />
            </Parallax>
          </div>
        </div>

        <Marquee dark />
      </section>

      {/* ── RESTAURANT DIRECT (light) ───────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Flagship product
            </p>
            <h2 className="mt-4 font-display text-4xl tracking-tight text-ink sm:text-5xl">
              Restaurant Direct
            </h2>
            <p className="mt-3 font-display text-xl italic text-ink-soft">
              Zero-commission restaurant ordering
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Built for restaurants that want more direct orders.{" "}
              <span className="font-medium text-ink">
                Your customers. Your orders. Your revenue.
              </span>{" "}
              A complete digital ordering system across online, dine-in and
              walk-in channels.
            </p>
          </Reveal>
        </div>

        <Stagger
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          gap={0.1}
        >
          {rdFeatures.map((f) => (
            <StaggerItem key={f.title}>
              <TiltCard className="group h-full rounded-2xl border border-line bg-white p-6 transition-shadow duration-300 hover:border-ink/20 hover:shadow-[0_20px_44px_-18px_rgba(16,17,20,0.18)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-white transition-colors duration-300 group-hover:bg-accent">
                  <f.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-[1.05rem] font-semibold text-ink">
                  {f.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                  {f.text}
                </p>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-white px-7 py-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-medium text-ink">
                0% Commission · Digital Menu · AI Powered · Built-in Marketing
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                <span className="font-semibold text-accent">
                  Claim early access pricing
                </span>{" "}
                — limited to the first 10 restaurants.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <PrimaryCta href="/restaurant-direct">Explore</PrimaryCta>
              <TextCta href="/enquiry?interest=early-access">Claim early access</TextCta>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── WHY SILVER BITS (dark) ──────────────────────────── */}
      <section className="relative overflow-hidden bg-graphite py-24 text-silver-bright sm:py-32">
        <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-silver/60">
              Why Silver Bits
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              We don&apos;t just build software.{" "}
              <span className="text-metal">
                We build digital products businesses own.
              </span>
            </h2>
          </Reveal>

          <Stagger className="mt-16 grid gap-10 md:grid-cols-3" gap={0.12}>
            {whyPoints.map((w) => (
              <StaggerItem key={w.title}>
                <div className="rule-fade mb-6 h-px" aria-hidden="true" />
                <w.icon className="h-6 w-6 text-silver" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl text-silver-bright">
                  {w.title}
                </h3>
                <p className="mt-3 leading-relaxed text-silver/70">{w.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── PROCESS (light) ─────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            The process
          </p>
          <h2 className="mt-4 max-w-xl font-display text-4xl tracking-tight text-ink sm:text-5xl">
            How you get your digital solution
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-0 md:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08} className="group relative">
              <div className="h-full border-line px-1 py-8 md:border-l md:px-6 md:py-2">
                <p
                  className={`font-display text-5xl tabular-nums transition-colors duration-300 ${
                    s.demo
                      ? "text-accent"
                      : "text-ink/15 group-hover:text-ink/40"
                  }`}
                >
                  {s.n}
                </p>
                <h3 className="mt-4 text-lg font-semibold text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                  {s.text}
                </p>
                {s.demo && (
                  <div className="mt-4">
                    <TextCta href="/restaurant-direct">
                      View demo solutions
                    </TextCta>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA (dark) ────────────────────────────────── */}
      <section className="relative overflow-hidden bg-graphite py-24 text-center text-silver-bright sm:py-32">
        <div className="glow-accent absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-6xl">
              Built to drive direct orders.{" "}
              <span className="text-metal italic">Built for ownership.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-silver/70">
              Start with Restaurant Direct — see the live demo, then claim early
              access pricing while it lasts.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <PrimaryCta href="/enquiry?interest=early-access" dark size="lg">
                Claim Early Access Pricing
              </PrimaryCta>
              <DemoCta dark size="lg" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

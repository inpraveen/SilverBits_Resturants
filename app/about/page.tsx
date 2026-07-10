import type { Metadata } from "next";
import {
  MapPin,
  Ban,
  Wallet,
  Database,
  Sparkles,
  Maximize,
} from "lucide-react";
import { PrimaryCta, TextCta } from "@/components/Buttons";
import { Reveal, Stagger, StaggerItem, LineReveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "About Us — Digital products built for ownership and control",
  description:
    "Silver Bits is a digital product studio in Norwich, United Kingdom, building commercial-grade software products for businesses that want ownership, scalability and control.",
};

const betterPoints = [
  { icon: Ban, text: "No dependency on external platforms" },
  { icon: Wallet, text: "No per-transaction or hidden ecosystem fees" },
  { icon: Database, text: "Full control over customer data, orders and marketing" },
  { icon: Sparkles, text: "AI-powered tools for automation and smarter decisions" },
  { icon: Maximize, text: "Systems designed to scale with the business, not limit it" },
];

const glance = [
  {
    q: "Who is it for?",
    a: "Businesses that want to create a digital brand with direct control and full ownership. We replace fragmented tools and third-party dependencies with complete digital solutions that manage operations, customers and growth in one system.",
  },
  {
    q: "What is it?",
    a: "Silver Bits is a digital product studio creating fully integrated software systems — such as Restaurant Direct — combining ordering, operations, marketing and automation into one platform.",
  },
  {
    q: "Why is it better?",
    a: "Unlike traditional software providers or disconnected tools, Silver Bits builds owned digital ecosystems. Everything is engineered so the business — not a platform — holds the keys.",
  },
];

export default function About() {
  return (
    <>
      {/* HERO (dark) */}
      <section className="relative overflow-hidden bg-graphite text-silver-bright">
        <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
        <div className="glow-silver absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-40">
          <p className="inline-flex items-center gap-2 rounded-full border border-line-dark px-4 py-1.5 text-[0.8rem] font-medium tracking-wide text-silver/80">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Norwich, United Kingdom — close to Cambridge University
          </p>
          <h1 className="mt-7 max-w-3xl font-display text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl">
            <LineReveal
              lines={[
                <span key="1">Digital products built for</span>,
                <span key="2" className="text-metal italic">
                  ownership and control
                </span>,
              ]}
            />
          </h1>
          <Reveal delay={0.4} y={16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-silver/70">
              We design and build software that helps businesses move away from
              dependency-based tools and take full control of their digital
              operations.
            </p>
          </Reveal>
        </div>
      </section>

      {/* WHO WE ARE (light) */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Who we are
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight text-ink">
              We don&apos;t build disposable websites.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
              <p>
                Silver Bits is a company based in{" "}
                <span className="font-medium text-ink">
                  Norwich, United Kingdom
                </span>
                , near Cambridge University. We build commercial-grade software
                products for modern businesses that want ownership, scalability
                and control.
              </p>
              <p>
                We don&apos;t build disposable websites or short-term tools —{" "}
                <span className="font-medium text-ink">
                  we build systems that businesses own and grow with.
                </span>
              </p>
            </div>
          </Reveal>
        </div>

        {/* AT A GLANCE */}
        <Stagger className="mt-20 grid gap-6 md:grid-cols-3" gap={0.12}>
          {glance.map((g) => (
            <StaggerItem key={g.q}>
              <div className="h-full rounded-3xl border border-line bg-white p-8">
                <h3 className="font-display text-2xl text-ink">{g.q}</h3>
                <p className="mt-4 leading-relaxed text-ink-soft">{g.a}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* WHY BETTER (dark) */}
      <section className="relative overflow-hidden bg-graphite py-24 text-silver-bright sm:py-28">
        <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-silver/60">
                Owned digital ecosystems
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
                This means<span className="text-metal">:</span>
              </h2>
              <p className="mt-6 max-w-sm leading-relaxed text-silver/70">
                We focus on complete digital systems — restaurant ordering
                (Restaurant Direct), CRM and customer management platforms, and
                e-commerce systems. Each one AI-powered, each one a complete
                system, not a disconnected tool.
              </p>
            </Reveal>
            <Stagger gap={0.09}>
              {betterPoints.map((p) => (
                <StaggerItem key={p.text}>
                  <div className="flex items-center gap-5 border-b border-line-dark py-5 last:border-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05]">
                      <p.icon className="h-5 w-5 text-silver" aria-hidden="true" />
                    </span>
                    <p className="text-lg text-silver/85">{p.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* CORE PRINCIPLE (light) */}
      <section className="mx-auto max-w-5xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Core principle
          </p>
          <p className="mt-8 font-display text-3xl leading-snug tracking-tight text-ink sm:text-5xl">
            Built for ownership.
            <br />
            Designed for control.
            <br />
            <span className="italic text-ink-soft">Engineered for growth.</span>
          </p>
        </Reveal>
      </section>

      {/* CTA (dark) */}
      <section className="relative overflow-hidden bg-graphite py-24 text-center text-silver-bright sm:py-28">
        <div className="glow-accent absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-2xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              Start with{" "}
              <span className="text-metal italic">Restaurant Direct</span>
            </h2>
            <p className="mt-5 text-lg text-silver/70">
              Explore our first commercial product and see how Silver Bits
              systems work in real conditions.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <PrimaryCta href="/restaurant-direct" dark size="lg">
                Explore Restaurant Direct
              </PrimaryCta>
              <TextCta href="/products" dark>
                View Products
              </TextCta>
              <TextCta href="/enquiry" dark>
                Contact Us
              </TextCta>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

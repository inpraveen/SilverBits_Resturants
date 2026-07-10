import type { Metadata } from "next";
import {
  UtensilsCrossed,
  ShoppingCart,
  Users,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { PrimaryCta, DemoCta, TextCta } from "@/components/Buttons";
import { Reveal, Stagger, StaggerItem, LineReveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Products — Digital ownership and full control",
  description:
    "The Silver Bits product ecosystem: Restaurant Direct, plus CRM and E-commerce platforms coming soon. Commercial-grade digital solutions built for your business.",
};

const comingSoon = [
  {
    icon: ShoppingCart,
    title: "E-commerce Platform",
    text: "Full online store system for selling products and managing orders — built on the same ownership-first foundations.",
  },
  {
    icon: Users,
    title: "CRM Platform",
    text: "Customer management and automation system for businesses that want their customer data working for them, not a third party.",
  },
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
              Commercial-grade digital solutions built for your business — an
              expanding ecosystem, starting with Restaurant Direct.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FEATURED PRODUCT (light) */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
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
                  href="/enquiry"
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

        {/* COMING SOON */}
        <div id="coming-soon" className="mt-24 scroll-mt-24">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Coming soon
            </p>
            <h2 className="mt-4 font-display text-3xl tracking-tight text-ink sm:text-4xl">
              The ecosystem is growing
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-2" gap={0.12}>
            {comingSoon.map((p) => (
              <StaggerItem key={p.title}>
                <div className="relative h-full overflow-hidden rounded-3xl border border-dashed border-ink/20 bg-white/60 p-8">
                  <span className="absolute right-6 top-6 rounded-full bg-ink/[0.06] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink-soft">
                    Coming soon
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink/[0.06] text-ink">
                    <p.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-ink">{p.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-ink-soft">
                    {p.text}
                  </p>
                  <div className="mt-6">
                    <TextCta href="/enquiry">Register interest</TextCta>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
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
              Start with Restaurant Direct.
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

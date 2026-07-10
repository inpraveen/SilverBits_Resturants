import type { Metadata } from "next";
import { Mail, MapPin, BadgePercent } from "lucide-react";
import { PrimaryCta, DemoCta } from "@/components/Buttons";
import { Reveal, LineReveal } from "@/components/motion";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Enquiry — Start your digital solution journey",
  description:
    "Have a business or product enquiry? Tell us what you need and we'll get back to you. Claim early access pricing for Restaurant Direct.",
};

const INTEREST_SLUGS: Record<string, string> = {
  "early-access": "Restaurant Direct — Early Access Pricing",
  "restaurant-direct": "Restaurant Direct — General enquiry",
  "website-starter": "Website package — Starter (£120)",
  "website-ecommerce": "Website package — Ecommerce (£300)",
  "website-professional": "Website package — Professional (£500)",
  "website-enterprise": "Website package — Enterprise Pro (£1300)",
  crm: "CRM System",
  erp: "ERP Solutions",
  hrm: "HRM Software",
  "project-management": "Project Management",
  "mobile-apps": "Mobile Apps (Android & iOS)",
  marketing: "Digital / Social Media Marketing",
  "ai-analytics": "AI-Analytics",
};

export default async function Enquiry({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  const { interest } = await searchParams;
  const defaultInterest = interest ? INTEREST_SLUGS[interest] : undefined;
  return (
    <>
      {/* HERO (dark) */}
      <section className="relative overflow-hidden bg-graphite text-silver-bright">
        <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
        <div className="glow-silver absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40">
          <h1 className="max-w-3xl font-display text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl">
            <LineReveal
              lines={[
                <span key="1">Start your digital</span>,
                <span key="2" className="text-metal italic">
                  solution journey
                </span>,
              ]}
            />
          </h1>
          <Reveal delay={0.4} y={16}>
            <p className="mt-6 max-w-xl text-lg text-silver/70">
              Explore Restaurant Direct or tell us how our products can
              transform your business — we&apos;ll get back to you quickly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FORM + SIDEBAR (light) */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <EnquiryForm defaultInterest={defaultInterest} />
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-line bg-white p-8">
                <BadgePercent className="h-6 w-6 text-accent" aria-hidden="true" />
                <h2 className="mt-4 font-display text-2xl text-ink">
                  Early access pricing
                </h2>
                <p className="mt-2 leading-relaxed text-ink-soft">
                  Restaurant Direct early access is limited to the{" "}
                  <span className="font-semibold text-ink">
                    first 10 restaurants
                  </span>
                  . Select &ldquo;Early Access Pricing&rdquo; in the form to
                  claim your place.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="relative overflow-hidden rounded-3xl bg-graphite p-8 text-silver-bright">
                <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
                <div className="relative">
                  <h2 className="font-display text-2xl">
                    Want to explore first?
                  </h2>
                  <p className="mt-2 text-silver/70">
                    View our live working product before reaching out.
                  </p>
                  <div className="mt-6 flex flex-col gap-3">
                    <PrimaryCta href="/restaurant-direct" dark>
                      Explore Restaurant Direct
                    </PrimaryCta>
                    <DemoCta dark />
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="rounded-3xl border border-line bg-white p-8">
                <h2 className="font-display text-2xl text-ink">
                  Direct contact
                </h2>
                <ul className="mt-4 space-y-4 text-[0.95rem]">
                  <li>
                    <a
                      href="mailto:info@silverbits.co.uk"
                      className="inline-flex items-center gap-2.5 font-medium text-ink transition-colors hover:text-accent cursor-pointer"
                    >
                      <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                      info@silverbits.co.uk
                    </a>
                  </li>
                  <li className="flex items-start gap-2.5 text-ink-soft">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>
                      Silver Bits — Norwich, United Kingdom
                      <br />
                      close to Cambridge University
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

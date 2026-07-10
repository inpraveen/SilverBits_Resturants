import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false },
};

export default function Privacy() {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <h1 className="font-display text-4xl tracking-tight text-ink sm:text-5xl">
        Privacy Policy
      </h1>
      <div className="mt-8 space-y-6 leading-relaxed text-ink-soft">
        <p>
          Silver Bits (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your
          privacy. This policy explains what information we collect through
          silverbits.co.uk and how we use it.
        </p>
        <h2 className="font-display text-2xl text-ink">What we collect</h2>
        <p>
          When you submit an enquiry we collect the details you provide — name,
          email address, phone number and any business information you choose
          to share. We use these solely to respond to your enquiry.
        </p>
        <h2 className="font-display text-2xl text-ink">What we don&apos;t do</h2>
        <p>
          We do not sell, rent or share your personal information with third
          parties for marketing purposes, and we do not send unsolicited
          newsletters.
        </p>
        <h2 className="font-display text-2xl text-ink">Your rights</h2>
        <p>
          Under UK GDPR you may request access to, correction of, or deletion
          of your personal data at any time by emailing{" "}
          <a
            href="mailto:info@silverbits.co.uk"
            className="font-medium text-accent hover:underline"
          >
            info@silverbits.co.uk
          </a>
          .
        </p>
        <h2 className="font-display text-2xl text-ink">Contact</h2>
        <p>
          Silver Bits, 1B The Street, Trowse, Norwich, NR14 8SX, United
          Kingdom.
        </p>
      </div>
    </section>
  );
}

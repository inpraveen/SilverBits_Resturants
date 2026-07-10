import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  robots: { index: false },
};

export default function Terms() {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <h1 className="font-display text-4xl tracking-tight text-ink sm:text-5xl">
        Terms &amp; Conditions
      </h1>
      <div className="mt-8 space-y-6 leading-relaxed text-ink-soft">
        <p>
          These terms govern your use of silverbits.co.uk. By using this
          website you accept these terms.
        </p>
        <h2 className="font-display text-2xl text-ink">Website content</h2>
        <p>
          Content on this website is provided for general information about
          Silver Bits products and services. Product features, availability
          and early access pricing are subject to change without notice.
        </p>
        <h2 className="font-display text-2xl text-ink">Intellectual property</h2>
        <p>
          All branding, product names (including Restaurant Direct), designs
          and content on this site are the property of Silver Bits unless
          otherwise stated.
        </p>
        <h2 className="font-display text-2xl text-ink">Enquiries</h2>
        <p>
          Submitting an enquiry does not create a contract. Any engagement is
          subject to a separate written agreement between you and Silver Bits.
        </p>
        <h2 className="font-display text-2xl text-ink">Contact</h2>
        <p>
          Questions about these terms:{" "}
          <a
            href="mailto:info@silverbits.co.uk"
            className="font-medium text-accent hover:underline"
          >
            info@silverbits.co.uk
          </a>
        </p>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-graphite text-silver">
      <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-silver/70">
              Creating digital solutions for your brand. Built for ownership.
              Built to evolve with you.
            </p>
            <p className="mt-6 flex items-start gap-2 text-sm text-silver/60">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                1B, The Street, Trowse
                <br />
                Norwich, NR14 8SX, United Kingdom
              </span>
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-silver/50">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3 text-[0.95rem]">
              {[
                { href: "/", label: "Home" },
                { href: "/restaurant-direct", label: "Restaurant Direct" },
                { href: "/products", label: "Products" },
                { href: "/about", label: "About Us" },
                { href: "/enquiry", label: "Enquiry" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-silver/80 transition-colors hover:text-white cursor-pointer"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-silver/50">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-[0.95rem]">
              <li>
                <a
                  href="mailto:info@silverbits.co.uk"
                  className="inline-flex items-center gap-2 text-silver/80 transition-colors hover:text-white cursor-pointer"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  info@silverbits.co.uk
                </a>
              </li>
              <li>
                <Link
                  href="/enquiry"
                  className="text-silver/80 transition-colors hover:text-white cursor-pointer"
                >
                  Enquiry form
                </Link>
              </li>
              <li>
                <a
                  href="/portal/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-silver/80 transition-colors hover:text-white cursor-pointer"
                >
                  Owner Portal ↗
                </a>
              </li>
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-silver/50">
              Norwich, United Kingdom —<br />
              close to Cambridge University
            </p>
          </div>

          <nav aria-label="Legal">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-silver/50">
              Legal
            </h3>
            <ul className="mt-4 space-y-3 text-[0.95rem]">
              <li>
                <Link
                  href="/privacy"
                  className="text-silver/80 transition-colors hover:text-white cursor-pointer"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-silver/80 transition-colors hover:text-white cursor-pointer"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="rule-fade mt-14 h-px w-full" aria-hidden="true" />
        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-sm text-silver/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Silver Bits. All rights reserved.</p>
          <p className="text-metal font-display text-base">
            Built for ownership. Built to evolve with you.
          </p>
        </div>
      </div>
    </footer>
  );
}

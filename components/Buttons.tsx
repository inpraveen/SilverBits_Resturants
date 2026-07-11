import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

/** The demo CTA now plays an animated product film (see DemoVideo.tsx). */
export { DemoCta } from "./DemoVideo";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 active:scale-[0.97] cursor-pointer";

export function PrimaryCta({
  href,
  children,
  dark = false,
  size = "md",
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
  size?: "md" | "lg";
}) {
  return (
    <Link
      href={href}
      className={`${base} bg-aurora text-graphite shadow-[0_10px_30px_-8px_rgba(166,124,61,0.5)] hover:brightness-[1.06] hover:shadow-[0_14px_38px_-8px_rgba(133,95,42,0.55)] ${
        size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-[0.95rem]"
      } ${dark ? "ring-1 ring-black/10" : ""}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  );
}

export function TextCta({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-[0.95rem] font-medium transition-colors cursor-pointer ${
        dark ? "text-silver hover:text-white" : "text-ink-soft hover:text-ink"
      }`}
    >
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

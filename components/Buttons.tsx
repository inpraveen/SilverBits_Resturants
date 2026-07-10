import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";

/** Placeholder for the Restaurant Direct live demo (Mumbai Restaurant).
 *  TODO: replace with the real demo URL when available. */
export const DEMO_URL = "#demo";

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
      className={`${base} ${
        size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-[0.95rem]"
      } ${
        dark
          ? "bg-silver-bright text-graphite hover:bg-white shadow-[0_0_28px_rgba(238,240,244,0.18)]"
          : "bg-ink text-white hover:bg-graphite-soft"
      }`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  );
}

export function DemoCta({
  dark = false,
  size = "md",
  children = "View Restaurant Direct Demo",
}: {
  dark?: boolean;
  size?: "md" | "lg";
  children?: React.ReactNode;
}) {
  return (
    <a
      href={DEMO_URL}
      className={`${base} border ${
        size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-[0.95rem]"
      } ${
        dark
          ? "border-line-dark text-silver-bright hover:border-silver/60 hover:bg-white/[0.04]"
          : "border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/[0.03]"
      }`}
    >
      <Play className="h-4 w-4" />
      {children}
    </a>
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

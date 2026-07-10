"use client";

import { usePathname } from "next/navigation";

/** Hides marketing chrome (nav/footer) on the owner-portal app routes. */
export default function HideOnPortal({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/portal")) return null;
  return <>{children}</>;
}

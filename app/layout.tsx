import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import HideOnPortal from "@/components/HideOnPortal";
import IntroCurtain from "@/components/IntroCurtain";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://silverbits.co.uk"),
  title: {
    default: "Silver Bits — Digital solutions built for ownership",
    template: "%s — Silver Bits",
  },
  description:
    "Silver Bits is a UK digital product studio building commercial-grade systems businesses fully own and control. Home of Restaurant Direct — zero-commission restaurant ordering.",
  openGraph: {
    title: "Silver Bits — Digital solutions built for ownership",
    description:
      "Commercial-grade digital systems your business owns and controls. Starting with Restaurant Direct: zero-commission restaurant ordering.",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <HideOnPortal>
          <IntroCurtain />
        </HideOnPortal>
        <HideOnPortal>
          <Nav />
        </HideOnPortal>
        <main className="flex-1">{children}</main>
        <HideOnPortal>
          <Footer />
        </HideOnPortal>
      </body>
    </html>
  );
}

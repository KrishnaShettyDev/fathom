import type { Metadata } from "next";
import { siteUrl } from "../lib/content";
import "lenis/dist/lenis.css";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fathom — Ecommerce Design & Optimisation Studio, Bangalore",
  description:
    "We help brands grow revenue by designing better Shopify stores, making them easier to buy from, and helping shoppers find them through AI search.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Fathom — Creative commerce studio",
    description: "Fathom is a very creative AI studio in Bangalore.",
    url: siteUrl,
    siteName: "Fathom",
    type: "website",
    images: [
      {
        url: "/images/hero-store-terminal-v2-960.webp",
        width: 960,
        height: 1200,
        alt: "Fathom — a store inside a computer",
      },
    ],
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

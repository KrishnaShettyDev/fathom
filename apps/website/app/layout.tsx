import type { Metadata } from "next";
import { siteUrl } from "../lib/content";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fathom — Ecommerce Design & Optimisation Studio, Bangalore",
  description:
    "Fathom is an independent creative commerce studio in Bangalore. Storefront design, Shopify development, conversion optimisation and generative search.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Fathom — Creative commerce studio",
    description: "We design the store between ‘I want that’ and ‘it’s mine.’",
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

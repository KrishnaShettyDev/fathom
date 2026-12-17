import type { Metadata, MetadataRoute } from "next";

export const marketingTitle = "Fathom — Forward-deployed AI marketing studio";
export const marketingDescription =
  "Fathom helps you grow revenue and save time by building autonomous systems around your team’s daily workflows.";

export function marketingOrigin(value: string | undefined): URL | undefined {
  if (!value?.trim()) return undefined;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error("FATHOM_SITE_URL must be the public HTTPS site origin.");
  }
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.port ||
    !url.hostname.includes(".") ||
    url.hostname.endsWith(".localhost") ||
    url.hostname.endsWith(".local") ||
    /^\d+(\.\d+){3}$/.test(url.hostname)
  )
    throw new Error("FATHOM_SITE_URL must be the public HTTPS site origin.");
  return url;
}

export function marketingMetadata(origin: URL | undefined): Metadata {
  const images = origin
    ? [
        {
          url: new URL("/images/editions/voice.webp", origin).href,
          width: 768,
          height: 768,
          alt: "A silhouette surrounded by birds in orange light",
        },
      ]
    : [];
  return {
    title: marketingTitle,
    description: marketingDescription,
    robots: { index: true, follow: true },
    ...(origin
      ? { metadataBase: origin, alternates: { canonical: origin.href } }
      : {}),
    openGraph: {
      type: "website",
      siteName: "Fathom",
      title: marketingTitle,
      description: marketingDescription,
      ...(origin ? { url: origin.href } : {}),
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: marketingTitle,
      description: marketingDescription,
      images: images.map((image) => image.url),
    },
  };
}

export function marketingStructuredData(origin: URL | undefined) {
  const organization = {
    "@type": "Organization",
    name: "Fathom",
    description: marketingDescription,
    ...(origin
      ? {
          url: origin.href,
          logo: new URL("/icon.svg", origin).href,
          "@id": new URL("/#organization", origin).href,
        }
      : {}),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "Service",
        name: "Forward-deployed AI marketing",
        serviceType: [
          "AI Agents",
          "AI Voice",
          "AI Search & Visibility",
          "Web Development",
          "App Development",
        ],
        description: marketingDescription,
        provider: origin
          ? { "@id": new URL("/#organization", origin).href }
          : { "@type": "Organization", name: "Fathom" },
      },
    ],
  };
}

export function marketingSitemap(
  origin: URL | undefined,
  paths: string[] = [],
): MetadataRoute.Sitemap {
  return origin
    ? ["/", ...paths].map((path) => ({ url: new URL(path, origin).href }))
    : [];
}

export function studioMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const origin = marketingOrigin(process.env.FATHOM_SITE_URL);
  const url = origin ? new URL(path, origin).href : undefined;
  return {
    title: title.startsWith("Fathom") ? title : title + " — Fathom",
    description,
    robots: { index: true, follow: true },
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      title,
      description,
      siteName: "Fathom",
      ...(url ? { url } : {}),
    },
  };
}

import type { MetadataRoute } from "next";
import { marketingOrigin } from "../lib/marketing/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const origin = marketingOrigin(process.env.FATHOM_SITE_URL);
  return {
    rules: {
      userAgent: "*",
      allow: "/$",
      disallow: [
        "/api/",
        "/login",
        "/setup",
        "/overview",
        "/agency",
        "/analytics",
        "/audit",
        "/catalogue",
        "/claims",
        "/connections",
        "/invitations",
        "/knowledge",
        "/opportunities",
        "/reports",
        "/research",
        "/settings",
        "/staff-invitations",
        "/support",
        "/team",
        "/visibility",
      ],
    },
    ...(origin ? { sitemap: new URL("/sitemap.xml", origin).href } : {}),
  };
}

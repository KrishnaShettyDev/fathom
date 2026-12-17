import { services } from "../lib/marketing/studio";
import { posts } from "../lib/marketing/posts";
import type { MetadataRoute } from "next";
import { marketingOrigin, marketingSitemap } from "../lib/marketing/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return marketingSitemap(marketingOrigin(process.env.FATHOM_SITE_URL), [
    "/our-team/",
    "/press-kit/",
    "/ai-media/",
    "/blog/",
    ...services.map((s) => "/services/" + s.id + "/"),
    ...posts.map((p) => "/blog/" + p.slug + "/"),
  ]);
}

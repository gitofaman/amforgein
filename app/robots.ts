import type { MetadataRoute } from "next";
import { SITE } from "./content";

// Built once into a static file (static export for Cloudflare Pages).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/logo-options", "/api"] },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}

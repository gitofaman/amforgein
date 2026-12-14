import type { MetadataRoute } from "next";
import { SITE } from "./content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/logo-options", "/api"] },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}

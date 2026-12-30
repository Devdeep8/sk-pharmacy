import type { MetadataRoute } from "next";

export const dynamic = "force-static";
/**
 * robots.txt for the static export. No sitemap line yet: a sitemap needs
 * the shop’s real domain, which arrives with hosting.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
  };
}

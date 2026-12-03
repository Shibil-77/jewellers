import type { MetadataRoute } from "next";

const SITE_URL = "https://www.pakkarathjewels.com"; // CHANGE

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
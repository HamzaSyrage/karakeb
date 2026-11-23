import type { MetadataRoute } from "next";
import { getSite } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  const { url } = getSite();
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/_next/" },
    sitemap: `${url}/sitemap.xml`,
    host: url,
  };
}

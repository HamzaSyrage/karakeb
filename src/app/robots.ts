import type { MetadataRoute } from "next";
import { getSite } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const { url } = getSite("en");
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/_next/" },
    sitemap: `${url}/sitemap.xml`,
    host: url,
  };
}

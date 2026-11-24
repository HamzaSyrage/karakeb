import type { MetadataRoute } from "next";
import { getEntries } from "@/lib/content";
import { getSite } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = getSite();

  return [
    { url, changeFrequency: "weekly", priority: 1 },
    ...getEntries().map(({ page }) => ({
      url: `${url}${page.href}`,
      lastModified: page.updated ?? page.date,
      changeFrequency: "monthly" as const,
      priority: page.slug.length === 1 ? 0.9 : 0.7,
    })),
  ];
}

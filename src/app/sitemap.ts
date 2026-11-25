import type { MetadataRoute } from "next";
import { getEntries } from "@/lib/content";
import { locales } from "@/lib/locale";
import { getSite } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = getSite("en");

  const homes = locales.map((locale) => ({
    url: `${url}/${locale}`,
    changeFrequency: "weekly" as const,
    priority: 1,
  }));

  const pages = locales.flatMap((locale) =>
    getEntries(locale).map(({ page }) => ({
      url: `${url}${page.href}`,
      lastModified: page.updated ?? page.date,
      changeFrequency: "monthly" as const,
      priority: page.slug.length === 1 ? 0.9 : 0.7,
    })),
  );

  return [...homes, ...pages];
}

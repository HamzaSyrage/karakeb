import type { MetadataRoute } from "next";
import { getArticles, getEntries, getPages, getSite, getTags } from "@/lib/content";
import { tagSlug } from "@/lib/format";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = getSite();
  const at = (path: string) => `${url}${path}`;

  return [
    { url: at("/"), changeFrequency: "weekly", priority: 1 },
    { url: at("/docs"), changeFrequency: "weekly", priority: 0.9 },
    { url: at("/articles"), changeFrequency: "weekly", priority: 0.8 },
    ...getEntries().map((entry) => ({
      url: at(entry.page.href),
      lastModified: entry.page.updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...getArticles().map((article) => ({
      url: at(article.href),
      lastModified: article.updated ?? article.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getPages().map((page) => ({
      url: at(page.href),
      lastModified: page.updated,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...getTags().map((tag) => ({
      url: at(`/tags/${tagSlug(tag)}`),
      changeFrequency: "weekly" as const,
      priority: 0.4,
    })),
  ];
}

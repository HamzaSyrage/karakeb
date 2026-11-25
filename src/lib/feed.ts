import { getEntries } from "@/lib/content";
import type { Locale } from "@/lib/locale";
import { getSite } from "@/lib/site";

const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const buildFeed = (locale: Locale) => {
  const site = getSite(locale);
  const pages = getEntries(locale)
    .map((entry) => entry.page)
    .filter((page) => page.date && page.file)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));

  const items = pages
    .map(
      (page) => `    <item>
      <title>${escape(page.title)}</title>
      <link>${site.url}${page.href}</link>
      <guid isPermaLink="true">${site.url}${page.href}</guid>
      <pubDate>${new Date(page.date as string).toUTCString()}</pubDate>
      <description>${escape(page.description)}</description>
    </item>`,
    )
    .join("\n");

  const updated = pages[0]?.date;

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xml:lang="${site.lang}" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(site.name)}</title>
    <link>${site.url}/${locale}</link>
    <atom:link href="${site.url}/${locale}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${escape(site.description)}</description>
    <language>${site.lang}</language>${updated ? `\n    <lastBuildDate>${new Date(updated).toUTCString()}</lastBuildDate>` : ""}
${items}
  </channel>
</rss>`;
};

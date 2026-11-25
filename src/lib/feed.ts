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
  const items = getEntries(locale)
    .map((entry) => entry.page)
    .filter((page) => page.date && page.file)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
    .map(
      (page) => `    <item>
      <title>${escape(page.title)}</title>
      <link>${site.url}${page.href}</link>
      <guid>${site.url}${page.href}</guid>
      <pubDate>${new Date(page.date as string).toUTCString()}</pubDate>
      <description>${escape(page.description)}</description>
    </item>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xml:lang="${site.lang}">
  <channel>
    <title>${escape(site.name)}</title>
    <link>${site.url}/${locale}</link>
    <description>${escape(site.description)}</description>
    <language>${site.lang}</language>
${items}
  </channel>
</rss>`;
};

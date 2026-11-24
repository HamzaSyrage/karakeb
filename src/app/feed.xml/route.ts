import { getEntries } from "@/lib/content";
import { getSite } from "@/lib/site";

export const dynamic = "force-static";

const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function GET() {
  const site = getSite();
  const items = getEntries()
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

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escape(site.name)}</title>
    <link>${site.url}</link>
    <description>${escape(site.description)}</description>
    <language>${site.lang}</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}

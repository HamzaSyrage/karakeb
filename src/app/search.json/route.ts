import { getEntries, getSection, plainText } from "@/lib/content";
import { locales } from "@/lib/locale";
import { getSite } from "@/lib/site";
import { extractHeadings } from "@/lib/toc";

export const dynamic = "force-static";

export function GET() {
  const items = locales.flatMap((locale) => {
    const lang = getSite(locale).lang;
    return getEntries(locale)
      .filter((entry) => entry.page.file)
      .map(({ page }) => ({
        title: page.title,
        href: page.href,
        lang,
        group: page.slug.length > 1 ? (getSection(locale, page.slug)?.page.title ?? "") : "",
        description: page.description,
        headings: extractHeadings(page.body).map((heading) => heading.text).join(" "),
        text: plainText(page.body).slice(0, 2500),
      }));
  });

  return Response.json(items);
}

import { getEntries, getSection, plainText } from "@/lib/content";
import { extractHeadings } from "@/lib/toc";

export const dynamic = "force-static";

export function GET() {
  const items = getEntries()
    .filter((entry) => entry.page.file)
    .map(({ page }) => ({
      title: page.title,
      href: page.href,
      group: page.slug.length > 1 ? (getSection(page.slug)?.page.title ?? "") : "",
      description: page.description,
      headings: extractHeadings(page.body).map((heading) => heading.text).join(" "),
      text: plainText(page.body).slice(0, 2500),
    }));

  return Response.json(items);
}

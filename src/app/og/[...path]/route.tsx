import { findEntry, getEntries, getSection } from "@/lib/content";
import { renderOg } from "@/lib/og";
import { getSite } from "@/lib/site";

type Context = { params: Promise<{ path: string[] }> };

export const dynamicParams = false;

export const generateStaticParams = () => [
  { path: ["index"] },
  ...getEntries().map((entry) => ({ path: entry.page.slug })),
];

export async function GET(_: Request, { params }: Context) {
  const { path } = await params;
  const site = getSite();
  const brand = site.url.replace(/^https?:\/\//, "");
  const entry = path[0] === "index" ? undefined : findEntry(path);

  if (!entry) {
    return renderOg({ title: site.tagline, kicker: `> ${site.name.toLowerCase()}`, brand });
  }

  const section = getSection(path);
  const kicker = path.length > 1 ? section?.page.title : site.name;
  return renderOg({ title: entry.page.title, kicker, brand });
}

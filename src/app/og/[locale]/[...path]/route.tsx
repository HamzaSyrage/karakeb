import { findEntry, getEntries, getSection } from "@/lib/content";
import { isLocale, locales } from "@/lib/locale";
import { renderOg } from "@/lib/og";
import { getSite } from "@/lib/site";

type Context = { params: Promise<{ locale: string; path: string[] }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  locales.flatMap((locale) => [
    { locale, path: ["index"] },
    ...getEntries(locale).map((entry) => ({ locale, path: entry.page.slug })),
  ]);

export async function GET(_: Request, { params }: Context) {
  const { locale, path } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });

  const site = getSite(locale);
  const brand = site.url.replace(/^https?:\/\//, "");
  const entry = path[0] === "index" ? undefined : findEntry(locale, path);

  if (!entry) {
    return renderOg({ title: site.tagline, kicker: `> ${site.name.toLowerCase()}`, brand });
  }

  const section = getSection(locale, path);
  const kicker = path.length > 1 ? section?.page.title : site.name;
  return renderOg({ title: entry.page.title, kicker, brand });
}

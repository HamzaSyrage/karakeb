import { findEntry, getEntries } from "@/lib/content";
import { isLocale, locales } from "@/lib/locale";
import { buildIndex, buildPage } from "@/lib/llms";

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

  const entry = path.join("/") === "index" ? undefined : findEntry(locale, path);
  const body = entry ? buildPage(entry) : buildIndex(locale);

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Language": locale,
      Vary: "Accept",
    },
  });
}

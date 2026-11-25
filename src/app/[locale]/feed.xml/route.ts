import { buildFeed } from "@/lib/feed";
import { isLocale, locales } from "@/lib/locale";

export const dynamic = "force-static";

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function GET(
  _: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });

  return new Response(buildFeed(locale), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Content-Language": locale,
    },
  });
}

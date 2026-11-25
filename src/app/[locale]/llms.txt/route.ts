import { isLocale, locales } from "@/lib/locale";
import { buildIndex } from "@/lib/llms";

export const dynamic = "force-static";

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function GET(
  _: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });

  return new Response(buildIndex(locale), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Language": locale,
    },
  });
}

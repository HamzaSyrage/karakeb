import { type NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLocale, locales } from "@/lib/locale";

const pickLocale = (header: string | null) => {
  if (!header) return defaultLocale;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";");
      const quality = q?.startsWith("q=") ? Number(q.slice(2)) : 1;
      return { tag: tag.toLowerCase(), quality };
    })
    .filter((entry) => entry.tag && !Number.isNaN(entry.quality))
    .sort((a, b) => b.quality - a.quality);

  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    const match = locales.find((locale) => locale === base);
    if (match) return match;
  }
  return defaultLocale;
};

const isPublicPath = (pathname: string) =>
  ["/_next", "/og", "/md", "/images", "/downloads"].some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (isPublicPath(pathname)) return NextResponse.next();

  if (pathname !== "/" && pathname.includes(".") && !pathname.endsWith(".md")) {
    return NextResponse.next();
  }

  const wantsMarkdown = request.headers.get("accept")?.includes("text/markdown") ?? false;

  if (pathname === "/") {
    const locale = pickLocale(request.headers.get("accept-language"));
    const target = request.nextUrl.clone();
    target.pathname = `/${locale}`;
    return NextResponse.redirect(target);
  }

  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];

  if (!isLocale(first)) {
    const target = request.nextUrl.clone();
    target.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(target);
  }

  const target = request.nextUrl.clone();
  const rest = segments.slice(1);

  if (pathname.endsWith(".md")) {
    const withoutExt = rest.slice(0, -1).join("/");
    target.pathname = `/md/${first}/${withoutExt || "index"}`;
    return NextResponse.rewrite(target);
  }

  if (wantsMarkdown) {
    target.pathname = `/md/${first}/${rest.join("/") || "index"}`;
    return NextResponse.rewrite(target);
  }

  if (rest.length === 0 && search) {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|og/|md/|images/|downloads/).*)"],
};

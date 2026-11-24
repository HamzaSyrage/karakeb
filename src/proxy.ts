import { type NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const target = request.nextUrl.clone();

  if (pathname.endsWith(".md")) {
    target.pathname = `/md${pathname.slice(0, -3)}`;
    return NextResponse.rewrite(target);
  }

  const last = pathname.split("/").pop() ?? "";
  const wantsMarkdown = request.headers.get("accept")?.includes("text/markdown");
  if (wantsMarkdown && !last.includes(".")) {
    target.pathname = `/md${pathname === "/" ? "/index" : pathname}`;
    return NextResponse.rewrite(target);
  }

  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/|og/|md/).*)"] };

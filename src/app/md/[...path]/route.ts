import { findEntry, getEntries } from "@/lib/content";
import { buildIndex, buildPage } from "@/lib/llms";

type Context = { params: Promise<{ path: string[] }> };

export const dynamicParams = false;

export const generateStaticParams = () => [
  { path: ["index"] },
  ...getEntries().map((entry) => ({ path: entry.page.slug })),
];

export async function GET(_: Request, { params }: Context) {
  const { path } = await params;
  const entry = path.join("/") === "index" ? undefined : findEntry(path);
  const body = entry ? buildPage(entry) : buildIndex();

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
    },
  });
}

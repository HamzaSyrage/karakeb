import { buildIndex } from "@/lib/llms";

export const dynamic = "force-static";

export const GET = () =>
  new Response(buildIndex(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });

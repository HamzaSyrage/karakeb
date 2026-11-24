import { buildFull } from "@/lib/llms";

export const dynamic = "force-static";

export const GET = () =>
  new Response(buildFull(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });

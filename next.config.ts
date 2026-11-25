import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  outputFileTracingIncludes: {
    "/og/[locale]/[...path]": ["./src/assets/*.ttf"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Link",
            value:
              '</llms.txt>; rel="alternate"; type="text/markdown"; title="llms.txt", </llms-full.txt>; rel="alternate"; type="text/markdown"; title="llms-full.txt"',
          },
        ],
      },
    ];
  },
};

export default config;

import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolink from "rehype-autolink-headings";
import rehypeShiki from "@shikijs/rehype";
import {
  transformerNotationDiff,
  transformerNotationHighlight,
} from "@shikijs/transformers";
import type { ShikiTransformer } from "shiki";
import { createComponents } from "@/components/mdx";
import type { Format } from "@/lib/content";
import type { Locale } from "@/lib/locale";
import { remarkAlerts } from "@/lib/remark-alerts";

const frame: ShikiTransformer = {
  name: "frame",
  pre(node) {
    node.properties["data-language"] = this.options.lang;
    const raw = this.options.meta?.__raw;
    const title = raw?.match(/title="([^"]+)"/)?.[1];
    if (title) node.properties["data-title"] = title;
  },
};

export async function renderMarkdown(source: string, format: Format, locale: Locale) {
  const { content } = await compileMDX({
    source,
    components: createComponents(locale),
    options: {
      mdxOptions: {
        format,
        remarkPlugins: [remarkGfm, remarkAlerts],
        rehypePlugins: [
          rehypeSlug,
          [rehypeAutolink, { behavior: "wrap" }],
          [
            rehypeShiki,
            {
              themes: { light: "github-light", dark: "github-dark" },
              defaultColor: false,
              defaultLanguage: "text",
              fallbackLanguage: "text",
              transformers: [
                frame,
                transformerNotationHighlight(),
                transformerNotationDiff(),
              ],
            },
          ],
        ],
      },
    },
  });
  return content;
}

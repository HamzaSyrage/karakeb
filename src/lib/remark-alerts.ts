import type { Blockquote, Root } from "mdast";
import { visit } from "unist-util-visit";

const marker = /^\[!(note|tip|important|warning|caution)\]\s*/i;

export function remarkAlerts() {
  return (tree: Root) => {
    visit(tree, "blockquote", (node: Blockquote) => {
      const paragraph = node.children[0];
      if (paragraph?.type !== "paragraph") return;
      const first = paragraph.children[0];
      if (first?.type !== "text") return;
      const match = first.value.match(marker);
      if (!match) return;

      first.value = first.value.slice(match[0].length);
      if (!first.value) paragraph.children.shift();
      if (!paragraph.children.length) node.children.shift();

      node.data = {
        hName: "div",
        hProperties: { "data-callout": match[1].toLowerCase() },
      };
    });
  };
}

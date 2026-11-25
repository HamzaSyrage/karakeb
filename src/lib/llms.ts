import { type Doc, type Entry, flatten, getEntries, getTree } from "@/lib/content";
import type { Locale } from "@/lib/locale";
import { getSite } from "@/lib/site";

const withFile = (entries: Entry[]) =>
  flatten(entries).filter((entry) => entry.page.file && entry.page.body);

const link = (page: Doc) => {
  const note = page.description ? `: ${page.description}` : "";
  return `- [${page.title}](${getSite("en").url}${page.href}.md)${note}`;
};

export const buildIndex = (locale: Locale) => {
  const { name, description, labels } = getSite(locale);
  const tree = getTree(locale);

  const sections = tree
    .filter((entry) => entry.items)
    .map((entry) => {
      const lines = withFile([entry]).map((item) => link(item.page));
      return lines.length ? `## ${entry.page.title}\n\n${lines.join("\n")}` : "";
    });

  const loose = tree.filter((entry) => !entry.items).map((entry) => link(entry.page));

  return (
    [
      `# ${name}`,
      `> ${description}`,
      ...sections,
      loose.length ? `## ${labels.pages}\n\n${loose.join("\n")}` : "",
    ]
      .filter(Boolean)
      .join("\n\n") + "\n"
  );
};

export const buildPage = (entry: Entry) => {
  const { page, items } = entry;
  const parts = [`# ${page.title}`];
  if (page.description) parts.push(`> ${page.description}`);
  if (page.body) parts.push(page.body);
  if (items?.length) parts.push(withFile(items).map((item) => link(item.page)).join("\n"));
  return parts.join("\n\n") + "\n";
};

export const buildFull = (locale: Locale) => {
  const { name, description, url } = getSite(locale);
  const pages = getEntries(locale)
    .filter((entry) => entry.page.file && entry.page.body)
    .map((entry) => `Source: ${url}${entry.page.href}\n\n${buildPage(entry)}`);
  return [`# ${name}\n\n> ${description}`, ...pages].join("\n\n---\n\n") + "\n";
};

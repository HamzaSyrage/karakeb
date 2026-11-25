import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import { type Locale, localeHref } from "@/lib/locale";
import { getSite } from "@/lib/site";

const root = path.join(process.cwd(), "content");

export type Format = "md" | "mdx";

export interface Link {
  title: string;
  href: string;
}

export interface Doc {
  slug: string[];
  href: string;
  title: string;
  description: string;
  date?: string;
  updated?: string;
  author?: string;
  tags: string[];
  minutes: number;
  file?: string;
  format: Format;
  body: string;
}

export interface Entry {
  page: Doc;
  order: number;
  items?: Entry[];
}

export interface NavItem extends Link {
  items?: NavItem[];
}

interface Source {
  data: Record<string, unknown>;
  body: string;
  title: string;
  format: Format;
  file: string;
}

const text = (value: unknown) =>
  typeof value === "string" && value.trim() ? value.trim() : undefined;

const day = (value: unknown) => {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return text(value);
};

const titleize = (value: string) =>
  value.replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

const parseName = (name: string) => {
  const base = name.replace(/\.mdx?$/, "");
  const dated = base.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);
  if (dated) return { slug: dated[2], order: 1000, date: dated[1] };
  const ordered = base.match(/^(\d+)-(.+)$/);
  if (ordered) return { slug: ordered[2], order: Number(ordered[1]), date: undefined };
  return { slug: base, order: 1000, date: undefined };
};

const isContent = (name: string) => /\.mdx?$/.test(name);
const isHidden = (name: string) => name.startsWith("_") || name.startsWith(".");
const isIndex = (name: string) => /^index\.mdx?$/.test(name);

const folder = (locale: Locale) => path.join(root, locale);

const readSource = (absolute: string, fallbackTitle: string): Source => {
  const file = path.relative(root, absolute).split(path.sep).join("/");
  let parsed: matter.GrayMatterFile<string>;
  try {
    parsed = matter(fs.readFileSync(absolute, "utf8"));
  } catch (error) {
    throw new Error(
      `The top of content/${file} is not valid. Check the lines between the two --- marks.\n${(error as Error).message}`,
    );
  }
  const heading = parsed.content.match(/^\s*#\s+(.+?)\s*\n/);
  const body = heading ? parsed.content.replace(heading[0], "") : parsed.content;
  return {
    data: parsed.data,
    body: body.trim(),
    file,
    format: absolute.endsWith(".mdx") ? "mdx" : "md",
    title: text(parsed.data.title) ?? heading?.[1].trim() ?? fallbackTitle,
  };
};

const readingMinutes = (body: string) =>
  Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));

const readTags = (value: unknown) => {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === "string") {
    return value.split(",").map((tag) => tag.trim()).filter(Boolean);
  }
  return [];
};

const toDoc = (
  locale: Locale,
  source: Source,
  slug: string[],
  fileDate?: string,
): Doc => ({
  slug,
  href: localeHref(locale, `/${slug.join("/")}`),
  title: source.title,
  description: text(source.data.description) ?? "",
  date: day(source.data.date) ?? fileDate,
  updated: day(source.data.updated),
  author: text(source.data.author),
  tags: readTags(source.data.tags),
  minutes: readingMinutes(source.body),
  file: source.file,
  format: source.format,
  body: source.body,
});

const isDraft = (source: Source) =>
  source.data.draft === true && process.env.NODE_ENV === "production";

const compare = (a: Entry, b: Entry) =>
  a.order - b.order || a.page.title.localeCompare(b.page.title);

const sortEntries = (entries: Entry[]) =>
  entries.some((entry) => entry.page.date)
    ? entries.sort(
        (a, b) => (b.page.date ?? "").localeCompare(a.page.date ?? "") || compare(a, b),
      )
    : entries.sort(compare);

const readDoc = (
  locale: Locale,
  absolute: string,
  parent: string[],
  fileName: string,
): Entry | null => {
  const { slug, order, date } = parseName(fileName);
  const source = readSource(absolute, titleize(slug));
  if (isDraft(source)) return null;
  return {
    page: toDoc(locale, source, [...parent, slug], date),
    order: typeof source.data.order === "number" ? source.data.order : order,
  };
};

const walk = (locale: Locale, dir: string, slug: string[]): Entry[] => {
  if (!fs.existsSync(dir)) return [];
  const entries: Entry[] = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (isHidden(item.name)) continue;
    const absolute = path.join(dir, item.name);
    if (item.isDirectory()) {
      const { slug: name, order } = parseName(item.name);
      const childSlug = [...slug, name];
      const indexName = fs.readdirSync(absolute).find(isIndex);
      const index = indexName
        ? readSource(path.join(absolute, indexName), titleize(name))
        : undefined;
      const page: Doc = index
        ? toDoc(locale, index, childSlug)
        : {
            slug: childSlug,
            href: localeHref(locale, `/${childSlug.join("/")}`),
            title: titleize(name),
            description: "",
            tags: [],
            minutes: 1,
            format: "md",
            body: "",
          };
      entries.push({
        page,
        order: typeof index?.data.order === "number" ? index.data.order : order,
        items: walk(locale, absolute, childSlug),
      });
    } else if (isContent(item.name) && !isIndex(item.name)) {
      const entry = readDoc(locale, absolute, slug, item.name);
      if (entry) entries.push(entry);
    }
  }
  return sortEntries(entries);
};

export const flatten = (entries: Entry[]): Entry[] =>
  entries.flatMap((entry) => [entry, ...flatten(entry.items ?? [])]);

export const getTree = cache((locale: Locale) => walk(locale, folder(locale), []));
export const getEntries = cache((locale: Locale) => flatten(getTree(locale)));

export const findEntry = (locale: Locale, slug: string[]) => {
  const href = localeHref(locale, `/${slug.join("/")}`);
  return getEntries(locale).find((entry) => entry.page.href === href);
};

export const getSection = (locale: Locale, slug: string[]) =>
  getTree(locale).find((entry) => entry.page.slug[0] === slug[0]);

export const getNeighbours = (locale: Locale, slug: string[]) => {
  const entry = findEntry(locale, slug);
  const section = getSection(locale, slug);
  if (!entry || entry.page.date || !section?.items) return {};
  const order = flatten([section])
    .filter((item) => item.page.file && !item.page.date)
    .map((item) => ({ title: item.page.title, href: item.page.href }));
  const index = order.findIndex((item) => item.href === entry.page.href);
  if (index === -1) return {};
  return { previous: order[index - 1], next: order[index + 1] };
};

export const getTrail = (locale: Locale, slug: string[]): Link[] =>
  slug.slice(0, -1).flatMap((_, i) => {
    const entry = findEntry(locale, slug.slice(0, i + 1));
    return entry ? [{ title: entry.page.title, href: entry.page.href }] : [];
  });

export const getLatest = (locale: Locale, count: number) =>
  getEntries(locale)
    .map((entry) => entry.page)
    .filter((page) => page.date && page.file)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
    .slice(0, count);

export const toNav = (entries: Entry[]): NavItem[] =>
  entries.map((entry) => ({
    title: entry.page.title,
    href: entry.page.href,
    items: entry.items ? toNav(entry.items) : undefined,
  }));

export const editUrl = (locale: Locale, file?: string) => {
  const { repo } = getSite(locale);
  if (!file || !repo) return undefined;
  return `${repo.url}/edit/${repo.branch}/content/${file}`;
};

export const plainText = (body: string) =>
  body
    .replace(/```[\w-]*/g, " ")
    .replace(/[#>*_`|\[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

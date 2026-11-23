import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";

const root = path.join(process.cwd(), "content");
const extensions = [".md", ".mdx"];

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
  updated?: string;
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

export interface Article {
  slug: string;
  href: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  author?: string;
  tags: string[];
  minutes: number;
  file: string;
  format: Format;
  body: string;
}

export interface Page {
  slug: string;
  href: string;
  title: string;
  description: string;
  updated?: string;
  file: string;
  format: Format;
  body: string;
}

export interface Site {
  name: string;
  tagline: string;
  description: string;
  url: string;
  lang: string;
  dir: "ltr" | "rtl";
  locale: string;
  keywords: string[];
  nav: { label: string; href: string }[];
  footer: { text: string; links: { label: string; href: string }[] };
  repo?: { url: string; branch: string };
  labels: Record<string, string>;
}

export interface Home {
  eyebrow?: string;
  title: string;
  subtitle: string;
  command?: string;
  actions: { label: string; href: string; primary?: boolean }[];
  docsHeading: string;
  articlesHeading: string;
  articlesCount: number;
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
  const match = base.match(/^(\d+)-(.+)$/);
  return match
    ? { slug: match[2], order: Number(match[1]) }
    : { slug: base, order: 1000 };
};

const isContent = (name: string) => extensions.includes(path.extname(name));
const isHidden = (name: string) => name.startsWith("_") || name.startsWith(".");

const readJson = <T>(file: string): T => {
  const full = path.join(root, file);
  try {
    return JSON.parse(fs.readFileSync(full, "utf8")) as T;
  } catch (error) {
    throw new Error(`content/${file} could not be read: ${(error as Error).message}`);
  }
};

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

const toDoc = (source: Source, slug: string[]): Doc => ({
  slug,
  href: `/docs/${slug.join("/")}`,
  title: source.title,
  description: text(source.data.description) ?? "",
  updated: day(source.data.updated),
  file: source.file,
  format: source.format,
  body: source.body,
});

const byOrder = (a: Entry, b: Entry) =>
  a.order - b.order || a.page.title.localeCompare(b.page.title);

const readDoc = (absolute: string, parent: string[], fileName: string): Entry => {
  const { slug, order } = parseName(fileName);
  const source = readSource(absolute, titleize(slug));
  return {
    page: toDoc(source, [...parent, slug]),
    order: typeof source.data.order === "number" ? source.data.order : order,
  };
};

const readSection = (absolute: string, parent: string[], folder: string): Entry => {
  const { slug: name, order } = parseName(folder);
  const slug = [...parent, name];
  const metaFile = path.join(absolute, "meta.json");
  const meta = fs.existsSync(metaFile)
    ? (JSON.parse(fs.readFileSync(metaFile, "utf8")) as Record<string, unknown>)
    : {};
  const indexName = fs.readdirSync(absolute).find((name) => /^index\.mdx?$/.test(name));
  const indexFile = indexName ? path.join(absolute, indexName) : undefined;
  const index = indexFile ? readSource(indexFile, titleize(name)) : undefined;
  const base: Doc = index
    ? toDoc(index, slug)
    : {
        slug,
        href: `/docs/${slug.join("/")}`,
        title: titleize(name),
        description: "",
        format: "md",
        body: "",
      };
  const orderFrom = [meta.order, index?.data.order].find((value) => typeof value === "number");
  return {
    page: {
      ...base,
      title: text(meta.title) ?? base.title,
      description: text(meta.description) ?? base.description,
    },
    order: typeof orderFrom === "number" ? orderFrom : order,
    items: walk(absolute, slug),
  };
};

const walk = (dir: string, slug: string[]): Entry[] => {
  if (!fs.existsSync(dir)) return [];
  const entries: Entry[] = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (isHidden(item.name)) continue;
    if (item.isDirectory()) {
      entries.push(readSection(path.join(dir, item.name), slug, item.name));
    } else if (isContent(item.name) && parseName(item.name).slug !== "index") {
      entries.push(readDoc(path.join(dir, item.name), slug, item.name));
    }
  }
  return entries.sort(byOrder);
};

const flatten = (entries: Entry[]): Entry[] =>
  entries.flatMap((entry) => [entry, ...flatten(entry.items ?? [])]);

export const getSite = cache(() => readJson<Site>("site.json"));
export const getHome = cache(() => readJson<Home>("home.json"));
export const getTree = cache(() => walk(path.join(root, "docs"), []));
export const getEntries = cache(() => flatten(getTree()));

export const findEntry = (slug: string[]) => {
  const href = `/docs/${slug.join("/")}`;
  return getEntries().find((entry) => entry.page.href === href);
};

export const getReadingOrder = cache(() =>
  getEntries()
    .filter((entry) => entry.page.file)
    .map((entry) => ({ title: entry.page.title, href: entry.page.href })),
);

export const getNeighbours = (href: string) => {
  const order = getReadingOrder();
  const index = order.findIndex((item) => item.href === href);
  if (index === -1) return {};
  return { previous: order[index - 1], next: order[index + 1] };
};

export const getTrail = (slug: string[]): Link[] =>
  slug.slice(0, -1).flatMap((_, i) => {
    const entry = findEntry(slug.slice(0, i + 1));
    return entry ? [{ title: entry.page.title, href: entry.page.href }] : [];
  });

export const toNav = (entries: Entry[]): NavItem[] =>
  entries.map((entry) => ({
    title: entry.page.title,
    href: entry.page.href,
    items: entry.items ? toNav(entry.items) : undefined,
  }));

const readingMinutes = (body: string) =>
  Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));

const readArticle = (fileName: string): Article | null => {
  const absolute = path.join(root, "articles", fileName);
  const base = fileName.replace(/\.mdx?$/, "");
  const dated = base.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);
  const slug = dated ? dated[2] : base;
  const source = readSource(absolute, titleize(slug));
  if (source.data.draft === true && process.env.NODE_ENV === "production") return null;
  const date = day(source.data.date) ?? dated?.[1];
  if (!date) {
    throw new Error(
      `content/${source.file} needs a date. Add "date: 2026-01-31" at the top, or start the file name with 2026-01-31-`,
    );
  }
  const rawTags = source.data.tags;
  const tags = Array.isArray(rawTags)
    ? rawTags.map(String)
    : typeof rawTags === "string"
      ? rawTags.split(",").map((tag) => tag.trim()).filter(Boolean)
      : [];
  return {
    slug,
    href: `/articles/${slug}`,
    title: source.title,
    description: text(source.data.description) ?? "",
    date,
    updated: day(source.data.updated),
    author: text(source.data.author),
    tags,
    minutes: readingMinutes(source.body),
    file: source.file,
    format: source.format,
    body: source.body,
  };
};

export const getArticles = cache(() => {
  const dir = path.join(root, "articles");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => isContent(name) && !isHidden(name))
    .map(readArticle)
    .filter((article): article is Article => article !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
});

export const getArticle = (slug: string) =>
  getArticles().find((article) => article.slug === slug);

export const getTags = cache(() => {
  const counts = new Map<string, number>();
  for (const article of getArticles()) {
    for (const tag of article.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.keys()].sort();
});

export const getPages = cache((): Page[] => {
  const dir = path.join(root, "pages");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => isContent(name) && !isHidden(name))
    .map((name) => {
      const slug = name.replace(/\.mdx?$/, "");
      const source = readSource(path.join(dir, name), titleize(slug));
      return {
        slug,
        href: `/${slug}`,
        title: source.title,
        description: text(source.data.description) ?? "",
        updated: day(source.data.updated),
        file: source.file,
        format: source.format,
        body: source.body,
      };
    });
});

export const getPage = (slug: string) => getPages().find((page) => page.slug === slug);

export const editUrl = (file?: string) => {
  const { repo } = getSite();
  if (!file || !repo) return undefined;
  return `${repo.url}/edit/${repo.branch}/content/${file}`;
};

export const plainText = (body: string) =>
  body
    .replace(/```[\w-]*/g, " ")
    .replace(/[#>*_`|\[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

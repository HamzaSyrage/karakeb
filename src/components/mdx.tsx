import Link from "next/link";
import {
  type AnchorHTMLAttributes,
  type ComponentProps,
  type ImgHTMLAttributes,
  isValidElement,
  type ReactNode,
} from "react";
import { CopyButton } from "@/components/copy-button";
import { Tab, Tabs } from "@/components/tabs";
import { localeHref, type Locale } from "@/lib/locale";

const textOf = (node: ReactNode): string => {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
};

type PreProps = ComponentProps<"pre"> & {
  "data-language"?: string;
  "data-title"?: string;
};

function Pre({ children, ...props }: PreProps) {
  const label = props["data-title"] ?? props["data-language"] ?? "text";
  return (
    <figure className="code">
      <figcaption>
        <span>{label}</span>
        <CopyButton text={textOf(children).replace(/\n$/, "")} />
      </figcaption>
      <pre {...props}>{children}</pre>
    </figure>
  );
}

function Anchor({
  href = "",
  children,
  locale,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { locale: Locale }) {
  const target = localeHref(locale, href);
  if (target.startsWith("/")) {
    return (
      <Link href={target} {...props}>
        {children}
      </Link>
    );
  }
  if (/^https?:\/\//.test(target)) {
    return (
      <a href={target} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }
  return (
    <a href={target} {...props}>
      {children}
    </a>
  );
}

function Image(props: ImgHTMLAttributes<HTMLImageElement>) {
  return <img loading="lazy" decoding="async" {...props} />;
}

function Table(props: ComponentProps<"table">) {
  return (
    <div className="table-wrap">
      <table {...props} />
    </div>
  );
}

type CalloutType = "note" | "tip" | "important" | "warning" | "caution";

function Callout({ type = "note", children }: { type?: CalloutType; children: ReactNode }) {
  return <div data-callout={type}>{children}</div>;
}

interface GalleryItem {
  src: string;
  alt?: string;
  title?: string;
  href?: string;
}

function Gallery({ items }: { items: string }) {
  let list: GalleryItem[] = [];
  try {
    list = JSON.parse(items) as GalleryItem[];
  } catch {
    list = [];
  }

  return (
    <ul className="gallery">
      {list.map((item) => (
        <li key={item.src}>
          <figure>
            <a href={item.href ?? item.src} target="_blank" rel="noopener noreferrer">
              <img src={item.src} alt={item.alt ?? item.title ?? ""} loading="lazy" decoding="async" />
            </a>
            {item.title && <figcaption>{item.title}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  );
}

export const createComponents = (locale: Locale) => ({
  pre: Pre,
  a: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <Anchor locale={locale} {...props} />,
  img: Image,
  table: Table,
  Callout,
  Tabs,
  Tab,
  Gallery,
});

export const components = createComponents("en");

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

function Anchor({ href = "", children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} {...props}>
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

export const components = {
  pre: Pre,
  a: Anchor,
  img: Image,
  table: Table,
  Callout,
  Tabs,
  Tab,
};

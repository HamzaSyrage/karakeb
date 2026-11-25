"use client";

import { Search as SearchIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/locale";

interface Item {
  title: string;
  href: string;
  group: string;
  description: string;
  headings: string;
  text: string;
  lang: string;
}

interface Props {
  locale: Locale;
  label: string;
  placeholder: string;
  empty: string;
}

const score = (item: Item, terms: string[]) => {
  let total = 0;
  for (const term of terms) {
    const title = item.title.toLowerCase().includes(term);
    const headings = item.headings.toLowerCase().includes(term);
    const description = item.description.toLowerCase().includes(term);
    const body = item.text.toLowerCase().includes(term);
    if (!title && !headings && !description && !body) return 0;
    total += (title ? 6 : 0) + (headings ? 3 : 0) + (description ? 2 : 0) + (body ? 1 : 0);
  }
  return total;
};

export function Search({ locale, label, placeholder, empty }: Props) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [items, setItems] = useState<Item[] | null>(null);
  const [query, setQuery] = useState("");

  const open = () => {
    dialog.current?.showModal();
    if (!items) {
      fetch("/search.json")
        .then((response) => response.json())
        .then(setItems)
        .catch(() => setItems([]));
    }
  };

  const close = () => {
    dialog.current?.close();
    setQuery("");
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const typing = ["INPUT", "TEXTAREA"].includes(target.tagName) || target.isContentEditable;
      if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing)) {
        event.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length || !items) return [];
    return items
      .filter((item) => item.lang === locale)
      .map((item) => ({ item, value: score(item, terms) }))
      .filter((result) => result.value > 0)
      .sort((a, b) => b.value - a.value)
      .slice(0, 8)
      .map((result) => result.item);
  }, [items, locale, query]);

  return (
    <>
      <button type="button" className="search-trigger" aria-label={label} onClick={open}>
        <SearchIcon size={15} />
        <span>{label}</span>
        <kbd>/</kbd>
      </button>
      <dialog
        ref={dialog}
        className="search"
        onClick={(event) => event.target === dialog.current && close()}
        onClose={() => setQuery("")}
      >
        <input
          type="search"
          dir="auto"
          value={query}
          placeholder={placeholder}
          aria-label={label}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && results[0]) {
              router.push(results[0].href);
              close();
            }
          }}
        />
        {query.trim() && (
          <ul>
            {results.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close}>
                  <strong>{item.title}</strong>
                  <small>{item.group}</small>
                  {item.description && <span>{item.description}</span>}
                </Link>
              </li>
            ))}
            {items && !results.length && <li className="empty">{empty}</li>}
          </ul>
        )}
      </dialog>
    </>
  );
}

"use client";

import { Children, type ReactNode, useState } from "react";

export function Tabs({ items, children }: { items: string; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const labels = items.split(",").map((item) => item.trim());
  const panels = Children.toArray(children);

  return (
    <div className="tabs">
      <div className="tab-list" role="tablist">
        {labels.map((item, index) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={index === active}
            onClick={() => setActive(index)}
          >
            {item}
          </button>
        ))}
      </div>
      <div role="tabpanel">{panels[active]}</div>
    </div>
  );
}

export function Tab({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

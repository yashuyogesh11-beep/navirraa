"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { card, cx } from "@/lib/ui";

type TabId = "billing" | "inventory" | "access";

export function ProductTabs({ dict }: { dict: Dictionary["productDetail"]["capabilities"] }) {
  const [active, setActive] = useState<TabId>("billing");

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label={dict.title}>
        {dict.tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={active === tab.id}
            onClick={() => setActive(tab.id as TabId)}
            className={cx(
              "rounded-full px-4 py-2 text-small font-medium transition-colors",
              active === tab.id
                ? "bg-accent-fill text-on-accent"
                : "border border-border text-text-muted hover:border-accent hover:text-text"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-3" role="region" aria-live="polite">
        {dict[active].map((item) => (
          <article key={item.title} className={card}>
            <h3 className="font-display text-card text-text">{item.title}</h3>
            <p className="mt-3 text-small text-text-muted">{item.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

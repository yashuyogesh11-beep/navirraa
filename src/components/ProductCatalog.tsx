"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { buttonQuiet, card, cx, input } from "@/lib/ui";

type Filter = "all" | "billing" | "automation" | "platforms";

interface ProductCatalogProps {
  locale: Locale;
  dict: Dictionary["productsPage"];
  common: Dictionary["common"];
}

export function ProductCatalog({ locale, dict, common }: ProductCatalogProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const products = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dict.cards.filter((product) => {
      const matchesFilter = filter === "all" || product.category === filter;
      const matchesQuery =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.desc.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [dict.cards, filter, query]);

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: dict.filters.all },
    { id: "billing", label: dict.filters.billing },
    { id: "automation", label: dict.filters.automation },
    { id: "platforms", label: dict.filters.platforms },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-display text-section text-text">{dict.catalog.title}</h2>
          <p className="mt-2 text-body text-text-muted">{dict.catalog.subtitle}</p>
        </div>
        <label className="flex w-full flex-col gap-2 lg:max-w-xs">
          <span className="text-small text-text-muted">{dict.searchLabel}</span>
          <span className="relative flex items-center">
            <Search className="pointer-events-none absolute left-4 h-4 w-4 text-text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={dict.searchPlaceholder}
              className={cx(input, "pl-11")}
            />
          </span>
        </label>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-border pt-5" role="group" aria-label={dict.searchLabel}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={filter === tab.id}
            onClick={() => setFilter(tab.id)}
            className={cx(
              "rounded-full px-4 py-2 text-small font-medium transition-colors",
              filter === tab.id
                ? "bg-accent-fill text-on-accent"
                : "border border-border text-text-muted hover:border-accent hover:text-text"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <p className="text-small text-text-muted" aria-live="polite">
        {dict.catalog.showing} {products.length} {products.length === 1 ? dict.catalog.product : dict.catalog.products}
      </p>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => {
          const isLedger = product.title === "Navira Ledger Pro";
          const href = isLedger ? `/${locale}/products/navira-ledger-pro` : `/${locale}/contact`;
          const statusTone =
            product.status === dict.statuses.inDevelopment || product.status === dict.statuses.beta
              ? "border-accent/40 text-accent"
              : "border-border text-text-muted";

          return (
            <article key={product.title} className={cx(card, "flex h-full flex-col justify-between gap-6")}>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-small text-text-muted">{product.categoryLabel}</span>
                  <span className={cx("rounded-full border px-2.5 py-1 text-label", statusTone)}>
                    {product.status}
                  </span>
                </div>
                <h3 className="font-display text-card text-text">{product.title}</h3>
                <p className="text-small text-text-muted">{product.desc}</p>
              </div>
              <Link href={href} className={buttonQuiet}>
                <span>{isLedger ? common.viewDetails : common.inquire}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>
      {products.length === 0 && <p className="text-body text-text-muted">{dict.demoNote}</p>}
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { buttonQuiet, cx, input } from "@/lib/ui";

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
          <p className="mt-3 max-w-xl text-body text-text-muted">{dict.catalog.subtitle}</p>
        </div>
        <label className="flex w-full flex-col gap-2 lg:max-w-xs">
          <span className="sr-only">{dict.searchLabel}</span>
          <span className="relative flex items-center">
            <Search className="pointer-events-none absolute left-4 h-4 w-4 text-text-subtle" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={dict.searchPlaceholder}
              aria-label={dict.searchLabel}
              className={cx(input, "pl-11")}
            />
          </span>
        </label>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-border pt-6" role="group" aria-label={dict.searchLabel}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={filter === tab.id}
            onClick={() => setFilter(tab.id)}
            className={cx(
              "rounded-full px-4 py-2 text-small font-medium transition-all duration-200",
              filter === tab.id
                ? "bg-accent-fill text-on-accent shadow-[0_10px_24px_-16px_rgba(120,160,20,0.8)]"
                : "border border-border bg-white/70 text-text-muted hover:border-text/20 hover:text-text"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <p className="text-small text-text-muted" aria-live="polite">
        {dict.catalog.showing} <span className="font-semibold text-text">{products.length}</span>{" "}
        {products.length === 1 ? dict.catalog.product : dict.catalog.products}
      </p>

      <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {products.map((product, index) => {
            const isLedger = product.title === "Navira Ledger Pro";
            const href = isLedger ? `/${locale}/products/navira-ledger-pro` : `/${locale}/contact`;
            const active = product.status === dict.statuses.inDevelopment || product.status === dict.statuses.beta;

            return (
              <motion.article
                key={product.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-card border border-border/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent-fill/70 hover:shadow-raised"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-label uppercase text-text-subtle">
                      <span className="h-1 w-1 rounded-full bg-accent-fill" />
                      {product.categoryLabel}
                    </span>
                    <span
                      className={cx(
                        "rounded-full border px-2.5 py-1 text-label uppercase",
                        active
                          ? "border-accent/15 bg-accent-tint text-accent"
                          : "border-border bg-surface-light text-text-subtle"
                      )}
                    >
                      {product.status}
                    </span>
                  </div>
                  <h3 className="font-display text-card text-text">{product.title}</h3>
                  <p className="text-small leading-relaxed text-text-muted">{product.desc}</p>
                </div>
                <Link href={href} className={buttonQuiet}>
                  <span>{isLedger ? common.viewDetails : common.inquire}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
                <span className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-accent-fill/0 blur-2xl transition-colors duration-300 group-hover:bg-accent-fill/25" aria-hidden="true" />
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
      {products.length === 0 && (
        <p className="rounded-xl border border-border bg-white/70 px-4 py-3 text-body text-text-muted">{dict.demoNote}</p>
      )}
    </div>
  );
}

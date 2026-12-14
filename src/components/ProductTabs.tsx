"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cx } from "@/lib/ui";

type TabId = "billing" | "inventory" | "access";

export function ProductTabs({ dict }: { dict: Dictionary["productDetail"]["capabilities"] }) {
  const [active, setActive] = useState<TabId>("billing");

  return (
    <div className="flex flex-col gap-8">
      <div
        className="flex flex-wrap gap-2 rounded-full border border-border/80 bg-white/70 p-1.5 shadow-card backdrop-blur sm:w-fit"
        role="group"
        aria-label={dict.title}
      >
        {dict.tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={active === tab.id}
            onClick={() => setActive(tab.id as TabId)}
            className={cx(
              "rounded-full px-4 py-2 text-small font-semibold transition-all duration-200",
              active === tab.id
                ? "bg-accent-fill text-on-accent shadow-[0_10px_24px_-16px_rgba(120,160,20,0.8)]"
                : "text-text-muted hover:bg-surface-light hover:text-text"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-5 md:grid-cols-3"
          role="region"
          aria-live="polite"
        >
          {dict[active].map((item, index) => (
            <article
              key={item.title}
              className="group relative h-full overflow-hidden rounded-card border border-border/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent-fill/70 hover:shadow-raised"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-tint font-display text-[11px] font-bold text-accent">
                0{index + 1}
              </span>
              <h3 className="mt-4 font-display text-card text-text">{item.title}</h3>
              <p className="mt-2 text-small leading-relaxed text-text-muted">{item.desc}</p>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

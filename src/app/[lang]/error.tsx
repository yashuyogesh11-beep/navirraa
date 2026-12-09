"use client";

import { usePathname } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { hi } from "@/i18n/dictionaries/hi";
import { buttonPrimary, container, cx, eyebrow, section } from "@/lib/ui";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const pathname = usePathname();
  const segment = pathname.split("/")[1];
  const locale = isLocale(segment) ? segment : "en";
  const dict = locale === "hi" ? hi : en;

  return (
    <section className={section}>
      <div className={cx(container, "flex flex-col items-start gap-6")}>
        <p className={eyebrow}>{dict.error.eyebrow}</p>
        <h1 className="font-display text-section text-text">{dict.error.title}</h1>
        <p className="max-w-xl text-lead text-text-muted">{dict.error.desc}</p>
        <button type="button" onClick={reset} className={buttonPrimary}>
          {dict.error.cta}
        </button>
      </div>
    </section>
  );
}

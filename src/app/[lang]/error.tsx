"use client";

import { usePathname } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { hi } from "@/i18n/dictionaries/hi";
import { buttonPrimary, container, cx, eyebrow } from "@/lib/ui";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const pathname = usePathname();
  const segment = pathname.split("/")[1];
  const locale = isLocale(segment) ? segment : "en";
  const dict = locale === "hi" ? hi : en;

  return (
    <section className="hero-aurora relative overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div className={cx(container, "relative flex min-h-[68vh] flex-col items-start justify-center py-16")}>
        <p className={eyebrow}>
          <span className="h-1.5 w-1.5 rounded-full bg-accent-fill" aria-hidden="true" />
          {dict.error.eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-hero text-text">{dict.error.title}</h1>
        <p className="mt-5 max-w-xl text-lead text-text-muted">{dict.error.desc}</p>
        <button type="button" onClick={reset} className={cx(buttonPrimary, "mt-8")}>
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          {dict.error.cta}
        </button>
      </div>
    </section>
  );
}

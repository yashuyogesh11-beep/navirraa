import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { en } from "@/i18n/dictionaries/en";
import { hi } from "@/i18n/dictionaries/hi";
import { buttonPrimary, buttonSecondary, container, cx, eyebrow } from "@/lib/ui";

export default function NotFound() {
  return (
    <section className="hero-aurora relative overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div className={cx(container, "relative flex min-h-[68vh] flex-col items-start justify-center py-16")}>
        <p className={eyebrow}>
          <span className="h-1.5 w-1.5 rounded-full bg-accent-fill" aria-hidden="true" />
          {en.notFound.eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-hero text-text">{en.notFound.title}</h1>
        <p className="mt-5 max-w-xl text-lead text-text-muted">{en.notFound.desc}</p>
        <p lang="hi" className="mt-3 max-w-xl text-lead text-text-subtle">
          {hi.notFound.title} — {hi.notFound.desc}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/en" className={buttonPrimary}>
            <Home className="h-4 w-4" aria-hidden="true" />
            {en.notFound.cta}
          </Link>
          <Link href="/hi" className={buttonSecondary}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {hi.notFound.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}

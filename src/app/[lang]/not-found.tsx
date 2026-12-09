import Link from "next/link";
import { en } from "@/i18n/dictionaries/en";
import { hi } from "@/i18n/dictionaries/hi";
import { buttonPrimary, buttonSecondary, container, cx, eyebrow, section } from "@/lib/ui";

export default function NotFound() {
  return (
    <section className={section}>
      <div className={cx(container, "flex flex-col items-start gap-6")}>
        <p className={eyebrow}>{en.notFound.eyebrow}</p>
        <h1 className="font-display text-section text-text">{en.notFound.title}</h1>
        <p className="max-w-xl text-lead text-text-muted">{en.notFound.desc}</p>
        <p lang="hi" className="max-w-xl text-lead text-text-subtle">{hi.notFound.title} — {hi.notFound.desc}</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/en" className={buttonPrimary}>{en.notFound.cta}</Link>
          <Link href="/hi" className={buttonSecondary}>{hi.notFound.cta}</Link>
        </div>
      </div>
    </section>
  );
}

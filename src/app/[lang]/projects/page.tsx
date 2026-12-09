import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { DemoGallery } from "@/components/Visuals";
import { buttonPrimary, card, container, cx, eyebrow, section } from "@/lib/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return createMetadata(lang, "/projects", "work");
}

export default async function WorkPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const dict = getDictionary(lang);
  const page = dict.workPage;
  const href = (path: string) => `/${lang}${path}`;

  return (
    <>
      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <p className={eyebrow}>{dict.nav.work}</p>
          <h1 className="mt-5 max-w-4xl font-display text-hero text-text">{page.heroTitle}</h1>
          <p className="mt-6 max-w-3xl text-lead text-text-muted">{page.heroDesc}</p>
        </div>
      </section>

      <section className={cx(section, "border-b border-border bg-surface")}>
        <div className={container}>
          <p className={eyebrow}>{page.honestyTitle}</p>
          <p className="mt-4 max-w-3xl text-lead text-text-muted">{page.honestyDesc}</p>
        </div>
      </section>

      {/* All five demonstration slots, each clearly labelled and explained. */}
      <DemoGallery demos={dict.demos} common={dict.common} />

      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <h2 className="font-display text-section text-text">{page.showcaseTitle}</h2>
          <p className="mt-4 text-lead text-text-muted">{page.showcaseSubtitle}</p>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {page.items.map((item) => (
              <article key={item.title} className={cx(card, "flex flex-col gap-4")}>
                <span className="w-fit rounded-full border border-accent/40 px-2.5 py-1 text-label text-accent">{item.status}</span>
                <h3 className="font-display text-card text-text">{item.title}</h3>
                <p className="text-small text-text-muted">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-12">
        <div className={cx(container, "flex flex-col gap-6 md:flex-row md:items-center md:justify-between")}>
          <div>
            <h2 className="font-display text-section text-text">{page.cta.title}</h2>
            <p className="mt-3 max-w-xl text-lead text-text-muted">{page.cta.desc}</p>
          </div>
          <Link href={href("/contact")} className={buttonPrimary}>
            {page.cta.button}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { BeforeAfter, DemoGallery, VisualPanel } from "@/components/Visuals";
import { buttonPrimary, card, container, cx, eyebrow, section } from "@/lib/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return createMetadata(lang, "/services", "services");
}

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const dict = getDictionary(lang);
  const page = dict.servicesPage;
  const href = (path: string) => `/${lang}${path}`;
  const ids = ["software", "web", "ai", "iot"];

  return (
    <>
      <section className={cx(section, "border-b border-border")}>
        <div className={cx(container, "grid gap-10 lg:grid-cols-12 lg:items-end")}>
          <div className="lg:col-span-8">
            <p className={eyebrow}>{dict.nav.services}</p>
            <h1 className="mt-5 font-display text-hero text-text">{page.heroTitle}</h1>
            <p className="mt-6 max-w-2xl text-lead text-text-muted">{page.heroDesc}</p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link href={href("/contact")} className={buttonPrimary}>
              {page.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* A visual before/after makes the benefit clear without a long pitch. */}
      <section className={cx(section, "border-b border-border bg-surface")}>
        <div className={container}>
          <p className={eyebrow}>{page.beforeAfter.eyebrow}</p>
          <h2 className="mt-4 font-display text-section text-text">{page.beforeAfter.title}</h2>
          <div className="mt-7">
            <BeforeAfter dict={page.beforeAfter} />
          </div>
        </div>
      </section>

      {/* Services — each card answers: problem, solution, benefit, fit. */}
      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <h2 className="font-display text-section text-text">{page.sectionTitle}</h2>
          <p className="mt-4 max-w-2xl text-lead text-text-muted">{page.sectionSubtitle}</p>

          <div className="mt-7 flex flex-col gap-8">
            {page.categories.map((category, index) => (
              <article key={category.title} id={ids[index]} className={cx(card, "scroll-mt-28 p-6 sm:p-8")}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="font-display text-card text-text">{category.title}</h3>
                  <span className="font-display text-label text-accent">0{index + 1}</span>
                </div>

                <div className="mt-7 grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <VisualPanel kind={category.visual} wide />
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
                    <div>
                      <p className="text-label text-accent">{page.labels.problem}</p>
                      <p className="mt-2 text-small text-text-muted">{category.problem}</p>
                      <p className="mt-5 text-label text-accent">{page.labels.solution}</p>
                      <p className="mt-2 text-small text-text-muted">{category.solution}</p>
                    </div>
                    <div>
                      <p className="text-label text-accent">{page.labels.outcome}</p>
                      <p className="mt-2 text-small text-text">{category.outcome}</p>
                      <p className="mt-5 text-label text-accent">{page.labels.who}</p>
                      <p className="mt-2 text-small text-text-muted">{category.who}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t border-border pt-5">
                  <Link href={href("/contact")} className="inline-flex items-center gap-2 text-small font-semibold text-accent hover:text-accent-light">
                    {dict.common.discuss}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated demonstration area. */}
      <DemoGallery demos={dict.demos} common={dict.common} limit={3} ctaHref={href("/projects")} />

      <section className={cx(section, "border-t border-border bg-surface")}>
        <div className={container}>
          <p className={eyebrow}>{dict.common.requestQuote}</p>
          <h2 className="mt-4 font-display text-section text-text">{page.quote.title}</h2>
          <p className="mt-4 max-w-2xl text-lead text-text-muted">{page.quote.desc}</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <ul className="flex flex-col gap-3">
              {page.quote.points.map((point) => (
                <li key={point} className="text-small text-text-subtle">— {point}</li>
              ))}
            </ul>
            <div>
              <Link href={href("/contact")} className={buttonPrimary}>
                {page.quote.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

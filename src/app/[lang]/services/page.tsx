import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { BeforeAfter, DemoGallery, VisualPanel } from "@/components/Visuals";
import { PageHero, SectionHeading } from "@/components/PageHero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { buttonLime, buttonPrimary, container, cx, section } from "@/lib/ui";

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
      <PageHero
        eyebrow={dict.nav.services}
        title={page.heroTitle}
        description={page.heroDesc}
        actions={
          <Link href={href("/contact")} className={buttonPrimary}>
            {page.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {/* Before/after comparison. */}
      <section className={cx(section, "border-b border-border bg-surface-light/40")}>
        <div className={container}>
          <SectionHeading
            eyebrow={page.beforeAfter.eyebrow}
            title={page.beforeAfter.title}
          />
          <div className="mt-10">
            <BeforeAfter dict={page.beforeAfter} />
          </div>
        </div>
      </section>

      {/* Services — each row answers: problem, solution, benefit, fit. */}
      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <SectionHeading
            eyebrow={dict.nav.services}
            title={page.sectionTitle}
            description={page.sectionSubtitle}
          />

          <div className="mt-12 flex flex-col gap-6">
            {page.categories.map((category, index) => (
              <Reveal key={category.title} delay={index * 0.04}>
                <article
                  id={ids[index]}
                  className="group scroll-mt-28 overflow-hidden rounded-card border border-border/80 bg-white shadow-card transition-colors duration-300 hover:border-accent-fill/70"
                >
                  <div className="grid lg:grid-cols-12">
                    <div className="relative flex flex-col justify-between gap-6 border-b border-border-light bg-gradient-to-br from-accent-tint/60 via-white to-surface-light p-6 lg:col-span-4 lg:border-b-0 lg:border-r sm:p-8">
                      <div className="flex items-center justify-between">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-accent-fill font-display text-[11px] font-bold text-on-accent">
                          0{index + 1}
                        </span>
                        <span className="text-label uppercase text-text-subtle">
                          {dict.nav.services}
                        </span>
                      </div>
                      <h3 className="font-display text-[1.6rem] font-semibold leading-tight tracking-[-0.03em] text-text">
                        {category.title}
                      </h3>
                      <div className="w-full max-w-[280px]">
                        <VisualPanel kind={category.visual} wide />
                      </div>
                    </div>

                    <div className="grid gap-7 p-6 sm:grid-cols-2 lg:col-span-8 sm:p-8">
                      <div>
                        <p className="text-label uppercase text-text-subtle">{page.labels.problem}</p>
                        <p className="mt-2 text-small leading-relaxed text-text-muted">{category.problem}</p>
                        <p className="mt-6 text-label uppercase text-text-subtle">{page.labels.solution}</p>
                        <p className="mt-2 text-small leading-relaxed text-text-muted">{category.solution}</p>
                      </div>
                      <div>
                        <div className="rounded-xl bg-accent-tint/70 p-4">
                          <p className="text-label uppercase text-accent">{page.labels.outcome}</p>
                          <p className="mt-2 text-small font-medium leading-relaxed text-text">{category.outcome}</p>
                        </div>
                        <p className="mt-6 text-label uppercase text-text-subtle">{page.labels.who}</p>
                        <p className="mt-2 text-small leading-relaxed text-text-muted">{category.who}</p>
                      </div>

                      <div className="border-t border-border-light pt-5 sm:col-span-2">
                        <Link
                          href={href("/contact")}
                          className="group/link inline-flex items-center gap-2 text-small font-semibold text-accent transition-colors hover:text-accent-dark"
                        >
                          {dict.common.discuss}
                          <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DemoGallery demos={dict.demos} common={dict.common} limit={3} ctaHref={href("/projects")} />

      {/* Quotation approach. */}
      <section className="px-4 py-8 sm:px-6">
        <div className="section-dark relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] px-6 py-14 sm:px-10 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full bg-accent-fill/15 blur-[100px]"
          />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-label uppercase text-accent-fill">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-fill" />
                {dict.common.requestQuote}
              </p>
              <h2 className="mt-5 font-display text-section text-white">{page.quote.title}</h2>
              <p className="mt-4 max-w-2xl text-lead text-white/60">{page.quote.desc}</p>
            </div>
            <StaggerGroup className="flex flex-col gap-3 lg:col-span-5">
              {page.quote.points.map((point) => (
                <StaggerItem key={point}>
                  <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-fill text-on-accent">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <p className="text-small text-white/70">{point}</p>
                  </div>
                </StaggerItem>
              ))}
              <StaggerItem>
                <Link href={href("/contact")} className={cx(buttonLime, "mt-2 w-full sm:w-auto")}>
                  {page.quote.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </div>
      </section>
    </>
  );
}

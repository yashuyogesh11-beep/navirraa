import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { DemoGallery } from "@/components/Visuals";
import { PageHero, SectionHeading } from "@/components/PageHero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { card, container, cx, section } from "@/lib/ui";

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
      <PageHero eyebrow={dict.nav.work} title={page.heroTitle} description={page.heroDesc} />

      <section className={cx(section, "border-b border-border bg-surface-light/40")}>
        <div className={container}>
          <Reveal>
            <div className="relative overflow-hidden rounded-card border border-border/80 bg-white p-6 shadow-card sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent-fill text-on-accent">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-label uppercase text-accent">{page.honestyTitle}</p>
                  <p className="mt-2 max-w-3xl text-lead text-text-muted">{page.honestyDesc}</p>
                </div>
              </div>
              <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-fill/25 blur-2xl" aria-hidden="true" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* All five demonstration slots, each clearly labelled and explained. */}
      <DemoGallery demos={dict.demos} common={dict.common} />

      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <SectionHeading eyebrow={dict.nav.work} title={page.showcaseTitle} description={page.showcaseSubtitle} />
          <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-3">
            {page.items.map((item, index) => (
              <StaggerItem key={item.title} className="h-full">
                <article className={cx(card, "group flex h-full flex-col gap-4")}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/15 bg-accent-tint px-2.5 py-1 text-label uppercase text-accent">
                      <span className="h-1 w-1 rounded-full bg-accent-fill" />
                      {item.status}
                    </span>
                    <span className="font-display text-label tabular-nums text-text-subtle">0{index + 1}</span>
                  </div>
                  <h3 className="font-display text-card text-text">{item.title}</h3>
                  <p className="text-small leading-relaxed text-text-muted">{item.desc}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-small font-semibold text-accent opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                    {dict.common.readMore}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6">
        <div className="section-dark relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] px-6 py-14 sm:px-10 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full bg-accent-fill/15 blur-[100px]"
          />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-section text-white">{page.cta.title}</h2>
              <p className="mt-4 max-w-xl text-lead text-white/60">{page.cta.desc}</p>
            </div>
            <Link
              href={href("/contact")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-fill px-6 py-3.5 text-small font-semibold text-on-accent transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-fill-hover"
            >
              {page.cta.button}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Compass, Target } from "lucide-react";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { SITE_CONFIG } from "@/lib/site-config";
import { PageHero, SectionHeading } from "@/components/PageHero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { card, container, cx, section } from "@/lib/ui";
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return createMetadata(lang, "/about", "about");
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const dict = getDictionary(lang);
  const page = dict.aboutPage;
  const href = (path: string) => `/${lang}${path}`;

  return (
    <>
      <PageHero eyebrow={dict.nav.about} title={page.heroTitle} description={page.heroDesc} />

      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-label uppercase text-accent">{dict.nav.about}</p>
                <h2 className="mt-4 font-display text-section text-text">{page.intro.title}</h2>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              {page.intro.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.08}>
                  <p className="text-lead leading-relaxed text-text-muted">{paragraph}</p>
                </Reveal>
              ))}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <Reveal delay={0.12}>
                  <div className="h-full rounded-card border border-border/80 bg-white p-6 shadow-card">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-accent-fill text-on-accent">
                      <Target className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-card text-text">{page.mission.title}</h3>
                    <p className="mt-2 text-small leading-relaxed text-text-muted">{page.mission.desc}</p>
                  </div>
                </Reveal>
                <Reveal delay={0.18}>
                  <div className="h-full rounded-card border border-border/80 bg-white p-6 shadow-card">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-text text-accent-fill">
                      <Compass className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-card text-text">{page.vision.title}</h3>
                    <p className="mt-2 text-small leading-relaxed text-text-muted">{page.vision.desc}</p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Honest founder placeholder — no invented biography. */}
      <section className={cx(section, "border-b border-border bg-surface-light/40")}>
        <div className={container}>
          <Reveal>
            <div className="relative overflow-hidden rounded-card border border-border/80 bg-white p-6 shadow-card sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-text font-display text-xl font-semibold text-accent-fill">
                  TN
                </span>
                <div>
                  <p className="text-label uppercase text-text-subtle">{page.founder.title}</p>
                  <p className="mt-2 text-lead font-medium text-text">
                    {SITE_CONFIG.founder ? SITE_CONFIG.founder.name : page.founder.placeholder}
                  </p>
                  <p className="mt-2 max-w-2xl text-small text-text-muted">{page.founder.desc}</p>
                </div>
              </div>
              <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-fill/25 blur-2xl" aria-hidden="true" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <SectionHeading
            eyebrow={dict.nav.about}
            title={page.philosophy.title}
            description={page.philosophy.subtitle}
          />
          <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-3">
            {page.philosophy.items.map((item, index) => (
              <StaggerItem key={item.title}>
                <div className="group relative h-full overflow-hidden rounded-card border border-border/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent-fill/70 hover:shadow-raised">
                  <span className="font-display text-3xl font-semibold tracking-tight text-accent/30 transition-colors group-hover:text-accent/60">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-card text-text">{item.title}</h3>
                  <p className="mt-2 text-small leading-relaxed text-text-muted">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className={cx(section, "border-b border-border bg-surface-light/40")}>
        <div className={container}>
          <SectionHeading eyebrow={dict.nav.services} title={page.practices.title} description={page.practices.subtitle} />
          <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-3">
            {page.practices.items.map((item, index) => (
              <StaggerItem key={item.title}>
                <div className={cx(card, "group flex h-full flex-col gap-4")}>
                  <div className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-accent/15 bg-accent-tint font-display text-[11px] font-bold text-accent">
                      0{index + 1}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-text-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-card text-text">{item.title}</h3>
                  <p className="text-small leading-relaxed text-text-muted">{item.desc}</p>
                </div>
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

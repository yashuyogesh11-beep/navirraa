import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { BillingDashboard } from "@/components/BillingDashboard";
import { Reveal, SplitText, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { DemoGallery, VisualPanel } from "@/components/Visuals";
import { SectionHeading } from "@/components/PageHero";
import {
  buttonLime,
  buttonPrimary,
  buttonQuiet,
  buttonSecondary,
  container,
  cx,
  eyebrow,
  section,
} from "@/lib/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return createMetadata(lang, "/", "home");
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const dict = getDictionary(lang);
  const href = (path: string) => `/${lang}${path}`;
  const marquee = [...dict.home.services.items, ...dict.home.services.items];

  return (
    <>
      {/* Hero — existing promise and actions, paired with an illustrative billing dashboard. */}
      <section className="hero-aurora relative overflow-hidden border-b border-border">
        <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-80" aria-hidden="true" />
        <div
          className={cx(
            container,
            "relative grid gap-12 py-14 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-24"
          )}
        >
          <div className="lg:col-span-5">
            <Reveal y={14}>
              <p className={eyebrow}>
                <span className="h-1.5 w-1.5 rounded-full bg-accent-fill" aria-hidden="true" />
                {dict.home.hero.eyebrow}
              </p>
            </Reveal>
            <h1 className="mt-5 font-display text-hero text-text sm:mt-6">
              <SplitText text={dict.home.hero.title} delay={0.06} />
            </h1>
            <Reveal delay={0.26}>
              <p className="mt-5 max-w-xl text-body text-text-muted sm:mt-6 sm:text-lead">
                {dict.home.hero.description}
              </p>
            </Reveal>
            <Reveal delay={0.36}>
              <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
                <Link href={href("/services")} className={cx(buttonPrimary, "w-full sm:w-auto")}>
                  {dict.home.hero.primary}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href={href("/contact")} className={cx(buttonSecondary, "w-full sm:w-auto")}>
                  {dict.home.hero.secondary}
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:col-span-7 lg:pl-6">
            <Reveal delay={0.2} y={34}>
              <BillingDashboard label={dict.common.illustrative} />
            </Reveal>
            <Reveal delay={0.5}>
              <p className="mt-4 text-center text-label uppercase text-text-subtle lg:mt-12">{dict.common.illustrative}</p>
            </Reveal>
          </div>
        </div>

        {/* Existing hero points, kept in full. */}
        <div className="relative border-t border-border bg-white/55 backdrop-blur">
          <div className={container}>
            <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-8">
              <p className="shrink-0 text-label uppercase text-text-subtle">{dict.home.hero.visualCaption}</p>
              <div className="grid flex-1 gap-4 sm:grid-cols-3">
                {dict.home.hero.points.map((point, index) => (
                  <div key={point.title} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-fill text-on-accent">
                      <Check className="h-3 w-3" aria-hidden="true" strokeWidth={3} />
                    </span>
                    <div>
                      <h2 className="font-display text-small font-semibold text-text">{point.title}</h2>
                      <p className="mt-0.5 text-small text-text-muted">{point.desc}</p>
                    </div>
                    <span className="ml-auto hidden font-display text-label tabular-nums text-text-subtle lg:block">
                      0{index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capability marquee — existing service names only. */}
      <div className="marquee border-b border-white/10 bg-text py-3.5 text-white" aria-hidden="true">
        <div className="marquee-track">
          {marquee.map((item, index) => (
            <span
              key={`${item.title}-${index}`}
              className="flex shrink-0 items-center gap-6 px-6 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white/70"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-fill" />
              {item.title}
            </span>
          ))}
        </div>
      </div>

      {/* Services — problem, solution, result, and a diagram for each. */}
      <section className={cx(section, "relative border-b border-border")}>
        <div className={container}>
          <SectionHeading
            eyebrow={dict.home.services.eyebrow}
            title={dict.home.services.title}
            description={dict.home.services.subtitle}
            action={
              <Link href={href("/services")} className={buttonQuiet}>
                {dict.home.services.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            }
          />

          <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-2">
            {dict.home.services.items.map((item, index) => (
              <StaggerItem key={item.title}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent-fill/80 hover:shadow-raised sm:flex-row">
                  <div className="flex w-full shrink-0 items-center justify-center bg-gradient-to-br from-accent-tint/70 via-white to-surface-light p-4 sm:w-[42%] sm:border-r sm:border-border-light">
                    <div className="w-full max-w-[230px]">
                      <VisualPanel kind={item.visual} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-card text-text">{item.title}</h3>
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-accent/15 bg-accent-tint font-display text-[10px] font-semibold tabular-nums text-accent">
                        0{index + 1}
                      </span>
                    </div>
                    <dl className="mt-4 flex flex-col gap-3">
                      <div>
                        <dt className="text-label uppercase text-text-subtle">{dict.common.problem}</dt>
                        <dd className="mt-1 text-small text-text-muted">{item.problem}</dd>
                      </div>
                      <div>
                        <dt className="text-label uppercase text-text-subtle">{dict.common.solution}</dt>
                        <dd className="mt-1 text-small text-text-muted">{item.solution}</dd>
                      </div>
                      <div className="rounded-xl bg-accent-tint/70 px-3 py-2.5">
                        <dt className="text-label uppercase text-accent">{dict.common.outcome}</dt>
                        <dd className="mt-1 text-small font-medium text-text">{item.outcome}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Video demonstration area. */}
      <DemoGallery demos={dict.demos} common={dict.common} limit={3} ctaHref={href("/projects")} />

      {/* Why choose us. */}
      <section className={cx(section, "band-lime relative overflow-hidden border-b border-border")}>
        <div className={container}>
          <SectionHeading
            eyebrow={dict.home.why.eyebrow}
            title={dict.home.why.title}
            description={dict.home.why.subtitle}
          />
          <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-3">
            {dict.home.why.items.map((item, index) => (
              <StaggerItem key={item.title}>
                <div className="group relative h-full overflow-hidden rounded-card border border-white/70 bg-white/80 p-6 shadow-card backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-raised">
                  <span className="font-display text-3xl font-semibold tracking-tight text-accent/35 transition-colors group-hover:text-accent/70">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-card text-text">{item.title}</h3>
                  <p className="mt-2 text-small leading-relaxed text-text-muted">{item.desc}</p>
                  <span className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-accent-fill/30 blur-xl" aria-hidden="true" />
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Work — honest, clearly labelled examples. */}
      <section className={cx(section, "relative border-b border-border")}>
        <div className={container}>
          <SectionHeading
            eyebrow={dict.home.work.eyebrow}
            title={dict.home.work.title}
            description={dict.home.work.subtitle}
            action={
              <Link href={href("/projects")} className={buttonSecondary}>
                {dict.home.work.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
          <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-3">
            {dict.home.work.items.map((item, index) => (
              <StaggerItem key={item.title}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent-fill/70 hover:shadow-raised">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/15 bg-accent-tint px-2.5 py-1 text-label uppercase text-accent">
                      <span className="h-1 w-1 rounded-full bg-accent-fill" />
                      {item.status}
                    </span>
                    <span className="font-display text-label tabular-nums text-text-subtle">0{index + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-card text-text">{item.title}</h3>
                  <p className="mt-2 text-small leading-relaxed text-text-muted">{item.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-small font-semibold text-accent opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                    {dict.common.readMore}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Process — five connected steps. */}
      <section className={cx(section, "relative border-b border-border bg-surface-light/40")}>
        <div className={container}>
          <SectionHeading
            eyebrow={dict.home.process.eyebrow}
            title={dict.home.process.title}
            description={dict.home.process.subtitle}
          />
          <StaggerGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {dict.home.process.steps.map((step, index) => (
              <StaggerItem key={step.title} className="h-full">
                <div className="group relative flex h-full flex-col rounded-card border border-border/80 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent-fill/70">
                  <div className="flex items-center justify-between">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-fill font-display text-[11px] font-bold text-on-accent">
                      {index + 1}
                    </span>
                    <span className="font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-text-subtle">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-body font-semibold leading-snug text-text">{step.title}</h3>
                  <p className="mt-2 text-small text-text-muted">{step.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Industries. */}
      <section className={cx(section, "relative border-b border-border")}>
        <div className={container}>
          <SectionHeading
            eyebrow={dict.home.industries.eyebrow}
            title={dict.home.industries.title}
            description={dict.home.industries.subtitle}
          />
          <StaggerGroup className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {dict.home.industries.items.map((item) => (
              <StaggerItem key={item.title}>
                <div className="group flex items-start gap-3 rounded-xl border border-transparent px-3 py-4 transition-colors hover:border-border hover:bg-white">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent-fill ring-4 ring-accent-tint transition-transform group-hover:scale-125" />
                  <div>
                    <h3 className="font-display text-body font-semibold text-text">{item.title}</h3>
                    <p className="mt-1 text-small text-text-muted">{item.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* FAQ. */}
      <section className={section}>
        <div className={cx(container, "grid gap-10 lg:grid-cols-12 lg:gap-14")}>
          <div className="lg:col-span-4">
            <Reveal>
              <p className={eyebrow}>
                <span className="h-1.5 w-1.5 rounded-full bg-accent-fill" aria-hidden="true" />
                {dict.home.faq.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-section text-text">{dict.home.faq.title}</h2>
              <p className="mt-4 text-lead text-text-muted">{dict.home.faq.subtitle}</p>
            </Reveal>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-8">
            {dict.home.faq.items.map((item) => (
              <Reveal key={item.q} y={16}>
                <details className="group rounded-2xl border border-border/80 bg-white px-5 shadow-card transition-colors open:border-accent-fill/70">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-body font-semibold text-text">
                    {item.q}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border bg-surface-light transition-all duration-300 group-open:rotate-45 group-open:border-accent-fill group-open:bg-accent-fill">
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="border-t border-border-light pb-5 pt-4 text-small leading-relaxed text-text-muted">
                    {item.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-8 sm:px-6">
        <div className="section-dark relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-accent-fill/20 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:56px_56px]"
          />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-label uppercase text-accent-fill">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-fill" />
                {dict.home.final.cta}
              </p>
              <h2 className="mt-5 font-display text-section text-white">{dict.home.final.title}</h2>
              <p className="mt-4 max-w-xl text-lead text-white/60">{dict.home.final.description}</p>
            </div>
            <Link href={href("/contact")} className={buttonLime}>
              {dict.home.final.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

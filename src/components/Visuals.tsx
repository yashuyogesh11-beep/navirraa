import Link from "next/link";
import { ArrowRight, Bell, Check, ClipboardList, FileText, Globe, Play, Workflow } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { SectionHeading } from "@/components/PageHero";
import { container, cx, section } from "@/lib/ui";

export type VisualKind = "billing" | "web" | "automation" | "monitoring";

const lineWidths = ["viz-line-long", "viz-line-mid", "viz-line-short"] as const;

/** Decorative, code-drawn diagrams. They are not screenshots of a product. */
function VisualStage({ kind }: { kind: VisualKind }) {
  if (kind === "billing") {
    return (
      <div className="viz-stage-inner">
        <div className="viz-toolbar">
          <FileText className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
          <span className="viz-line viz-line-short" />
        </div>
        <div className="viz-rows">
          {lineWidths.map((width, index) => (
            <div className="viz-row" key={width}>
              <span className="viz-check"><Check className="h-3 w-3" aria-hidden="true" /></span>
              <span className={cx("viz-line", width)} />
              <span className={cx("viz-pill", index === 2 && "viz-pill-muted")} />
            </div>
          ))}
        </div>
        <div className="viz-total">
          <span className="viz-line viz-line-mid" />
          <span className="viz-pill viz-pill-accent" />
        </div>
      </div>
    );
  }

  if (kind === "web") {
    return (
      <div className="viz-stage-inner">
        <div className="viz-toolbar">
          <span className="viz-dots"><i /><i /><i /></span>
          <span className="viz-line viz-line-long" />
        </div>
        <div className="viz-web-hero">
          <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="viz-line viz-line-long" />
          <span className="viz-line viz-line-mid" />
          <span className="viz-web-button" />
        </div>
        <div className="viz-web-cards">
          <span className="viz-web-card" />
          <span className="viz-web-card" />
        </div>
      </div>
    );
  }

  if (kind === "automation") {
    return (
      <div className="viz-stage-inner viz-stage-center">
        <div className="viz-flow">
          <span className="viz-flow-node"><ClipboardList className="h-6 w-6" aria-hidden="true" /></span>
          <ArrowRight className="viz-flow-arrow h-4 w-4" aria-hidden="true" />
          <span className="viz-flow-node"><Workflow className="h-6 w-6" aria-hidden="true" /></span>
          <ArrowRight className="viz-flow-arrow h-4 w-4" aria-hidden="true" />
          <span className="viz-flow-node viz-flow-node-done"><Check className="h-6 w-6" aria-hidden="true" /></span>
        </div>
        <div className="viz-flow-track">
          <span className="viz-line viz-line-long" />
          <span className="viz-line viz-line-mid" />
        </div>
      </div>
    );
  }

  return (
    <div className="viz-stage-inner">
      <div className="viz-toolbar">
        <Bell className="h-4 w-4 text-accent" aria-hidden="true" />
        <span className="viz-line viz-line-mid" />
        <span className="viz-pill viz-pill-accent" />
      </div>
      <div className="viz-bars" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </div>
      <div className="viz-alert">
        <span className="viz-alert-dot" />
        <span className="viz-line viz-line-long" />
      </div>
    </div>
  );
}

/** A small code-drawn diagram. Decorative only — not a product screenshot. */
export function VisualPanel({ kind, wide = false }: { kind: VisualKind; wide?: boolean }) {
  return (
    <figure className={cx("viz-panel", wide && "viz-panel-wide")}>
      <div className="viz-stage" aria-hidden="true">
        <VisualStage kind={kind} />
      </div>
    </figure>
  );
}

export function kindForDemo(id: string): VisualKind {
  if (id === "website") return "web";
  if (id === "automation") return "automation";
  if (id === "monitoring") return "monitoring";
  return "billing";
}

/**
 * A demonstration slot. When a real recording is supplied via `src`, a native
 * video player is shown. Otherwise it renders a labelled placeholder that
 * describes exactly what the future video will show — never a fake play state.
 */
export function DemoCard({
  item,
  badge,
  src,
}: {
  item: Dictionary["demos"]["items"][number];
  badge: string;
  src?: string;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-border/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent-fill/70 hover:shadow-raised">
      <div className="demo-frame">
        {src ? (
          <video className="demo-video" controls preload="metadata" src={src} aria-label={item.title} />
        ) : (
          <div className="demo-placeholder">
            <VisualPanel kind={kindForDemo(item.id)} wide />
            <span className="demo-status">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-accent-fill text-on-accent">
                <Play className="h-2 w-2 fill-current" aria-hidden="true" />
              </span>
              {badge}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-body font-semibold text-text">{item.title}</h3>
        <p className="text-small text-text-muted">{item.description}</p>
        <p className="mt-auto border-t border-border-light pt-3 text-small text-text-subtle">{item.detail}</p>
      </div>
    </article>
  );
}

export function DemoGallery({
  demos,
  common,
  limit,
  showHeader = true,
  ctaHref,
  id,
}: {
  demos: Dictionary["demos"];
  common: Dictionary["common"];
  limit?: number;
  showHeader?: boolean;
  ctaHref?: string;
  id?: string;
}) {
  const items = limit ? demos.items.slice(0, limit) : demos.items;

  return (
    <section className={cx(section, "relative border-b border-border bg-surface-light/40")} id={id}>
      <div className={container}>
        {showHeader ? (
          <SectionHeading
            eyebrow={demos.eyebrow}
            title={demos.title}
            description={demos.subtitle}
            action={
              ctaHref ? (
                <Link href={ctaHref} className="group inline-flex items-center gap-1.5 text-small font-semibold text-accent transition-colors hover:text-accent-dark">
                  {demos.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              ) : undefined
            }
          />
        ) : null}

        <StaggerGroup className={cx("grid gap-5 md:grid-cols-2 lg:grid-cols-3", showHeader && "mt-10")}>
          {items.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <DemoCard item={item} badge={common.demoComingSoon} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

/** A plain before/after comparison that explains the value of the right tool. */
export function BeforeAfter({ dict }: { dict: Dictionary["servicesPage"]["beforeAfter"] }) {
  return (
    <StaggerGroup className="grid gap-5 md:grid-cols-2">
      <StaggerItem>
        <div className="relative h-full overflow-hidden rounded-card border border-border bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-text-subtle/40" aria-hidden="true" />
            <p className="text-label uppercase text-text-subtle">{dict.beforeTitle}</p>
          </div>
          <ul className="mt-6 flex flex-col gap-4">
            {dict.before.map((item) => (
              <li key={item} className="flex items-start gap-3 text-body text-text-muted">
                <span className="ba-mark ba-mark-before" aria-hidden="true">–</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </StaggerItem>
      <StaggerItem>
        <div className="relative h-full overflow-hidden rounded-card border border-accent/20 bg-gradient-to-br from-accent-tint to-white p-6 shadow-card sm:p-8">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent-fill" aria-hidden="true" />
            <p className="text-label uppercase text-accent">{dict.afterTitle}</p>
          </div>
          <ul className="mt-6 flex flex-col gap-4">
            {dict.after.map((item) => (
              <li key={item} className="flex items-start gap-3 text-body font-medium text-text">
                <span className="ba-mark ba-mark-after" aria-hidden="true">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <span className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent-fill/30 blur-2xl" aria-hidden="true" />
        </div>
      </StaggerItem>
    </StaggerGroup>
  );
}

import Link from "next/link";
import { ArrowRight, Bell, Check, ClipboardList, FileText, Globe, Play, Workflow } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { container, cx, eyebrow, section } from "@/lib/ui";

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
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card">
      <div className="demo-frame">
        {src ? (
          <video className="demo-video" controls preload="metadata" src={src} aria-label={item.title} />
        ) : (
          <div className="demo-placeholder">
            <VisualPanel kind={kindForDemo(item.id)} wide />
            <span className="demo-status">
              <Play className="h-3 w-3" aria-hidden="true" />
              {badge}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-body font-semibold text-text">{item.title}</h3>
        <p className="text-small text-text-muted">{item.description}</p>
        <p className="mt-auto border-t border-border pt-3 text-small text-text-subtle">{item.detail}</p>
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
    <section className={cx(section, "border-b border-border bg-surface-light/40")} id={id}>
      <div className={container}>
        {showHeader ? (
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className={eyebrow}>{demos.eyebrow}</p>
              <h2 className="mt-4 font-display text-section text-text">{demos.title}</h2>
              <p className="mt-4 text-lead text-text-muted">{demos.subtitle}</p>
            </div>
            {ctaHref ? (
              <Link href={ctaHref} className="inline-flex items-center gap-1.5 text-small font-semibold text-accent hover:text-accent-light">
                {demos.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        ) : null}

        <div className={cx("grid gap-5 md:grid-cols-2 lg:grid-cols-3", showHeader && "mt-7")}>
          {items.map((item) => (
            <DemoCard key={item.id} item={item} badge={common.demoComingSoon} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** A plain before/after comparison that explains the value of the right tool. */
export function BeforeAfter({ dict }: { dict: Dictionary["servicesPage"]["beforeAfter"] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-card border border-border bg-surface p-6">
        <p className="text-label uppercase tracking-[0.08em] text-text-subtle">{dict.beforeTitle}</p>
        <ul className="mt-5 flex flex-col gap-4">
          {dict.before.map((item) => (
            <li key={item} className="flex items-start gap-3 text-body text-text-muted">
              <span className="ba-mark ba-mark-before" aria-hidden="true">–</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-card border border-accent/40 bg-surface p-6">
        <p className="text-label uppercase tracking-[0.08em] text-accent">{dict.afterTitle}</p>
        <ul className="mt-5 flex flex-col gap-4">
          {dict.after.map((item) => (
            <li key={item} className="flex items-start gap-3 text-body text-text">
              <span className="ba-mark ba-mark-after" aria-hidden="true">
                <Check className="h-3.5 w-3.5" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

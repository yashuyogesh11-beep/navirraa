import type { ReactNode } from "react";
import { Reveal, SplitText } from "@/components/MotionPrimitives";
import { container, cx, eyebrow as eyebrowClass, section } from "@/lib/ui";

/** Shared, animated hero for interior pages. */
export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="hero-aurora relative overflow-hidden border-b border-border">
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div className={cx(container, "relative py-16 sm:py-20 lg:py-24")}>
        <div className="max-w-4xl">
          <Reveal y={14}>
            <p className={eyebrowClass}>
              <span className="h-1.5 w-1.5 rounded-full bg-accent-fill" aria-hidden="true" />
              {eyebrow}
            </p>
          </Reveal>
          <h1 className="mt-5 max-w-4xl font-display text-hero text-text sm:mt-6">
            <SplitText text={title} delay={0.05} />
          </h1>
          <Reveal delay={0.22}>
            <p className="mt-5 max-w-2xl text-lead text-text-muted sm:mt-6">{description}</p>
          </Reveal>
          {actions ? (
            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
            </Reveal>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Consistent section header with an optional right-side action. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("flex flex-col justify-between gap-6 md:flex-row md:items-end", className)}>
      <div className="max-w-2xl">
        <Reveal y={16}>
          <p className={eyebrowClass}>
            <span className="h-1.5 w-1.5 rounded-full bg-accent-fill" aria-hidden="true" />
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-4 font-display text-section text-text">{title}</h2>
        </Reveal>
        {description ? (
          <Reveal delay={0.14}>
            <p className="mt-4 text-lead text-text-muted">{description}</p>
          </Reveal>
        ) : null}
      </div>
      {action ? (
        <Reveal delay={0.18} className="shrink-0">
          {action}
        </Reveal>
      ) : null}
    </div>
  );
}

/** Padded content wrapper used by interior sections. */
export function SectionShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={cx(section, "relative border-b border-border", className)}>
      <div className={container}>{children}</div>
    </section>
  );
}

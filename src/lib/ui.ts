export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export const section = "py-10 sm:py-14 lg:py-16";

export const eyebrow =
  "font-body text-eyebrow uppercase tracking-[0.12em] text-accent";

export const buttonPrimary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-accent-fill px-5 py-3 text-small font-semibold text-on-accent transition-colors duration-200 hover:bg-accent-fill-hover";

export const buttonSecondary =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-small font-semibold text-text transition-colors duration-200 hover:border-accent hover:text-accent";

export const buttonQuiet =
  "inline-flex items-center gap-1.5 text-small font-semibold text-accent transition-colors hover:text-accent-light";

export const card =
  "rounded-card border border-border bg-surface p-6 shadow-card transition-colors duration-200 hover:border-accent/40";

export const input =
  "w-full rounded-lg border border-border bg-surface-elevated px-4 py-3 text-body text-text placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

export const label = "flex flex-col gap-2 text-small font-medium text-text-subtle";

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
